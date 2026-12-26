/**
 * Part 2.1: Tissue Contrast
 *
 * One slice of a real head (head.js) and the tissue table of contrast.js. The signal of a tissue is a product:
 *   spin echo        proton density · grown back (TR, T1) · not faded (TE, T2)
 *   gradient echo    proton density · M before the pulse (TR, T1, flip angle) · sin α · not faded (TE, T2*)
 * The bars show this product: dashed outline = all protons, hatched = lost, solid = signal, in the grey it has in the image.
 * Blue = lost to T1, aqua = T2, yellow = T2*, orange = RF (next pulse, flip angle), magenta = disease (lesion, bleeds).
 * Receiver noise is the same in every image, so a weak image is a grainy one.
 */

const { C, curve } = Plot;
/** Repetition times of the last step, ms: fine steps where they matter */
const TRS = [];
for (let t = 10; t <= 10000; t += t < 100 ? 10 : t < 1000 ? 50 : 250) TRS.push(t);
const atTR = t => TRS.indexOf(t);

const S = {
    tr1: 500,                                                   // step 1
    tr2: 4000, te2: 100,                                        // step 2
    tr: 500, te: 10, moved: false,                              // step 3
    water: 35,                                                  // step 4 (%)
    teB: 20, b0B: 1.5,                                          // step 5
    seq: 'SE', iTR: atTR(500), TE: 10, FA: 20, B0: 1.5, r2p: Tissue.R2P, patient: true,      // step 6
    fa: 80, trG: 250                                            // flip angle
};

const pct = v => `${Math.round(v * 100)}%`;
const ms = v => `${Math.round(v)} ms`;
const signals = f => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.S]));

// ===================== Image =====================

const SIGMA = 0.012;                    // receiver noise at 1.5 T; water in equilibrium gives 1
const healthy = new HeadSlice(), withLesion = new HeadSlice({ lesion: [HEAD_LESION] });

/** The value shown white: a little above the brightest brain tissue. Scalp fat may be saturated, as in a real brain window. */
const windowTop = f => 1.15 * Math.max(f.csf.S, f.gm.S, f.wm.S);

const NOTE_CROP = { ...HeadSlice.HEAD, h: HeadSlice.HEAD.h + 34 };        // a black strip for a line of text below the head

/** Image of a slice for the signals f = { fat: { S }, … }; noise relative to the signal falls with B₀ */
const picture = (canvas, slice, f, top, { b0 = 1.5, ...options } = {}) => {
    const { w, h } = HeadSlice.HEAD, room = canvas.clientHeight - canvas.clientWidth * h / w >= 42;         // the text fits below the picture
    slice.draw(canvas, signals(f), { max: top, noise: SIGMA * 1.5 / b0, ...'note' in options && !room ? { crop: NOTE_CROP } : {}, ...options });
};

// ===================== Signal bars =====================

const LOSS = { t1: C.blue, rf: C.orange, t2: C.aqua, t2s: C.yellow };
/** Legend entries: [long, short] */
const LEGEND = {
    signal: ['signal', 'signal'], t1: ['not grown back (T1)', 'not back'], rf: ['not used (flip angle)', 'not used'],
    t2: ['faded by TE (T2)', 'faded'], t2s: ['faded by TE (T2*)', 'faded'], pd: ['all protons (proton density)', 'all protons']
};
const LIGHT = '#cbd5e1';

const tiles = {};
function hatch(ctx, color) {
    if (!tiles[color]) {
        const c = tiles[color] = document.createElement('canvas'), g = c.getContext('2d');
        c.width = c.height = 16;                                // drawn at half size: sharp on high-DPI screens
        g.globalAlpha = 0.28; g.fillStyle = color; g.fillRect(0, 0, 16, 16);
        g.globalAlpha = 1; g.strokeStyle = color; g.lineWidth = 3.2; g.beginPath();
        [-16, 0, 16].forEach(o => { g.moveTo(o - 2, 18); g.lineTo(o + 18, -2); });
        g.stroke();
    }
    const p = ctx.createPattern(tiles[color], 'repeat');
    p.setTransform(new DOMMatrix().scale(0.5));
    return p;
}

/** Legend of the bars in as many rows as it needs; returns the height */
function barLegend(ctx, w, keys, left, long) {
    ctx.font = `12px ${Plot.FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    let x = left, y = 9;
    keys.forEach(k => {
        const text = say(LEGEND[k][long ? 0 : 1]), width = 18 + ctx.measureText(text).width;
        if (x > left && x + width > w - 2) { x = left; y += 17; }
        if (k === 'pd') {
            ctx.strokeStyle = LIGHT; ctx.lineWidth = 1.5; ctx.setLineDash([3, 2]); ctx.strokeRect(x + 0.75, y - 5.5, 12, 11); ctx.setLineDash([]);
        } else { ctx.fillStyle = k === 'signal' ? LIGHT : hatch(ctx, LOSS[k]); ctx.fillRect(x, y - 6, 13, 12); }
        ctx.fillStyle = C.muted; ctx.fillText(text, x + 18, y);
        x += width + 14;
    });
    return y + 13;
}

/**
 * One bar per tissue on the scale 0 … 1. The strip at the left shows which height is black and which is white in the image.
 *   cols     [{ name, short?, color, f, sub: [line, line?] }], f = factors of the signal from contrast.js
 *   losses   parts that can be lost here: 't1', 'rf', 't2', 't2s'
 *   flash    0 … 1: orange frame, an RF pulse is sent
 *   factors  write each factor beside the part that it removes
 */
function drawBars(canvas, cols, { losses, top, flash = 0, factors = false }) {
    const { ctx, w, h } = Plot.prepare(canvas), narrow = w < 420;
    if (h < 60) return;
    const left = narrow && factors ? 4 : 62, cw = (w - left - 4) / cols.length, lines = Math.max(...cols.map(c => c.sub.length));
    const head = barLegend(ctx, w, ['signal', ...losses, 'pd'], left === 62 ? 44 : 4, w > 520 && h > 170) + 9;
    const y0 = h - 20 - 15 * lines, ph = y0 - head, Y = v => y0 - v * ph;
    const bw = factors ? Math.min(52, cw - 40) : Math.min(64, cw * 0.62), decayColor = losses.includes('t2s') ? LOSS.t2s : LOSS.t2;

    ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(left - 4, y0 + 0.5); ctx.lineTo(w - 2, y0 + 0.5); ctx.stroke();
    if (left === 62) {
        const g = ctx.createLinearGradient(0, y0, 0, Y(top));
        g.addColorStop(0, '#000'); g.addColorStop(1, '#fff');
        ctx.fillStyle = g; ctx.fillRect(44, Y(1), 10, ph); ctx.strokeRect(44.5, Y(1) + 0.5, 9, ph);
        ctx.font = `12px ${Plot.FONT}`; ctx.fillStyle = C.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(say('black'), 40, y0 - 5); ctx.fillText(say('white'), 40, clamp(Y(top), Y(1) + 6, y0 - 20));
    }
    ctx.font = `${cw < 88 ? 11 : 12}px ${Plot.FONT}`;
    const units = cols.every(c => c.sub.every(t => ctx.measureText(t).width <= cw - 8));           // room for “ms” under every bar
    cols.forEach(({ name, short, color, f, sub }, i) => {
        const cx = left + (i + 0.5) * cw, x = Math.round(factors ? cx - (bw + 38) / 2 : cx - bw / 2), mid = x + bw / 2;
        const back = f.pd * f.mz, used = back * f.sin;
        const part = (from, to, c) => { if (Y(to) - Y(from) > 0.5) { ctx.fillStyle = hatch(ctx, c); ctx.fillRect(x, Y(from), bw, Y(to) - Y(from)); } };
        part(f.pd, back, LOSS.t1); part(back, used, LOSS.rf); part(used, f.S, decayColor);
        const grey = Math.round(255 * clamp(f.S / top));
        ctx.fillStyle = `rgb(${grey}, ${grey}, ${grey})`; ctx.fillRect(x, Y(f.S), bw, y0 - Y(f.S));
        ctx.strokeStyle = LIGHT; ctx.lineWidth = 1.5; ctx.strokeRect(x + 0.75, Y(f.S), bw - 1.5, y0 - Y(f.S));
        ctx.setLineDash([4, 3]); ctx.strokeRect(x + 0.75, Y(f.pd), bw - 1.5, y0 - Y(f.pd)); ctx.setLineDash([]);

        const signal = { text: f.S.toFixed(2), y: Y(f.S), color: C.ink, weight: 600 };
        if (factors) {          // from top to bottom: all protons × what is left after each loss = signal
            const items = [{ text: f.pd.toFixed(2), y: Y(f.pd), color: C.muted }, { text: `×${f.mz.toFixed(2)}`, y: Y((f.pd + back) / 2), color: LOSS.t1 }];
            if (losses.includes('rf')) items.push({ text: `×${f.sin.toFixed(2)}`, y: Y((back + used) / 2), color: LOSS.rf });
            items.push({ text: `×${f.decay.toFixed(2)}`, y: Y((used + f.S) / 2), color: decayColor }, { ...signal, text: `=${signal.text}` });
            items.forEach((t, j) => { t.y = Math.max(t.y, j ? items[j - 1].y + 13 : head); });
            items.reduceRight((below, t) => t.y = Math.min(t.y, below - 13), y0 + 7);
            items.forEach(t => Plot.label(ctx, t.text, x + bw + 4, t.y, { px: 11, weight: 600, color: t.color }));
        } else Plot.label(ctx, signal.text, mid, Math.max(Y(1) + 7, signal.y - 9), { align: 'center' });
        Plot.label(ctx, cw < 88 && short ? short : name, cx, y0 + 12, { align: 'center', color, rim: null });
        ctx.font = `${cw < 88 ? 11 : 12}px ${Plot.FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = C.muted;
        sub.forEach((t, j) => ctx.fillText(units ? t : t.replace(' ms', ''), cx, y0 + 27 + 14 * j));
    });
    if (flash > 0) {
        ctx.globalAlpha = flash; ctx.strokeStyle = C.orange; ctx.lineWidth = 3; ctx.strokeRect(left - 5, head - 5, w - left + 2, ph + 9); ctx.globalAlpha = 1;
    }
}

