/**
 * One brain slice as a tissue label map (needs brain_seg_data.js).
 * Labels: 0 background, 1 CSF, 2 grey matter, 3 white matter, 4 scalp fat.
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
                resolve();
            };
            img.onerror = reject;
            img.src = brainSegBase64;
        });
        return pending;
    }

    /** Spin-echo signal of a tissue */
    const signal = (t, TR, TE) => t.pd * (1 - Math.exp(-TR / t.T1)) * Math.exp(-TE / t.T2);

    /** n×n image (row 0 at the top) with values[label] averaged over each voxel; null until loaded */
    function image(n, values) {
        if (!labels) return null;
        const f = SIZE / n, out = new Float64Array(n * n);
        for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
            out[Math.floor(y / f) * n + Math.floor(x / f)] += values[labels[y * SIZE + x]] / (f * f);
        }
        return out;
    }

    /** Image for a spin-echo sequence */
    function spinEcho(n, TR, TE) {
        const values = [0, 0, 0, 0, 0];
        Object.values(tissues).forEach(t => { values[t.label] = signal(t, TR, TE); });
        return image(n, values);
    }

    return { load, image, spinEcho, signal, tissues };
})();
