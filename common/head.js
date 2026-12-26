/**
 * The slice of a real head (head_data.js), after Head.load():
 *   Head.spinEcho(n, TR, TE, fov)      numbers to calculate with (Parts 3 and 4)
 *   const slice = new HeadSlice({ lesion: [{ x, y, rx, ry?, angle?, wobble?, on?: ['gm', 'wm'], share? }] });
 *   slice.draw(canvas, { fat, wm, gm, csf, lesion }, options)      painted like the slices of contrast.js (Parts 2 and 6)
 * Every pixel holds shares of tissues, so borders, vessels and deep grey matter look as they do in an image.
 * Places are in units of 1/512 of the picture = 0.42 mm. Needs contrast.js, head_data.js.
 */

/** { name: picture } → promise of { name: 256 × 256 numbers }; white = the number that grey 255 stands for */
const tissueMaps = (data, white) => Promise.all(Object.entries(data).map(([name, src]) => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
        const canvas = document.createElement('canvas'), n = canvas.width = canvas.height = Slice.N, ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, n, n);
        const px = ctx.getImageData(0, 0, n, n).data;
        resolve([name, Float32Array.from({ length: n * n }, (_, i) => px[4 * i] * white / 255)]);
    };
    img.onerror = reject;
    img.src = src;
}))).then(Object.fromEntries);

const Head = {
    maps: null,
    /** Width of the maps in mm. The head itself is 206 mm long and 152 mm wide */
    SIZE: 215,
    /** Loads once */
    load() { return Head._loading || (Head._loading = tissueMaps(HEAD_DATA, 1.1).then(maps => { Head.maps = maps; })); },

    /** n × n image (row 0 at the top) of a square field of view of `fov` mm around the head; values = { fat, wm, gm, csf }, a missing tissue is 0 */
    image(n, values, fov = Head.SIZE) {
        const N = Slice.N, sum = new Float32Array(N * N), out = new Float64Array(n * n);
        Object.entries(values).forEach(([k, v]) => { const map = Head.maps[k]; for (let i = 0; i < sum.length; i++) sum[i] += v * map[i]; });
        const pixel = fov / n * N / Head.SIZE, sub = Math.max(1, Math.ceil(2 * pixel)), at = (x, y) => x < 0 || y < 0 || x >= N || y >= N ? 0 : sum[y * N + x];
        // where the sample s of a row or column lies on the maps: [pixel, share of the next pixel]
        const place = Array.from({ length: n * sub }, (_, s) => { const p = ((s + 0.5) / sub - n / 2) * pixel + N / 2 - 0.5, i = Math.floor(p); return [i, p - i]; });
        place.forEach(([y, b], t) => {
            const row = Math.floor(t / sub) * n;
            place.forEach(([x, a], s) => {
                out[row + Math.floor(s / sub)] += ((at(x, y) * (1 - a) + at(x + 1, y) * a) * (1 - b) + (at(x, y + 1) * (1 - a) + at(x + 1, y + 1) * a) * b) / (sub * sub);
            });
        });
        return out;
    },

    /** Image of a spin-echo sequence, brightest pixel = 1 */
    spinEcho(n, TR, TE, fov) {
        const out = Head.image(n, perTissue(t => Tissue.spinEcho(t, { TR, TE }).S), fov), max = out.reduce((a, b) => Math.max(a, b), 0);
        return out.map(v => v / max);
    }
};

/** The lesion of lessons 2.1 and 2.2: the same patient, in the white matter beside the left frontal horn */
const HEAD_LESION = { x: 327, y: 150, rx: 17, ry: 12, angle: -0.7, wobble: 0.08, on: ['gm', 'wm'] };

class HeadSlice extends Slice {
    /**
     * Shapes are laid over the head one after the other. on = tissues that may be replaced, 'void' = the empty share, such as a vessel (default: everything);
     * share = how much of them is replaced (default 1; less lets the structure below shine through)
     */
    constructor(shapes = {}) {
        super();
        this.names = ['csf', 'gm', 'wm', 'fat', ...Object.keys(shapes)];
        this.shapes = Object.entries(shapes).flatMap(([name, list]) => list.map(s => ({ ...s, name })));
    }

    parts() {
        if (this._parts) return this._parts;
        if (!Head.maps) return null;
        const n = Slice.N, unit = 512 / n, parts = Object.fromEntries(this.names.map(k => [k, Head.maps[k] ? Head.maps[k].slice() : new Float32Array(n * n)]));
        this.shapes.forEach(({ name, x, y, rx, ry = rx, angle = 0, wobble = 0, on, share = 1 }) => {
            const c = Math.cos(angle), s = Math.sin(angle), reach = Math.max(rx, ry) * (1 + 2 * wobble) + 4;
            const from = v => clamp(Math.floor((v - reach) / unit), 0, n), to = v => clamp(Math.ceil((v + reach) / unit), 0, n);
            for (let j = from(y); j < to(y); j++) for (let i = from(x); i < to(x); i++) {
                const dx = (i + 0.5) * unit - x, dy = (j + 0.5) * unit - y, u = (dx * c + dy * s) / rx, v = (dy * c - dx * s) / ry, a = Math.atan2(v, u);
                const edge = 1 + wobble * (Math.sin(3 * a + x) + 0.6 * Math.sin(5 * a + y));                    // an uneven outline
                const inside = share * clamp((edge - Math.hypot(u, v)) * Math.min(rx, ry) / 3 + 0.5), k = j * n + i;       // the border is spread over 3 units
                if (!inside) continue;
                const from = on ? on.filter(t => t !== 'void') : this.names, amount = list => list.reduce((sum, t) => sum + parts[t][k], 0);
                const old = amount(from) + (on && on.includes('void') ? Math.max(0, 1 - amount(this.names)) : 0);
                from.forEach(t => { parts[t][k] *= 1 - inside; });
                parts[name][k] += inside * (on ? old : 1);
            }
        });
        return this._parts = this.names.map(k => parts[k]);
    }

    paint(ctx, box, v, options) { return super.paint(ctx, box, v, { crop: HeadSlice.HEAD, ...options }); }
}
/** Parts of the picture: the whole head, and the brain alone (when the fat of the scalp is suppressed) */
HeadSlice.HEAD = { x: 64, y: 8, w: 384, h: 492 };
HeadSlice.BRAIN = { x: 92, y: 34, w: 328, h: 442 };
