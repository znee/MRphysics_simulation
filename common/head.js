/**
 * The slice of a real head (head_data.js), painted like the slices of contrast.js:
 *   Head.load().then(() => lesson.redraw());
 *   const slice = new HeadSlice({ lesion: [{ x, y, rx, ry?, angle?, wobble?, on?: ['gm', 'wm'], share? }] });
 *   slice.draw(canvas, { fat, wm, gm, csf, lesion }, options)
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
    /** Loads once */
    load() { return Head._loading || (Head._loading = tissueMaps(HEAD_DATA, 1.1).then(maps => { Head.maps = maps; })); }
};

class HeadSlice extends Slice {
    /**
     * Shapes are laid over the head one after the other. on = tissues that may be replaced (default: everything, also vessels and air);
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
                const old = (on || this.names).reduce((sum, t) => sum + parts[t][k], 0);
                (on || this.names).forEach(t => { parts[t][k] *= 1 - inside; });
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