const SHORT = { wm: 'White', gm: 'Grey' };
/** Bars of the four normal tissues; sub(tissue, factors) → lines under the name */
const columns = (f, sub) => Tissue.ORDER.map(k => ({ name: Tissue[k].name, short: SHORT[k], color: Tissue[k].color, f: f[k], sub: sub(Tissue[k], f[k]) }));
const names = f => Tissue.ORDER.map(k => ({ y: f(Tissue[k]), text: Tissue[k].name, color: Tissue[k].color }));

// ===================== Which property makes the difference =====================

/** What makes grey matter brighter (> 0) or darker (< 0) than white matter: three logarithms that add up to that of the brightness ratio */
function terms(f) {
    const ln = k => Math.log(f.gm[k] / f.wm[k]);
    return { pd: ln('pd'), t1: ln('mz'), t2: ln('decay') };
}
const largest = t => ['pd', 't1', 't2'].reduce((a, b) => Math.abs(t[a]) >= Math.abs(t[b]) ? a : b);

/** Name of an image: 't1' | 't2' | 'pd' | 'pd-t2' (both alike) | 'mixed' (T1 is largest, but the others outweigh it) | 'none' */
function weighting(f) {
    const t = terms(f), net = t.pd + t.t1 + t.t2, first = largest(t);
    if (Math.abs(net) < 0.05) return 'none';
    if (first === 't1') return net < 0 ? 't1' : 'mixed';
    return t.t2 > 0.7 * t.pd && t.t2 < 1.25 * t.pd ? 'pd-t2' : first;
}

const MAP = { tr0: 250, tr1: 8000, te1: 150 };
const TERM_RGB = { pd: [163, 177, 198], t1: [51, 140, 237], t2: [0, 168, 136] };

