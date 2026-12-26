/**
 * The normal tissues, and one brain slice as a tissue label map (only Brain.load() needs brain_seg_data.js).
 * Labels: 0 background and skull, 1 CSF, 2 grey matter, 3 white matter, 4 scalp fat.
 * T1/T2 in ms at 1.5 T, the same reference values as Part 2.
 */
const Brain = (() => {
    const SIZE = 512;
    let labels = null, pending = null;

    const tissues = {
        csf: { label: 1, name: 'CSF', T1: 4500, T2: 2200, pd: 1.0 },
        gm: { label: 2, name: 'Grey matter', T1: 950, T2: 100, pd: 0.8 },
        wm: { label: 3, name: 'White matter', T1: 600, T2: 80, pd: 0.7 },
        fat: { label: 4, name: 'Fat', T1: 250, T2: 60, pd: 0.9 }
    };

    function load() {
        pending = pending || new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                const c = document.createElement('canvas');
                c.width = c.height = SIZE;
                const ctx = c.getContext('2d', { willReadFrequently: true });
                ctx.drawImage(img, 0, 0, SIZE, SIZE);
                const px = ctx.getImageData(0, 0, SIZE, SIZE).data;
                labels = new Uint8Array(SIZE * SIZE);
                for (let i = 0; i < labels.length; i++) labels[i] = px[4 * i];
                addSkull();
                resolve();
            };
            img.onerror = reject;
            img.src = brainSegBase64;
        });
        return pending;
    }

    /** The map has fat right on the brain. Its inner 4 mm (11 pixels) become bone, which gives no signal */
    function addSkull() {
        const map = labels.slice(), brain = i => map[i] > 0 && map[i] < 4, R = 11;
        for (let y = R; y < SIZE - R; y++) for (let x = R; x < SIZE - R; x++) {
            const i = y * SIZE + x;
            if (!brain(i) || (brain(i - 1) && brain(i + 1) && brain(i - SIZE) && brain(i + SIZE))) continue;      // only the surface of the brain
            for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
                const k = i + dy * SIZE + dx;
                if (map[k] === 4 && dx * dx + dy * dy <= R * R) labels[k] = 0;
            }
        }
    }

    /** Spin-echo signal of a tissue */
    const signal = (t, TR, TE) => t.pd * (1 - Math.exp(-TR / t.T1)) * Math.exp(-TE / t.T2);

    /**
     * Label map with lesions or vessels added; null until loaded.
     * shapes: [{ label, x, y, rx, ry?, angle?, wobble?, on? }] in pixels of the 512 map; on = labels that may be replaced.
     */
    function withShapes(shapes) {
        if (!labels) return null;
        const map = labels.slice();
        shapes.forEach(({ label, x, y, rx, ry = rx, angle = 0, wobble = 0, on }) => {
            const c = Math.cos(angle), s = Math.sin(angle), reach = Math.ceil(Math.max(rx, ry) * (1 + 2 * wobble));
            for (let j = Math.max(0, Math.floor(y - reach)); j <= Math.min(SIZE - 1, y + reach); j++) {
                for (let i = Math.max(0, Math.floor(x - reach)); i <= Math.min(SIZE - 1, x + reach); i++) {
                    const u = ((i - x) * c + (j - y) * s) / rx, v = ((j - y) * c - (i - x) * s) / ry, a = Math.atan2(v, u);
                    const edge = 1 + wobble * (Math.sin(3 * a + x) + 0.6 * Math.sin(5 * a + y));      // an uneven outline
                    const k = j * SIZE + i;
                    if (Math.hypot(u, v) <= edge && (!on || on.includes(labels[k]))) map[k] = label;
                }
            }
        });
        return map;
    }

    /** n×n image (row 0 at the top) with values[label] averaged over each voxel; null until loaded */
    function image(n, values, map = labels) {
        if (!map) return null;
        const f = SIZE / n, out = new Float64Array(n * n);
        for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
            out[Math.floor(y / f) * n + Math.floor(x / f)] += values[map[y * SIZE + x]] / (f * f);
        }
        return out;
    }

    /** Image for a spin-echo sequence */
    function spinEcho(n, TR, TE) {
        const values = [0, 0, 0, 0, 0];
        Object.values(tissues).forEach(t => { values[t.label] = signal(t, TR, TE); });
        return image(n, values);
    }

    return { load, image, withShapes, spinEcho, signal, tissues };
})();
