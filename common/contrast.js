/**
 * Tissues, sequences and brain pictures shared by the lessons of Part 2; head.js builds on it in Parts 3, 4 and 6 too.
 * Needs brain.js and lesson.js, and plot.js for drawing.
 * One table, so that a tissue has the same values and the same colour in every lesson.
 */
const Tissue = (() => {
    /**
     * At 1.5 T: T1, T2 in ms; pd = proton density (water = 1); adc in 10⁻³ mm²/s; T1 grows as B₀^b.
     * Normal tissues: the values of brain.js, exponents after Rooney 2007. Lesions: typical values, not measurements of one patient.
     */
    const T = {
        fat: { ...Brain.tissues.fat, b: 0.2, color: '#fbbf24' },
        wm: { ...Brain.tissues.wm, b: 0.38, adc: 0.70, color: '#e2e8f0' },
        gm: { ...Brain.tissues.gm, b: 0.38, adc: 0.85, color: '#94a3b8' },
        csf: { ...Brain.tissues.csf, b: 0, adc: 3.0, color: '#38bdf8' },
        lesion: { name: 'Lesion', T1: 1200, T2: 160, pd: 0.85, b: 0.38, adc: 1.2 },            // more water: demyelination, gliosis
        oedema: { name: 'Vasogenic oedema', T1: 1200, T2: 160, pd: 0.85, b: 0.38, adc: 1.4 },
        tumour: { name: 'Tumour', T1: 1400, T2: 110, pd: 0.85, b: 0.38, adc: 1.1 },            // before contrast
        metastasis: { name: 'Marrow metastasis', T1: 1000, T2: 100, pd: 0.85, b: 0.38 },
        acute: { name: 'Acute infarct', T1: 1100, T2: 120, pd: 0.80, b: 0.38, adc: 0.45 },     // day 1 to 3
        subacute: { name: 'Infarct, day 10', T1: 1200, T2: 150, pd: 0.85, b: 0.38, adc: 0.75 },
        old: { name: 'Old infarct', T1: 1800, T2: 250, pd: 0.90, b: 0.38, adc: 2.0 },
        pus: { name: 'Pus', T1: 1500, T2: 150, pd: 0.90, b: 0.38, adc: 0.5 },
        wall: { name: 'Abscess wall', T1: 900, T2: 70, pd: 0.75, b: 0.38, adc: 0.8 },
        blood: { name: 'Blood', T1: 1480, T2: 240, pd: 0.85 },
        bleed: { name: 'Blood, 2 weeks old', T1: 350, T2: 150, pd: 0.80, b: 0.38 },            // methaemoglobin
        muscle: { name: 'Muscle', T1: 900, T2: 45, pd: 0.75, b: 0.38 },
        plexus: { name: 'Choroid plexus', T1: 1200, T2: 150, pd: 0.85, b: 0.38 }
    };
    /** Left to right in every row of tissues: T1 gets longer */
    const ORDER = ['fat', 'wm', 'gm', 'csf'];
    const R1 = 4.5, R2 = 5.5;               // relaxivities of gadolinium, L/(mmol·s), 1.5 T
    const T1_BLOOD = { 1.5: 1480, 3: 1650, 7: 2090 };       // ms, arterial blood by field strength
    const R2P = 5;                          // R2′ of normal tissue, 1/s at 1.5 T
    /** Usual settings, ms and degrees */
    const SEQ = {
        t1: { TR: 500, TE: 10 }, pd: { TR: 4000, TE: 15 }, t2: { TR: 4000, TE: 100 },
        flair: { TR: 9000, TI: 2550, TE: 100 }, stir: { TR: 4000, TI: 170, TE: 30 },
        t1gre: { TR: 250, TE: 5, fa: 80 }, t2star: { TR: 600, TE: 20, fa: 20 }, dwi: { TR: 5000, TE: 80, b: 1000 }
    };

    const t1 = (t, b0 = 1.5) => t.T1 * Math.pow(b0 / 1.5, t.b || 0);
    /** The same tissue with c mmol/L of gadolinium */
    const withAgent = (t, c) => ({ ...t, T1: 1 / (1 / t.T1 + R1 * c / 1000), T2: 1 / (1 / t.T2 + R2 * c / 1000) });
    /** Factors of the spin-echo signal: S = pd · grown back · not faded */
    function spinEcho(t, { TR, TE = 0, b0 = 1.5 }) {
        const mz = 1 - Math.exp(-TR / t1(t, b0)), decay = Math.exp(-TE / t.T2);
        return { pd: t.pd, mz, sin: 1, decay, S: t.pd * mz * decay };
    }
    /** Spoiled gradient echo in the steady state */
    function gradientEcho(t, { TR, TE = 0, fa, b0 = 1.5, r2p = R2P }) {
        const E1 = Math.exp(-TR / t1(t, b0)), a = fa * DEG, T2s = 1 / (1 / t.T2 + r2p * b0 / 1.5 / 1000);
        const mz = (1 - E1) / (1 - E1 * Math.cos(a)), sin = Math.sin(a), decay = Math.exp(-TE / T2s);
        return { pd: t.pd, mz, sin, decay, S: t.pd * mz * sin * decay, T2s };
    }
    /** M along B₀ at the time TI after a 180° pulse that is repeated every TR (−1 … 1) */
    const inverted = (t, TI, TR = Infinity, b0 = 1.5) => 1 - 2 * Math.exp(-TI / t1(t, b0)) + Math.exp(-TR / t1(t, b0));
    /** Inversion recovery signal with its sign */
    const inversion = (t, { TR, TI, TE = 0, b0 = 1.5 }) => t.pd * inverted(t, TI, TR, b0) * Math.exp(-TE / t.T2);
    /** TI at which M of the tissue is zero */
    const nullTime = (t, TR = Infinity, b0 = 1.5) => t1(t, b0) * Math.log(2 / (1 + Math.exp(-TR / t1(t, b0))));

    return { ...T, ORDER, SEQ, R1, R2, R2P, T1_BLOOD, t1, withAgent, spinEcho, gradientEcho, inverted, inversion, nullTime };
})();