/** Map of all spin-echo images: colour = the property that makes the largest difference; line = both tissues equally bright. Computed once. */
let mapCache = null;
function weightingMap() {
    if (mapCache) return mapCache;
    const W = 160, H = 100, tile = document.createElement('canvas'), g = tile.getContext('2d'), img = g.createImageData(W, H), base = [11, 19, 36], line = [];
    tile.width = W; tile.height = H;
    const at = (x, te) => { const TR = MAP.tr0 * Math.pow(MAP.tr1 / MAP.tr0, x); return { TR, t: terms(perTissue(k => Tissue.spinEcho(k, { TR, TE: te }))) }; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const { t } = at((x + 0.5) / W, MAP.te1 * (1 - (y + 0.5) / H)), share = Object.keys(TERM_RGB).map(k => Math.pow(Math.abs(t[k]), 3)), sum = share[0] + share[1] + share[2], i = 4 * (y * W + x);
        Object.values(TERM_RGB).forEach((rgb, j) => { for (let q = 0; q < 3; q++) img.data[i + q] += share[j] / sum * lerp(base[q], rgb[q], 0.62); });
        img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const perMs = 1 / Tissue.wm.T2 - 1 / Tissue.gm.T2;
    for (let x = 0; x <= 120; x++) { const { TR, t } = at(x / 120, 0); line.push([TR, -(t.pd + t.t1) / perMs]); }
    return mapCache = { tile, line };
}

function mapFrame(canvas) {
    const l = 46, t = 12, pw = canvas.clientWidth - l - 10, ph = canvas.clientHeight - t - 38;
    return {
        l, t, pw, ph, X: tr => l + Math.log(tr / MAP.tr0) / Math.log(MAP.tr1 / MAP.tr0) * pw, Y: te => t + (1 - te / MAP.te1) * ph,
        tr: x => MAP.tr0 * Math.pow(MAP.tr1 / MAP.tr0, clamp((x - l) / pw)), te: y => clamp(1 - (y - t) / ph) * MAP.te1
    };
}

const TYPICAL = [[Tissue.SEQ.t1, 'T1-weighted', 'T1'], [Tissue.SEQ.pd, 'Proton density', 'PD'], [Tissue.SEQ.t2, 'T2-weighted', 'T2']];

function drawMap(canvas) {
    const { ctx } = Plot.prepare(canvas), { l, t, pw, ph, X, Y } = mapFrame(canvas), { tile, line } = weightingMap(), rim = 'rgba(11, 19, 36, 0.75)';
    if (pw < 40 || ph < 40) return;
    ctx.imageSmoothingEnabled = true; ctx.drawImage(tile, l, t, pw, ph);
    ctx.font = `12px ${Plot.FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    [250, 500, 1000, 2000, 4000, 8000].forEach(v => {
        ctx.fillStyle = C.muted; ctx.fillText(v.toLocaleString('en-US'), clamp(X(v), l + 10, l + pw - 14), t + ph + 6);
        ctx.beginPath(); ctx.moveTo(X(v), t); ctx.lineTo(X(v), t + ph); ctx.stroke();
    });
    ctx.fillText('TR (ms)', l + pw / 2, t + ph + 22);
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    [0, 50, 100, 150].forEach(v => ctx.fillText(v, l - 6, Math.max(Y(v), t + 6)));
    ctx.save(); ctx.translate(9, t + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillText('TE (ms)', 0, 0); ctx.restore();

    if (S.moved) {              // the line answers the prediction, so it appears with the first move
        ctx.save();
        ctx.beginPath(); ctx.rect(l, t, pw, ph); ctx.clip();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
        line.forEach(([tr, te], i) => i ? ctx.lineTo(X(tr), Y(te)) : ctx.moveTo(X(tr), Y(te)));
        ctx.stroke(); ctx.restore();
        Plot.label(ctx, 'equally bright', X(620), Y(82), { rim });
        ['white matter', 'brighter'].forEach((text, i) => Plot.label(ctx, text, l + 8, Y(50) + 15 * i, { weight: 400, rim }));
        ['grey matter', 'brighter'].forEach((text, i) => Plot.label(ctx, text, l + pw - 8, Y(66) + 15 * i, { align: 'right', weight: 400, rim }));
    }
    TYPICAL.forEach(([{ TR, TE }, text]) => {
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(TR), Y(TE), 6, 0, 2 * Math.PI); ctx.stroke();
        if (TR < 1000) Plot.label(ctx, text, X(TR) + 14, Y(TE), { rim }); else Plot.label(ctx, text, X(TR), Y(TE) - 16, { align: 'center', rim });
    });
    ctx.fillStyle = C.orange; ctx.beginPath(); ctx.arc(X(S.tr), Y(S.te), 8, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = rim; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
}

/** White against grey matter: protons × grown back × not faded = signal, the factor with the largest ratio is marked */
function drawFactors(canvas, f) {
    const { ctx, w, h } = Plot.prepare(canvas), gw = w / 4, y0 = h - 20, top = 64, Y = v => y0 - v * (y0 - top), bw = Math.min(52, gw * 0.33);
    if (h < 100) return;
    const first = largest(terms(f));
    [['pd', 'pd', 'Protons', 'proton density', C.muted, '×'], ['t1', 'mz', 'Grown back', 'TR and T1', C.blue, '×'],
        ['t2', 'decay', 'Not faded', 'TE and T2', C.aqua, '='], ['signal', 'S', 'Signal', 'in the image', C.ink, '']].forEach(([id, key, text, sub, color, sign], i) => {
        const cx = (i + 0.5) * gw;
        if (id === first) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.07)'; ctx.fillRect(cx - gw / 2 + 9, 17, gw - 18, h - 17);
            Plot.label(ctx, 'largest difference', cx, 9, { align: 'center', rim: null });
        }
        Plot.label(ctx, text, cx, 27, { align: 'center', color, rim: null });
        Plot.label(ctx, sub, cx, 41, { align: 'center', color: C.muted, weight: 400, px: gw < 110 ? 11 : 12, rim: null });
        ['wm', 'gm'].forEach((k, j) => {
            const x = Math.round(cx + (j ? 2 : -bw - 2)), v = f[k][key];
            ctx.fillStyle = Tissue[k].color; ctx.fillRect(x, Y(v), bw, y0 - Y(v));
            Plot.label(ctx, v.toFixed(2), x + bw / 2, Y(v) - 8, { align: 'center', px: bw < 34 ? 11 : 12 });
            Plot.label(ctx, SHORT[k], x + bw / 2, y0 + 11, { align: 'center', color: Tissue[k].color, px: bw < 34 ? 11 : 12, rim: null });
        });
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - bw - 6, y0 + 0.5); ctx.lineTo(cx + bw + 6, y0 + 0.5); ctx.stroke();
        if (sign) Plot.label(ctx, sign, cx + gw / 2, (top + y0) / 2, { align: 'center', px: 20, rim: null });
    });
}

// ===================== Lesion with more water =====================

/** From white matter (0) to free water (1). Schematic path; 0.35 gives the common lesion of contrast.js */
const watery = k => ({ T1: 600 * Math.pow(7.5, k), T2: 80 * Math.pow(27.5, Math.pow(k, 1.5)), pd: 0.7 + 0.3 * Math.pow(k, 0.7), b: 0.38 });
const LESION_COLOR = C.magenta;

// ===================== Bleeds =====================

/** Three old bleeds, two in the thalami and one in the white matter: centre in the 512 map, radius a in mm, side of the arrow */
const BLEEDS = [{ x: 228, y: 266, a: 1.5, side: -1 }, { x: 300, y: 266, a: 1, side: 1 }, { x: 212, y: 138, a: 1, side: -1 }];
const PIXEL = Head.SIZE / Slice.N, THICK = 5;           // mm: pixel of the 256 × 256 image, slice thickness
const DCHI = 2;                         // ppm, susceptibility of the bleed against tissue
const T2_BLEED = 40, R2P_BLEED = 50;    // ms; extra R2′ inside the bleed, 1/s at 1.5 T
const REACH = 16;                       // pixels around the centre in which the field is disturbed

const profiles = new Map();
/**
 * Signal around a bleed relative to white matter, as a function of the position (mm) of the voxel; B₀ is perpendicular to the slice.
 * Outside the sphere ΔB = Δχ/3 · B₀ · (a/r)³ · (3cos²θ − 1). A spin echo undoes this phase, a gradient echo does not.
 */
function bleedProfile(a, { te, b0, gre }) {
    const key = [a, te, b0, gre].join();
    if (profiles.has(key)) return profiles.get(key);
    const turns = gre ? 2 * Math.PI * 42.577 * b0 * DCHI / 3 * te / 1000 : 0, nz = 60, step = 0.025, sub = 5;
    const inside = Math.exp(-te / T2_BLEED + te / Tissue.wm.T2 - (gre ? te * R2P_BLEED / 1000 * b0 / 1.5 : 0));
    const table = [];                   // sums through the slice at a distance r from the centre
    const column = i => {
        if (table[i]) return table[i];
        let c = 0, s = 0, n = 0;
        for (let j = 0; j < nz; j++) {
            const z = ((j + 0.5) / nz - 0.5) * THICK, r2 = i * step * i * step + z * z;
            if (r2 < a * a) { n++; continue; }
            const p = turns * Math.pow(a * a / r2, 1.5) * (3 * z * z / r2 - 1);
            c += Math.cos(p); s += Math.sin(p);
        }
        return table[i] = [c, s, n];
    };
    const level = (x, y = 0) => {
        let c = 0, s = 0, n = 0;
        for (let i = 0; i < sub * sub; i++) {
            const dx = ((i % sub + 0.5) / sub - 0.5) * PIXEL, dy = ((Math.floor(i / sub) + 0.5) / sub - 0.5) * PIXEL;
            const q = column(Math.round(Math.hypot(x + dx, y + dy) / step));
            c += q[0]; s += q[1]; n += q[2];
        }
        return (Math.hypot(c, s) + n * inside) / (sub * sub * nz);
    };
    if (profiles.size > 300) profiles.clear();
    profiles.set(key, level);
    return level;
}

/** Width (mm) of the zone in which the signal is below 70% of white matter; 0 if there is none */
function apparentWidth(profile) {
    let x = 0;
    while (x < 12 && profile(x) < 0.7) x += 0.05;
    return 2 * x;
}
const widthCache = {};
/** The same for the 3 mm bleed on the gradient echo at a whole number of ms */
const greWidth = (te, b0) => widthCache[`${te} ${b0}`] ??= apparentWidth(bleedProfile(1.5, { te, b0, gre: true }));

const darkMaps = new Map();
/** Darkening of the image by the bleeds, for the option `each` of Slice */
function darken(settings) {
    const N = Slice.N, key = Object.values(settings).join(), known = darkMaps.get(key), m = known || new Float32Array(N * N).fill(1), shapes = {};
    if (!known) BLEEDS.forEach(({ x, y, a }) => {
        const f = shapes[a] ??= bleedProfile(a, settings), cx = x >> 1, cy = y >> 1;
        for (let j = -REACH; j <= REACH; j++) for (let i = -REACH; i <= REACH; i++) m[(cy + j) * N + cx + i] = f(i * PIXEL, j * PIXEL);
    });
    if (darkMaps.size > 60) darkMaps.clear();
    darkMaps.set(key, m);
    return (v, x, y) => v * m[(y >> 1) * N + (x >> 1)];
}
/** What a reader sees of the bleeds in white matter with the signal wm; least = smallest difference that stands out */
function bleedLook(settings, wm, least) {
    const [large, small] = [1.5, 1].map(a => bleedProfile(a, settings)), shows = (f, level) => f(0) < level && wm * (1 - f(0)) > least;
    if (!shows(large, 0.75)) return 'none';
    if (!shows(small, 0.7)) return 'one';
    return apparentWidth(large) > 3.2 && apparentWidth(small) > 2.1 ? 'blooming' : 'small';
}

const steps = [
    {
        id: 'tr', nav: 'TR and T1', portrait: true,
        question: 'Every tissue gets the same pulse. Why is one bright and another dark?',
        lead: 'An image needs many pulses. Each 90° pulse uses up the M along B₀, and M has to grow back before the next one (T1, Part 1, step 1). The time between two pulses is TR. Every tissue grows back at its own speed.',
        predict: {
            q: 'The next pulse comes early, after 500 ms. Which tissue gives the most signal?',
            options: ['CSF, because it has the most protons', 'Fat, because it grows back fastest', 'All give the same'],
            answer: 1,
            feedback: 'Fat has the shortest T1: 86% of its M is back after 500 ms. CSF has the most protons, but only 11% of its M is back.'
        },
        run: 'Wait for the next pulse', duration: 10000, live: ['tr1'],
        controls: [{ type: 'range', key: 'tr1', label: 'Repetition time TR', min: 100, max: 6000, step: 100, fmt: ms }],
        explain: `
            <p><b>TR sets the T1 contrast.</b> At the next 90° pulse a tissue has got back 1 − e<sup>−TR/T1</sup> of its M. With a short TR this differs strongly between tissues, with a very long TR it is nearly 1 for all.</p>
            <p><b>How to read the bars.</b> The dashed outline is the proton density: all the signal a tissue could give. The hatched part is lost, the solid part is the signal. Its height is the brightness in the image. The strip at the left shows which height is black and which is white.</p>
            <p><b>Why some images are grainy.</b> The receiver noise is the same in every image. The weaker the signal, the more you see of it.</p>
            <p><b>In the clinic.</b> A T1-weighted spin echo at 1.5 T uses a TR of about 400 to 700 ms and a TE of 10 to 20 ms.</p>
            <p><b>About the model.</b> Typical T1, T2 and proton density at 1.5 T. The signal is read right after the pulse here; the echo time follows in the next step. The slice is that of a real head: a 7 T MRI, split into the four tissues. The scalp counts as fat. The thalamus and the globus pallidus come out almost like white matter.</p>`,
        views: [{ id: 'bars', title: 'How much of each tissue can give signal?', cls: 'wide' }, { id: 'img', title: 'The image', cls: 'narrow' }],
        plots: [{ id: 'rec', title: 'M grows back along B₀' }],
        draw(u, l) {
            const TR = S.tr1, t = TR * phase(u, 0.05, 0.8), hit = phase(u, 0.8, 0.88), at = x => perTissue(k => Tissue.spinEcho(k, { TR: x }));
            const f = at(t), top = windowTop(at(TR)), span = TR > 2000 ? 8000 : 2000;           // one window for the whole run: the image brightens because M grows
            drawBars(l.canvas.bars, columns(f, k => [`T1 ${k.T1} ms`]), { losses: ['t1'], top, flash: hit > 0 ? 1 - hit : 0 });
            picture(l.canvas.img, healthy, f, top, { note: hit > 0 ? `TR = ${TR} ms` : u ? say`if the pulse came after ${Math.round(t)} ms` : '' });
            const M = k => x => Tissue.spinEcho(k, { TR: x }).S;
            Plot.draw(l.canvas.rec, {
                x: { min: 0, max: span, label: 'Time since the last 90° pulse (ms)', short: 'Time (ms)' }, y: { min: 0, max: 1, label: 'M along B₀', ticks: [0, 0.5, 1] },
                legend: false, rightPad: 96, endLabels: hit > 0 ? names(k => M(k)(span)) : [],
                series: Tissue.ORDER.flatMap(k => [
                    ...hit > 0 ? [{ color: Tissue[k].color, width: 1.5, alpha: 0.6, dash: [5, 4], ...curve(M(Tissue[k]), t, span) }] : [],
                    { name: Tissue[k].name, color: Tissue[k].color, width: 3, end: u > 0, ...curve(M(Tissue[k]), 0, Math.max(t, 1e-6)) }
                ]),
                vlines: [{ x: TR, label: 'next 90° pulse', color: C.orange }]
            });
            const g = k => pct(f[k].mz), r = f.gm.S / f.wm.S, time = ms(t);
            if (u === 0) return ['<strong>Right after a 90° pulse.</strong> The pulse has used up the M along B₀, so every bar is empty. A second pulse now would give no signal.', time];
            if (!hit) return ['<strong>Growing back.</strong> Fat fills fastest, CSF slowest. The image shows what you would get if the next pulse came now.', time];
            if (hit < 1) return [say`<strong>The next 90° pulse.</strong> It comes after TR = ${TR} ms and turns into signal whatever has grown back until then.`, time];
            if (TR <= 200) return [say`<strong>T1-weighted, but with little signal.</strong> After ${TR} ms even fat is back to only ${g('fat')}, white matter to ${g('wm')}. The image is grainy.`, time];
            if (r < 0.93) return [say`<strong>T1-weighted.</strong> After ${TR} ms fat is back to ${g('fat')}, white matter to ${g('wm')}, CSF only to ${g('csf')}. A short T1 makes a tissue bright, a long T1 makes it dark.`, time];
            if (r < 1.07) return ['<strong>In between.</strong> Grey and white matter now look alike: white matter grows back faster, but grey matter has more protons.', time];
            return [say`<strong>Long TR.</strong> Fat, white and grey matter are almost completely back, so T1 hardly matters for them. Only CSF still lags behind, at ${g('csf')}.`, time];
        }
    },
    {
        id: 'te', nav: 'TE and T2', portrait: true,
        question: 'Why is the same CSF bright on another image?',
        lead: 'Now TR is long, so fat, white and grey matter are nearly back before each pulse. What you change here is the echo time TE: the time from the pulse to the echo that the scanner reads (Part 1, step 5). Make TE longer and watch the bars.',
        predict: {
            q: 'The signal is read 100 ms after the pulse instead of at once. What has happened to the signal of CSF?',
            options: ['It has grown, that is why CSF is bright', 'It is nearly the same, but the others have faded', 'It has faded as fast as the others'],
            answer: 1,
            feedback: 'Nothing gets brighter by waiting. CSF keeps 96% of its signal, white matter only 29%, so CSF is what remains bright. Fat fades too on this spin echo; on the usual fast spin echo it stays bright (Explain more).'
        },
        run: 'Make TE longer', duration: 10000, live: ['te2', 'tr2'],
        controls: [{ type: 'range', key: 'te2', label: 'Echo time TE', min: 10, max: 200, step: 5, fmt: ms }],
        advanced: [{ type: 'range', key: 'tr2', label: 'TR', min: 2000, max: 6000, step: 100, fmt: ms }],
        explain: `
            <p><b>TE sets the T2 contrast.</b> At the echo a tissue has kept e<sup>−TE/T2</sup> of its signal. Together with step 1: S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup>.</p>
            <p><b>Why T2 and not T2*.</b> This is a spin echo. Its 180° pulse at TE/2 undoes the effect of field inhomogeneity (Part 1, step 5).</p>
            <p><b>Contrast costs signal.</b> A later echo separates the tissues better, but all of them have less signal. A TE of 80 to 120 ms is the usual compromise in the brain, with a TR of 3000 ms or more.</p>
            <p><b>The window.</b> At the end white is set a little above the brightest brain tissue, so the image is bright again although the signals have dropped. You do the same when you set the window at the workstation. Scalp fat may be saturated.</p>
            <p><b>Fat on real images.</b> Most T2-weighted images today are fast spin echo with many 180° pulses. Fat stays bright on them. This model is a spin echo with one 180° pulse, on which fat is dark.</p>`,
        views: [{ id: 'bars', title: 'How much signal is left at the echo?', cls: 'wide' }, { id: 'img', title: 'The image', cls: 'narrow' }],
        plots: [{ id: 'dec', title: 'Height of the echo' }],
        draw(u, l) {
            const TR = S.tr2, TE = S.te2, te = TE * phase(u, 0.05, 0.82), at = x => perTissue(k => Tissue.spinEcho(k, { TR, TE: x }));
            const f = at(te), first = windowTop(at(0)), last = windowTop(at(TE)), set = phase(u, 0.88, 1), end = u >= 0.82;
            drawBars(l.canvas.bars, columns(f, k => [`T2 ${k.T2} ms`]), { losses: ['t1', 't2'], top: lerp(first, last, set) });
            picture(l.canvas.img, healthy, f, lerp(first, last, set), { note: end ? `TE = ${TE} ms` : u ? say`if the echo came after ${Math.round(te)} ms` : '' });
            const E = k => x => Tissue.spinEcho(k, { TR, TE: x }).S;
            Plot.draw(l.canvas.dec, {
                x: { min: 0, max: 200, label: 'Echo time TE (ms)', short: 'TE (ms)' }, y: { min: 0, max: 1, label: 'Signal', ticks: [0, 0.5, 1] },
                legend: false, rightPad: 96, endLabels: end ? names(k => E(k)(200)) : [],
                series: Tissue.ORDER.flatMap(k => [
                    ...end ? [{ color: Tissue[k].color, width: 1.5, alpha: 0.6, dash: [5, 4], ...curve(E(Tissue[k]), te, 200) }] : [],
                    { name: Tissue[k].name, color: Tissue[k].color, width: 3, end: te > 0, ...curve(E(Tissue[k]), 0, Math.max(te, 1e-6)) }
                ]),
                vlines: [{ x: TE, label: `TE = ${TE} ms` }]
            });
            const g = k => pct(f[k].decay), time = `TE ${Math.round(te)} ms`;
            if (u === 0) return ['<strong>An echo right after the pulse</strong> would contain everything that has grown back. Any later echo is lower.', time];
            if (!set) return ['<strong>TE gets longer.</strong> Fat, white and grey matter lose signal fast with T2, CSF hardly at all. All bars only get lower.', time];
            if (set < 1) return [f.gm.S < 0.5 * first ? '<strong>Setting the window.</strong> The image is dark, so white is set to the brightest brain tissue. Now the contrast is clear, and so is the noise.'
                : '<strong>Setting the window.</strong> White is set to the brightest brain tissue again, so the image gets brighter.', time];
            const name = weighting(f);
            if (name === 't2') return [say`<strong>T2-weighted.</strong> At TE = ${TE} ms white matter keeps ${g('wm')} of its signal, CSF ${g('csf')}. A long T2 makes a tissue bright, but weak signals make the image grainier.`, time];
            if (name === 'pd-t2') return ['<strong>In between.</strong> T2 begins to separate the tissues, but proton density still counts as much.', time];
            return ['<strong>Proton density-weighted.</strong> T2 has had little time to act. Grey matter is slightly brighter than white matter because it has more protons.', time];
        }
    },
    {
        id: 'weight', nav: 'Weighting', portrait: true,
        question: 'What does “weighted” really mean?',
        lead: 'Proton density (PD), T1 and T2 act on every image. TR and TE only decide which of the three makes the largest difference between two tissues. The image is named after that one. Click or drag on the map.',
        predict: {
            q: 'What contrast between grey and white matter do you get with a short TR and a long TE?',
            options: ['T1 and T2 contrast at the same time', 'Hardly any contrast', 'Proton density contrast'],
            answer: 1,
            feedback: 'T1 makes white matter brighter, T2 makes grey matter brighter. With a short TR and a long TE the two work against each other, and little signal is left. Try TR 500 ms with TE 75 ms.'
        },
        controls: [
            { type: 'presets', label: 'Typical settings', items: TYPICAL.map(([{ TR, TE }, , label]) => ({ label, set: { tr: TR, te: TE } })) },
            { type: 'range', key: 'tr', label: 'TR', min: 250, max: 8000, step: 50, fmt: ms },
            { type: 'range', key: 'te', label: 'TE', min: 5, max: 150, step: 5, fmt: ms }
        ],
        explain: `
            <p><b>Weighted, not pure.</b> The signal is a product of three factors. The factor that differs most between two tissues gives the image its name. The other two are still in it.</p>
            <p><b>Short TR, short TE:</b> T1-weighted. <b>Long TR, long TE:</b> T2-weighted. <b>Long TR, short TE:</b> both are kept small, and proton density remains.</p>
            <p><b>Short TR, long TE</b> is not used. A tissue with a long T1 usually has a long T2 as well. The long T1 makes it darker, the long T2 brighter, and the two effects cancel.</p>
            <p><b>It depends on the tissues.</b> The map compares grey and white matter. CSF has a much longer T1: at a TR of 4000 ms only 59% of its M is back. That is why CSF is not bright on a proton density image, although it has the most protons.</p>
            <p><b>About the model.</b> The signal is calculated with the formula of step 2. The effect of the 180° pulse on the recovery is left out. This matters only where TE is not much shorter than TR, in the upper left corner of the map.</p>`,
        views: [{ id: 'img', title: 'The image', cls: 'narrow' }, { id: 'map', title: 'Map of all spin-echo images', sub: 'colour = what makes the largest difference', cls: 'wide' }],
        plots: [{ id: 'factors', title: 'White matter against grey matter' }],
        setup(l) {
            const c = l.canvas.map;
            const move = e => {
                const r = c.getBoundingClientRect(), m = mapFrame(c);
                S.tr = Math.round(m.tr(e.clientX - r.left) / 50) * 50; S.te = Math.max(5, Math.round(m.te(e.clientY - r.top) / 5) * 5);
                l.changed('tr');
            };
            c.style.cursor = 'crosshair'; c.style.touchAction = 'pan-y pinch-zoom';
            c.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') { c.setPointerCapture(e.pointerId); move(e); } });
            c.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && e.buttons) move(e); });
            c.addEventListener('click', move);              // a tap: a finger that drags scrolls the page
        },
        change() { S.moved = true; },
        draw(u, l) {
            const f = perTissue(k => Tissue.spinEcho(k, { TR: S.tr, TE: S.te })), weak = Math.max(f.csf.S, f.gm.S, f.wm.S) < 0.13;
            picture(l.canvas.img, healthy, f, windowTop(f), { note: `TR ${S.tr}, TE ${S.te} ms` });
            drawMap(l.canvas.map);
            drawFactors(l.canvas.factors, f);
            const text = {
                none: '<strong>Hardly any contrast.</strong> T1 makes white matter brighter, T2 and proton density make grey matter brighter. Here they cancel.',
                mixed: '<strong>Mixed.</strong> T1 has the largest single effect, but T2 and proton density act against it and together outweigh it. Contrast is low.',
                t1: '<strong>T1-weighted.</strong> T1 makes the largest difference. White matter has the shorter T1, so it is brighter than grey matter.',
                t2: '<strong>T2-weighted.</strong> T2 makes the largest difference. Grey matter has the longer T2, so it is brighter than white matter.',
                pd: '<strong>Proton density-weighted.</strong> It makes the largest difference here. Grey matter has more protons, so it is slightly brighter than white matter.',
                'pd-t2': '<strong>In between.</strong> Proton density and T2 both make grey matter brighter, by about the same amount.'
            }[weighting(f)];
            return say(text) + (weak ? ' ' + say('Little signal is left, so the image is grainy.') : '');
        }
    },
    {
        id: 'lesion', nav: 'Lesion', upright: true,
        question: 'What happens to the image when tissue takes up water?',
        lead: 'Oedema, infarction, inflammation and most tumours add free water to the tissue. Free water makes T1 and T2 longer. Add water to the marked place in the white matter and watch both images.',
        predict: {
            q: 'Water makes both T1 and T2 of the lesion longer. What do you see?',
            options: ['Bright on both images', 'Dark on T1-weighted, bright on T2-weighted', 'Bright on T1-weighted, dark on T2-weighted'],
            answer: 1,
            feedback: 'A long T1 means that less M has grown back at a short TR: dark. A long T2 means that more signal is left at a long TE: bright.'
        },
        run: 'Add water to the tissue', duration: 6000, live: ['water'],
        controls: [{ type: 'range', key: 'water', label: 'Water added', min: 0, max: 100, step: 5, fmt: v => `${v}%` }],
        explain: `
            <p><b>Why both at once.</b> Water that is not bound to large molecules has a long T1 and a long T2. Anything that adds such water shifts the tissue toward CSF. That is why so many different diseases look alike on T1 and T2, and why the location, the shape and other sequences are needed for a diagnosis.</p>
            <p><b>T2 is the more sensitive one.</b> A little extra water already makes a visible difference on T2-weighted images. On T1-weighted images the higher proton density partly hides the effect of the longer T1.</p>
            <p><b>Exceptions.</b> Bright on T1 are substances that shorten T1: fat, methaemoglobin, protein-rich fluid, melanin, some calcifications and gadolinium (2.3). Dark on T2 are iron, calcification, very dense tissue and fast flow.</p>
            <p><b>What T2 cannot do.</b> CSF is bright as well. Beside a ventricle or in the cortex a lesion is easily missed. Lesson 2.2 removes the signal of CSF.</p>
            <p><b>About the model.</b> The slider moves T1, T2 and proton density together from white matter (0%) to CSF (100%). Real lesions scatter around such a line. All lesion values in Part 2 are typical values, not measurements of a patient. The T2-weighted image is a spin echo with one 180° pulse, so fat is dark on it (step 2).</p>`,
        views: [{ id: 't1', title: 'T1-weighted', sub: 'TR 500, TE 10 ms' }, { id: 't2', title: 'T2-weighted', sub: 'TR 4000, TE 100 ms' }],
        plots: [{ id: 'b1', title: 'Signal on the T1-weighted image' }, { id: 'b2', title: 'Signal on the T2-weighted image' }],
        draw(u, l) {
            const water = S.water * phase(u, 0.05, 0.95), lesion = watery(water / 100), ten = v => Math.round(v / 10) * 10;
            const ring = { ...HEAD_LESION, rx: HEAD_LESION.rx + 9, ry: HEAD_LESION.ry + 9 };        // marks the place as long as the lesion is hard to see
            [['t1', 'b1', 'T1', 't1'], ['t2', 'b2', 'T2', 't2']].forEach(([image, bars, name, seq]) => {
                const at = k => Tissue.spinEcho(k, Tissue.SEQ[seq]), f = perTissue(at), top = windowTop(f), own = { ...f, lesion: at(lesion) };         // window of the normal brain
                picture(l.canvas[image], withLesion, own, top, { rings: water < 18 ? [ring] : [] });
                const col = (k, t, color) => ({ name: k === 'lesion' ? 'Lesion' : Tissue[k].name, short: SHORT[k], color, f: own[k], sub: [`${name} ${ten(t[name])} ms`] });
                drawBars(l.canvas[bars], [col('wm', Tissue.wm, Tissue.wm.color), col('lesion', lesion, LESION_COLOR), col('csf', Tissue.csf, Tissue.csf.color)], { losses: ['t1', 't2'], top });
            });
            const time = say`${Math.round(water)}% water`;
            if (water === 0) return ['<strong>No extra water.</strong> The marked place is still normal white matter, so neither image shows anything.', time];
            if (water < 18) return ['<strong>A little more water.</strong> The lesion begins to show on T2, while T1 shows almost nothing. T2-weighted images are the more sensitive ones.', time];
            if (water <= 60) return ['<strong>One change, two opposite signs.</strong> T1 is longer: less M has grown back, so the lesion is dark on T1. T2 is longer: less signal has faded, so it is bright on T2.', time];
            return ['<strong>Close to free fluid,</strong> as in a cyst or an old cavity. The lesion looks more and more like CSF on both images.', time];
        }
    },
    {
        id: 'bleeds', nav: 'T2* and bleeds',
        question: 'Why look for small bleeds with a gradient echo?',
        lead: 'Months-old blood leaves haemosiderin behind. Its iron disturbs the field around it. The 180° pulse of a spin echo undoes this. A gradient echo has no such pulse, so its signal fades with the shorter T2* (Part 1, steps 5 and 6). All other settings are the same.',
        predict: {
            q: 'The largest bleed here is 3 mm wide. How large does it look on the gradient echo?',
            options: ['Smaller than 3 mm', '3 mm', 'Larger than 3 mm'],
            answer: 2,
            feedback: 'The iron disturbs the field outside the bleed as well. The protons there lose step and their signal is lost, so the dark spot is larger than the bleed. This is called blooming.'
        },
        run: 'Make TE longer', duration: 9000, live: ['teB', 'preset'],
        controls: [
            { type: 'range', key: 'teB', label: 'Echo time TE', min: 5, max: 40, step: 1, fmt: ms },
            { type: 'presets', label: 'Field strength B₀', items: [1.5, 3, 7].map(b => ({ label: `${b} T`, set: { b0B: b } })) }
        ],
        explain: `
            <p><b>Blooming helps and misleads.</b> It makes bleeds visible that are smaller than a voxel. But the size on the image depends on TE and field strength, so compare follow-up examinations only if both are the same. The disturbance grows in proportion to B₀. At 3 T the same effect needs only about half the TE.</p>
            <p><b>Not every dark dot is a bleed.</b> The other small dark dots, in the sulci, beside the ventricles and around the pineal gland, are mostly normal vessels. Fast blood often gives no signal (2.5). They are just as dark on the spin echo, and a vessel goes on in the next slice.</p>
            <p><b>Not only blood.</b> Calcification disturbs the field as well and is also dark here. The phase of the signal can tell the two apart: iron has a higher susceptibility than the tissue (paramagnetic), calcification a lower one (diamagnetic), so they change the field in opposite directions. In Part 5 you can give an object a positive or a negative susceptibility and compare the fields.</p>
            <p><b>In the clinic.</b> T2*-weighted gradient echo at 1.5 T uses a TE of about 20 to 30 ms, a TR of 500 to 800 ms and a flip angle of about 20° (extra step). Here both images use a TR of 4000 ms and 90°, so that the 180° pulse is the only difference.</p>
            <p><b>Small bleeds are usually looked for with SWI.</b> SWI (susceptibility-weighted imaging) is a 3D gradient echo with thin slices and a long TE, about 40 ms at 1.5 T and 20 ms at 3 T. It also uses the phase of the signal to make veins and iron darker. It shows more small bleeds than an ordinary T2*-weighted image.</p>
            <p><b>About the model.</b> Each bleed is a sphere with a susceptibility 2 ppm above the tissue, B₀ is perpendicular to the slice, voxels are 0.8 × 0.8 × 5 mm. The dark spot is measured where the signal is below 70% of white matter. On real T2-weighted spin echo images old blood is often dark too, because its T2 is short and because water diffuses through the uneven field. The model leaves the diffusion out.</p>`,
        views: [{ id: 'se', title: 'Spin echo', sub: 'with the 180° pulse: T2' }, { id: 'gre', title: 'Gradient echo', sub: 'without it: T2*' }],
        plots: [{ id: 'prof', title: 'Signal along a line through the largest bleed' }, { id: 'size', title: 'Width of the dark spot', sub: 'gradient echo' }],
        draw(u, l) {
            const te = Math.round(S.teB * phase(u, 0.03, 0.9)), b0 = S.b0B, p = { TR: 4000, TE: te, b0 };
            const se = perTissue(k => Tissue.spinEcho(k, p)), gre = perTissue(k => Tissue.gradientEcho(k, { ...p, fa: 90 })), top = windowTop(se);
            const crop = { x: 100, y: 112, w: 324, h: 208 };
            const arrows = BLEEDS.map(({ x, y, a, side }) => ({ x, y, dx: side, dy: 1, gap: a > 1 ? 15 : 11, text: `${2 * a} mm` }));
            picture(l.canvas.se, healthy, se, top, { b0, crop, arrows, each: darken({ te, b0, gre: false }) });
            picture(l.canvas.gre, healthy, gre, top, { b0, crop, arrows, each: darken({ te, b0, gre: true }) });

            const line = (f, echo) => { const q = bleedProfile(1.5, { te, b0, gre: echo }); return curve(x => f.wm.S * q(Math.abs(x)), -8, 8, 160); };
            const width = greWidth(te, b0), level = 0.7 * gre.wm.S;
            Plot.draw(l.canvas.prof, {
                x: { min: -8, max: 8, label: 'Position (mm)' }, y: { min: 0, max: 0.8, label: 'Signal' }, bands: [{ x0: -1.5, x1: 1.5, label: 'true size: 3 mm', color: C.magenta }],
                series: [{ name: 'Spin echo', color: C.muted, width: 2, ...line(se, false) }, { name: 'Gradient echo', color: C.yellow, width: 3, ...line(gre, true) }],
                after(ctx, { X, Y }) {
                    if (!width) return;
                    [-1, 1].forEach(s => Plot.arrow(ctx, X(0), Y(level), X(s * width / 2), Y(level), C.ink, 1.5));
                    Plot.label(ctx, `${width.toFixed(1)} mm`, X(width / 2) + 6, Y(level) + 9);
                }
            });
            const fields = [1.5, 3, 7], times = Array.from({ length: te + 1 }, (_, i) => i), look = b => b === b0 ? { color: C.yellow, width: 3 } : { color: C.muted, width: 1.5 };
            Plot.draw(l.canvas.size, {
                x: { min: 0, max: 40, label: 'Echo time TE (ms)', short: 'TE (ms)' }, y: { min: 0, max: 10, label: 'Width (mm)', ticks: [0, 5, 10] }, legend: false, rightPad: 44,
                hlines: [{ y: 3, color: C.magenta }],
                series: fields.map(b => ({ name: `${b} T`, ...look(b), xs: times, ys: times.map(t => greWidth(t, b)) })),
                points: te ? fields.map(b => ({ x: te, y: greWidth(te, b), color: look(b).color })) : [],
                after(ctx, { m, pw, X, Y }) {
                    Plot.label(ctx, 'true size', m.l + pw - 4, Y(3) + 10, { align: 'right', weight: 400 });
                    let last = Infinity;            // names of the curves, kept apart
                    if (te) fields.forEach(b => {
                        last = Math.min(Y(greWidth(te, b)), last - 14, Y(0) - 9);
                        if (Math.abs(last - Y(3)) < 9) last = Y(3) - 10;            // not on the line of the true size
                        Plot.label(ctx, `${b} T`, X(te) + 9, last, { color: b === b0 ? C.ink : C.muted });
                    });
                }
            });
            const time = `TE ${te} ms`;
            if (te === 0) return ['<strong>At TE = 0</strong> both images would be the same, and the bleeds (arrows) could not be seen.', time];
            if (u < 0.9) return ['<strong>Out of step.</strong> The iron makes the field uneven around each bleed. Without a 180° pulse the protons there lose step, and their signals cancel.', time];
            if (width === 0) return ['<strong>TE is very short.</strong> The protons had almost no time to lose step, so the bleeds hardly show on either image.', time];
            if (width < 3.05) return ['<strong>TE is short.</strong> The protons had little time to lose step, so the bleed is a grey spot, no larger than it really is.', time];
            return ['<strong>Blooming.</strong> The bleed looks larger than it is on the gradient echo, because its iron also disturbs the field in the tissue around it.', time];
        }
    },
    {
        id: 'scan', nav: 'All settings', portrait: true,
        question: 'Which settings does this patient need?',
        lead: 'This patient has the lesion of step 4 and the three bleeds of step 5. All settings are free now. Find one image that shows the lesion well and one that shows the bleeds well.',
        predict: {
            q: 'The lesion is dark at TR 500, TE 10 ms. You change only TR, to 4000 ms. How does the lesion look then?',
            options: ['Still dark', 'It cannot be seen any more', 'Brighter than white matter'],
            answer: 2,
            feedback: 'With a long TR its long T1 no longer costs much signal, and it has more protons. At a TR of about 1500 ms it is as bright as white matter and cannot be seen.'
        },
        controls: [
            {
                type: 'presets', label: 'Typical settings',
                items: [['T1', 'SE', Tissue.SEQ.t1], ['PD', 'SE', Tissue.SEQ.pd], ['T2', 'SE', Tissue.SEQ.t2], ['T1 GRE', 'GRE', Tissue.SEQ.t1gre], ['T2* GRE', 'GRE', Tissue.SEQ.t2star]]
                    .map(([label, seq, { TR, TE, fa }]) => ({ label, set: { seq, iTR: atTR(TR), TE, ...fa ? { FA: fa } : {} } }))
            },
            { type: 'select', key: 'seq', label: 'Sequence', options: [['SE', 'Spin echo (SE)'], ['GRE', 'Gradient echo (spoiled GRE)']] },
            { type: 'range', key: 'iTR', label: 'TR', min: 0, max: TRS.length - 1, step: 1, fmt: i => `${TRS[i]} ms` },
            { type: 'range', key: 'TE', label: 'TE', min: 5, max: 300, step: 5, fmt: ms },
            { type: 'range', key: 'FA', label: 'Flip angle α (extra step)', min: 1, max: 90, step: 1, fmt: v => `${v}°`, when: s => s.seq === 'GRE' },
            {
                type: 'readout', html: s => {
                    const part = (color, text) => `<span style="color:${color}">${text}</span>`;
                    return s.seq === 'SE' ? `S = PD · ${part(C.blue, '(1 − e<sup>−TR/T1</sup>)')} · ${part(C.aqua, 'e<sup>−TE/T2</sup>')}`
                        : `S = PD · ${part(C.blue, '(1 − E₁)/(1 − E₁ cos α)')} · ${part(C.orange, 'sin α')} · ${part(C.yellow, 'e<sup>−TE/T2*</sup>')}`;
                }
            }
        ],
        advanced: [
            { type: 'range', key: 'B0', label: 'Field strength B₀', min: 0.5, max: 7, step: 0.5, fmt: v => `${v} T` },
            { type: 'range', key: 'r2p', label: 'Field inhomogeneity R2′ (at 1.5 T)', min: 0, max: 100, step: 1, fmt: v => `${v} s⁻¹`, when: s => s.seq === 'GRE' },
            { type: 'check', key: 'patient', label: 'Show the lesion and the bleeds' }
        ],
        explain: `
            <p><b>What each setting does.</b></p>
            <ul><li><b>TR</b> longer: the blue parts shrink, less T1 contrast, longer scan.</li>
            <li><b>TE</b> longer: the aqua or yellow parts grow, more T2 or T2* contrast, less signal.</li>
            <li><b>Flip angle</b> smaller (gradient echo): less blue, more orange, less T1 contrast at the same TR (extra step).</li>
            <li><b>Field strength</b> higher: T1 gets longer, T2* gets shorter, more signal and so less grain.</li></ul>
            <p><b>The numbers beside the bars</b> multiply: proton density × grown back × (gradient echo: sin α) × not faded = signal.</p>
            <p><b>Why several sequences.</b> The lesion shows best on the T2-weighted spin echo, the bleeds on the T2*-weighted gradient echo, the anatomy on the T1-weighted image. Inversion recovery, FLAIR and STIR follow in <a href="inversion.html">2.2</a>.</p>
            <p><b>Limits of TE.</b> The echo has to come before the next pulse. Here TE is at most TR/2 for the spin echo and TR − 5 ms for the gradient echo; the other setting follows.</p>
            <p><b>About the model.</b> T1 of grey and white matter grows with B₀<sup>0.38</sup> (after Rooney et al., MRM 2007), of fat with about B₀<sup>0.2</sup>, that of CSF stays the same. R2′ grows in proportion to B₀. T2 is kept constant, which is a simplification: it becomes somewhat shorter at high field. For the gradient echo E₁ = e<sup>−TR/T1</sup>, with ideal spoiling.</p>`,
        views: [{ id: 'bars', title: 'From protons to signal', cls: 'wide' }, { id: 'img', title: 'The image', cls: 'narrow' }],
        plots: [{ id: 'overTR', title: 'Signal and TR', sub: 'colours as in the bars' }, { id: 'overTE', title: 'Signal and TE' }, { id: 'overFA', title: 'Signal and flip angle' }],
        link: { label: 'Continue: 2.2 Inversion recovery →', href: 'inversion.html' },
        /** The echo comes before the next pulse: the setting that was not moved follows */
        change(key) {
            const longest = () => Math.max(5, Math.floor((S.seq === 'SE' ? TRS[S.iTR] / 2 : TRS[S.iTR] - 5) / 5) * 5);
            if (key === 'TE') while (S.TE > longest()) S.iTR++;
            else S.TE = Math.min(S.TE, longest());
        },
        draw(u, l) {
            const gre = S.seq === 'GRE', TR = TRS[S.iTR], p = { TR, TE: S.TE, fa: S.FA, b0: S.B0, r2p: S.r2p };
            const at = (k, change) => Tissue[gre ? 'gradientEcho' : 'spinEcho'](k, { ...p, ...change }), f = perTissue(k => at(k)), lesion = at(Tissue.lesion), top = windowTop(f);
            const sub = (k, v) => [`T1 ${Math.round(Tissue.t1(k, S.B0))} ms`, gre ? `T2* ${Math.round(v.T2s)} ms` : `T2 ${k.T2} ms`];
            const cols = columns(f, sub);
            if (S.patient) cols.splice(3, 0, { name: 'Lesion', color: LESION_COLOR, f: lesion, sub: sub(Tissue.lesion, lesion) });
            drawBars(l.canvas.bars, cols, { losses: gre ? ['t1', 'rf', 't2s'] : ['t1', 't2'], top, factors: true });
            const bleeds = { te: S.TE, b0: S.B0, gre }, sigma = SIGMA * 1.5 / S.B0, look = bleedLook(bleeds, f.wm.S, Math.max(3 * sigma, 0.05 * top));
            const noisy = Math.max(f.csf.S, f.gm.S, f.wm.S) * S.B0 / 1.5 < 5 * SIGMA;
            const arrows = !S.patient || noisy ? [] : BLEEDS.filter(({ a }) => look !== 'none' && (a > 1 || look !== 'one')).map(({ x, y, a, side }) => ({ x, y, dx: side, dy: 1, gap: a > 1 ? 15 : 11 }));
            picture(l.canvas.img, S.patient ? withLesion : healthy, { ...f, lesion }, top, { b0: S.B0, each: S.patient ? darken(bleeds) : undefined, arrows, note: `TR ${TR}, TE ${S.TE} ms${gre ? `, α ${S.FA}°` : ''}` });

            l.canvas.overFA.closest('.panel').hidden = !gre;            // before the other two are drawn: they take the room
            const plot = (id, key, now, max, label, fmt) => {
                const lines = Tissue.ORDER.map(k => ({ name: Tissue[k].name, color: Tissue[k].color, width: 2, ...curve(x => at(Tissue[k], { [key]: x }).S, key === 'TR' ? 1 : 0, max) }));
                Plot.draw(l.canvas[id], {
                    x: { min: 0, max, label }, y: { min: 0, max: 1.05 * Math.max(...lines.flatMap(s => [...s.ys])), label: 'Signal' }, legend: false, series: lines,
                    vlines: [{ x: now, color: C.orange, label: fmt }], points: Tissue.ORDER.map(k => ({ x: now, y: f[k].S, color: Tissue[k].color }))
                });
            };
            plot('overTR', 'TR', TR, TR > 5000 ? 10000 : TR > 1000 ? 5000 : 1500, 'TR (ms)', `${TR} ms`);
            plot('overTE', 'TE', S.TE, S.TE > 150 ? 300 : 150, 'TE (ms)', `${S.TE} ms`);
            if (gre) plot('overFA', 'fa', S.FA, 90, 'Flip angle (°)', `${S.FA}°`);

            if (noisy) return '<strong>Mostly noise.</strong> With these settings hardly any signal is left in any part of the brain.';
            const name = weighting(f), csfBright = f.csf.S > f.gm.S, iron = gre && look === 'blooming' && (name === 'pd' || name === 'pd-t2');
            const image = Math.max(f.gm.S, f.wm.S) < 0.16 * top ? '<strong>Only CSF is bright.</strong> The echo comes so late that grey and white matter are almost black.'
                : iron ? '<strong>T2*-weighted.</strong> Grey matter is a little brighter than white matter. This image is made to show iron.'
                : name === 'none' || name === 'mixed' ? '<strong>Little contrast.</strong> T1 works against T2 and proton density, so grey and white matter look alike.'
                : name === 't1' ? (f.csf.S < 0.75 * f.wm.S ? '<strong>T1-weighted.</strong> White matter is brighter than grey matter, and CSF is dark.' : '<strong>T1-weighted.</strong> White matter is brighter than grey matter.')
                : name === 'pd' ? '<strong>Mostly proton density.</strong> Grey matter is slightly brighter than white matter.'
                : name === 'pd-t2' ? '<strong>Between proton density and T2.</strong> Grey matter is brighter than white matter.'
                : gre ? '<strong>T2*-weighted.</strong> Grey matter is brighter than white matter.'
                : csfBright ? '<strong>T2-weighted.</strong> CSF is bright, and grey matter is brighter than white matter.'
                : '<strong>T2-weighted.</strong> Grey matter is brighter than white matter.';
            if (!S.patient) return image;
            const r = Math.abs(lesion.S - f.wm.S) > 2 * sigma ? lesion.S / f.wm.S : 1;
            const spot = r > 1.2 ? 'The lesion is bright.' : r > 1.08 ? 'The lesion is slightly brighter than white matter.' : r < 0.92 ? 'The lesion is dark.' : 'The lesion hardly shows.';
            const dots = { blooming: 'The bleeds (arrows) are dark dots, larger than they are.', one: 'Only the largest bleed (arrow) shows, as a small dark dot.', small: 'The bleeds (arrows) are small dark dots.', none: 'The bleeds hardly show.' }[look];
            return [image, spot, dots].map(say).join(' ');
        }
    },
    {
        id: 'flip', nav: 'Flip angle', portrait: true, extra: true,
        question: 'What does the flip angle do to the contrast?',
        lead: 'With 90° pulses a short TR gives a T1-weighted image (step 1). A gradient echo may also use smaller pulses (Part 1, step 7). TR stays short here. Change only the flip angle and watch the blue parts of the bars.',
        predict: {
            q: 'TR stays at 250 ms. You lower the flip angle from 80° to 10°. What happens to the image?',
            options: ['It only gets darker', 'The T1 contrast almost disappears', 'The T1 contrast gets stronger'],
            answer: 1,
            feedback: 'At 10° the pulse turns 17% of M into signal but takes only 1.5% of it away from B₀. That is soon made up. Grey and white matter stay above 95%, CSF at 79%, so all tissues give a similar, weak signal.'
        },
        controls: [{ type: 'range', key: 'fa', label: 'Flip angle α', min: 5, max: 90, step: 5, fmt: v => `${v}°` }],
        advanced: [{ type: 'range', key: 'trG', label: 'TR', min: 50, max: 1000, step: 50, fmt: ms }],
        explain: `
            <p><b>Two ways to little T1 contrast.</b> Wait long (long TR), or take little away (small flip angle). The second one is much faster. That is why gradient echo sequences can be proton density- or T2*-weighted with a TR of a few hundred milliseconds.</p>
            <p><b>Signal and loss are not two parts of one whole.</b> Of the M before the pulse, sin α becomes signal and cos α stays along B₀. For a small angle sin α is still clearly above zero, while cos α is nearly 1: some signal at almost no cost.</p>
            <p><b>Compared with the Ernst angle</b> (Part 1, step 7): each tissue has its own. Well above it the image is T1-weighted, well below it T1 hardly matters.</p>
            <p><b>The cost.</b> A small angle also gives little signal, so the image is grainier.</p>
            <p><b>In the clinic.</b> T1-weighted: for example TR 250 ms, 80°. T2*-weighted: TR 500 to 800 ms, about 20°, with a longer TE (step 5).</p>
            <p><b>About the model.</b> Spoiled gradient echo in the steady state, S = PD · sin α · (1 − E₁)/(1 − E₁ cos α) with E₁ = e<sup>−TR/T1</sup>. The echo time is set to zero in this step.</p>`,
        views: [{ id: 'bars', title: 'How much of each tissue becomes signal?', cls: 'wide' }, { id: 'img', title: 'Gradient-echo image', cls: 'narrow' }],
        plots: [{ id: 'pulse', title: 'What one pulse does to M' }],
        draw(u, l) {
            const f = perTissue(k => Tissue.gradientEcho(k, { TR: S.trG, fa: S.fa })), a = S.fa * DEG, top = windowTop(f), r = f.gm.S / f.wm.S, m = k => pct(f[k].mz);
            const share = v => v < 0.095 ? `${(100 * v).toFixed(1)}%` : pct(v), signal = Math.sin(a), taken = 1 - Math.cos(a);
            drawBars(l.canvas.bars, columns(f, k => [`T1 ${k.T1} ms`]), { losses: ['t1', 'rf'], top });
            picture(l.canvas.img, healthy, f, top, { note: `TR ${S.trG} ms, α ${S.fa}°` });
            Plot.draw(l.canvas.pulse, {
                x: { min: 0, max: 90, label: 'Flip angle (°)', short: 'α (°)', ticks: [0, 15, 30, 45, 60, 75, 90] }, y: { min: 0, max: 1.1, label: 'Share of M', ticks: [0, 0.5, 1], fmt: pct },
                series: [{ name: 'turned into signal', color: '#ffffff', width: 3, ...curve(x => Math.sin(x * DEG), 0, 90) }, { name: 'taken away from B₀', color: C.orange, width: 3, ...curve(x => 1 - Math.cos(x * DEG), 0, 90) }],
                vlines: [{ x: S.fa, color: C.orange, dash: [6, 4] }],
                points: [{ x: S.fa, y: signal, color: '#ffffff', label: share(signal), dy: S.fa < 20 ? -24 : undefined }, { x: S.fa, y: taken, color: C.orange, label: share(taken) }]
            });
            if (f.csf.mz > 0.7) return say`<strong>T1 contrast is gone.</strong> The pulse gives ${share(signal)} signal but takes only ${share(taken)} of M away, so M stays nearly full (white matter ${m('wm')}, CSF ${m('csf')}). What is left is mostly proton density.`;
            if (r < 0.93) return say`<strong>T1-weighted.</strong> Each pulse takes ${share(taken)} of M away, and ${S.trG} ms is too short to make up for it. White matter is at ${m('wm')} of its M, CSF at only ${m('csf')}.`;
            if (r < 1.07) return say`<strong>In between.</strong> Grey and white matter now look alike. CSF is still held back by its long T1, at ${m('csf')} of its M.`;
            return say`<strong>Little T1 contrast.</strong> Grey matter is slightly brighter than white matter because it has more protons. Only CSF is still held back by its long T1, at ${m('csf')} of its M.`;
        }
    }
];

const lesson = new Lesson({ steps, state: S, fresh: true });
Head.load().then(() => lesson.redraw());