/** The four normal tissues → { fat, wm, gm, csf } */
const perTissue = f => Object.fromEntries(Tissue.ORDER.map(k => [k, f(Tissue[k], k)]));

/**
 * The brain slice with lesions or vessels added:
 *   const slice = new Slice({ lesion: [{ x, y, rx, ry?, angle?, wobble?, on?: ['wm'] }] });    pixels of the 512 map
 *   slice.draw(canvas, { fat: 0.6, wm: 0.35, gm: 0.3, csf: 0.1, lesion: 0.2 }, { max: 0.4 });
 * A missing tissue is 0. Values are averaged over the voxel before the sign is lost, so +1 and −1 cancel at a border.
 */
class Slice {
    /** voxel = width of the averaged square in map pixels (2 = the pixel of the picture) */
    constructor(shapes = {}, { voxel = 2 } = {}) {
        this.names = ['csf', 'gm', 'wm', 'fat', ...Object.keys(shapes)];           // index + 1 = label
        this.shapes = Object.entries(shapes).flatMap(([name, list]) => list.map(s =>
            ({ ...s, label: this.names.indexOf(name) + 1, on: s.on && s.on.map(k => this.names.indexOf(k) + 1) })));
        this.voxel = voxel;
    }

    /** Share of each tissue in each of the 256 × 256 pixels, once the map is loaded */
    parts() {
        if (this._parts) return this._parts;
        const map = Brain.withShapes(this.shapes);
        if (!map) return null;
        const N = 512, n = Slice.N, size = this.voxel, first = 1 - Math.ceil(size / 2);
        return this._parts = this.names.map((_, i) => {
            const sum = new Uint32Array((N + 1) * (N + 1));                         // summed-area table
            for (let y = 0; y < N; y++) for (let x = 0, row = 0; x < N; x++) {
                row += map[y * N + x] === i + 1;
                sum[(y + 1) * (N + 1) + x + 1] = sum[y * (N + 1) + x + 1] + row;
            }
            const out = new Float32Array(n * n), at = (x, y) => sum[clamp(y, 0, N) * (N + 1) + clamp(x, 0, N)];
            for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
                const x0 = 2 * x + first, x1 = x0 + size, y0 = 2 * y + first, y1 = y0 + size;
                out[y * n + x] = (at(x1, y1) - at(x0, y1) - at(x1, y0) + at(x0, y0)) / (size * size);
            }
            return out;
        });
    }

    /** 256 × 256 values with their sign; null until loaded */
    values(v) {
        const parts = this.parts();
        if (!parts) return null;
        const out = new Float32Array(Slice.N * Slice.N);
        this.names.forEach((k, i) => { const s = v[k], p = parts[i]; if (s) for (let j = 0; j < out.length; j++) out[j] += s * p[j]; });
        return out;
    }

    draw(canvas, v, options = {}) {
        const { ctx, w, h } = Plot.prepare(canvas);
        return this.paint(ctx, { x: 0, y: 0, w, h }, v, options);
    }

    /**
     * Paint into a rectangle. Returns { ctx, x, y, w, h, s, X(px), Y(px) }: where map pixels lie on the canvas.
     *   min, max     values shown black and white
     *   signed       keep the sign (PSIR); otherwise the size of the signal is shown
     *   noise        standard deviation of the noise, the same pattern in every picture
     *   n            128, 64 … for coarse voxels
     *   each         (value, x, y) → value, in map pixels, before the noise
     *   crop         part of the map, default the head
     *   alpha        fade the picture
     *   arrows       [{ x, y, dx, dy, gap?, text?, color? }] arrow from the side (dx, dy) that ends `gap` map pixels before (x, y)
     *   names        [{ text, short?, at: [x, y], to: [x, y], color?, align? }] name with a line to the place; short = the name on a small picture
     *   rings        [{ x, y, rx, ry?, angle?, color?, dash? }] outline of a region
     *   note         short text at the bottom of the picture, or right below it if there is room
     */
    paint(ctx, box, v, { min = 0, max = 1, signed = false, noise = 0, n = Slice.N, each: change, crop = Slice.HEAD, alpha = 1, arrows = [], names = [], rings = [], note = '' } = {}) {
        const s = Math.min(box.w / crop.w, box.h / crop.h), w = crop.w * s, h = crop.h * s;
        const g = { ctx, x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h, s };
        g.X = px => g.x + (px - crop.x) * s;
        g.Y = py => g.y + (py - crop.y) * s;
        const fine = this.values(v);
        ctx.fillStyle = '#000'; ctx.fillRect(g.x, g.y, w, h);
        if (!fine) return g;
        const N = Slice.N, f = N / n, data = n === N ? fine : new Float32Array(n * n);
        if (n !== N) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) data[Math.floor(y / f) * n + Math.floor(x / f)] += fine[y * N + x] / (f * f);
        const off = Slice.buffer(n), octx = off.getContext('2d'), img = octx.createImageData(n, n), [n1, n2] = Slice.noise();
        for (let i = 0; i < n * n; i++) {
            let a = data[i];
            if (change) a = change(a, (i % n + 0.5) * 512 / n, (Math.floor(i / n) + 0.5) * 512 / n);
            if (noise) a = signed ? a + noise * n1[i] : Math.hypot(a + noise * n1[i], noise * n2[i]);
            const grey = 255 * clamp(((signed ? a : Math.abs(a)) - min) / (max - min));
            img.data[4 * i] = img.data[4 * i + 1] = img.data[4 * i + 2] = grey; img.data[4 * i + 3] = 255;
        }
        octx.putImageData(img, 0, 0);
        const k = n / 512;
        ctx.save();
        ctx.globalAlpha = alpha; ctx.imageSmoothingEnabled = n > 100; ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(off, crop.x * k, crop.y * k, crop.w * k, crop.h * k, g.x, g.y, w, h);
        ctx.restore();

        const small = box.w < 220;
        rings.forEach(r => {
            ctx.strokeStyle = r.color || Plot.C.magenta; ctx.lineWidth = 2; ctx.setLineDash(r.dash || []);
            ctx.beginPath(); ctx.ellipse(g.X(r.x), g.Y(r.y), r.rx * s, (r.ry || r.rx) * s, r.angle || 0, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
        });
        arrows.forEach(({ x, y, dx, dy, gap = 0, text, color = Plot.C.magenta }) => {
            const d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, near = gap * s, len = small ? 15 : 24;
            Plot.arrow(ctx, g.X(x) + ux * (near + len), g.Y(y) + uy * (near + len), g.X(x) + ux * near, g.Y(y) + uy * near, color, 2.5);
            if (text) Plot.label(ctx, text, g.X(x) + ux * (near + len + 9), g.Y(y) + uy * (near + len + 9), { align: Math.abs(ux) < 0.5 || text.length < 3 ? 'center' : ux > 0 ? 'left' : 'right', px: small ? 11 : 13, weight: 700 });
        });
        names.forEach(({ text: long, short = long, at, to, color = Plot.C.ink, align = 'left' }) => {
            const text = w < 200 ? short : long, px = small ? 10 : 12, y = g.Y(at[1]), left = Plot.label(ctx, text, g.X(at[0]), y, { align, color, px });
            const cx = clamp(g.X(to[0]), left, left + ctx.measureText(say(text)).width);         // the line starts at the end of the name that is nearer
            ctx.beginPath(); ctx.moveTo(cx, y + (to[1] > at[1] ? 8 : -8)); ctx.lineTo(g.X(to[0]), g.Y(to[1]));
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.7)'; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = color; ctx.lineWidth = 1.2; ctx.stroke();        // dark rim: also visible on fat
        });
        if (note) Plot.label(ctx, note, box.x + box.w / 2, Math.min(box.y + box.h, g.y + h + 21) - 9, { align: 'center', color: Plot.C.ink, weight: 500 });
        return g;
    }

    static buffer(n) {
        const all = Slice._buffers || (Slice._buffers = {});
        if (!all[n]) { all[n] = document.createElement('canvas'); all[n].width = all[n].height = n; }
        return all[n];
    }

    /** Two fixed fields of normal random numbers (real and imaginary channel) */
    static noise() {
        if (!Slice._noise) {
            let seed = 11;
            const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
            Slice._noise = [0, 1].map(() => Float32Array.from({ length: Slice.N * Slice.N }, () => Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r())));
        }
        return Slice._noise;
    }
}
Slice.N = 256;
Slice.HEAD = { x: 38, y: 70, w: 436, h: 374 };

/** Vessels cut by the slice, for Slice: arteries in the sulci and fissures, and the superior sagittal sinus */
const BRAIN_VESSELS = (() => {
    const discs = list => list.map(([x, y, rx]) => ({ x, y, rx }));
    return {
        arteries: discs([[248, 148, 4], [257, 154, 4], [152, 235, 5], [141, 262, 5], [118, 263, 4], [368, 258, 5], [380, 277, 5], [418, 277, 4], [259, 333, 4],
            [148, 150, 4], [118, 224, 4], [80, 303, 4], [352, 148, 4], [396, 214, 4], [425, 300, 4]]),
        sinus: discs([[250, 410, 8], [254, 112, 5]])
    };
})();
