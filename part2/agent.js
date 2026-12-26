/**
 * Part 2.3: Contrast Agents
 *
 * Gadolinium adds its own rate to the relaxation of the water around it: 1/T1 = 1/T1₀ + r₁C, 1/T2 = 1/T2₀ + r₂C.
 * Everything else follows from the concentration C (mM = mmol/L): in the tissue, in the blood, in the bladder.
 * Every picture is a function of the progress u and the settings S. Tissue values, r₁, r₂ and signal formulas from
 * contrast.js (1.5 T), the head from head.js. Blood after the standard dose: Parker et al. 2006 with a slower tail; leak: Tofts model.
 *
 * Colours: green = the agent; magenta = the lesion; pale blue = venous blood in the sinus; white = recovered water, the signal;
 * blue / aqua = what T1 / T2 does; orange = RF pulse; yellow = the place to compare (spot B, lowest point of the bladder).
 */

const { C, curve } = Plot;
const { tumour: TUMOUR, blood: BLOOD, csf: URINE, withAgent } = Tissue;       // urine is water like CSF
const LESION = C.magenta, SINUS = '#7db8f5', WM = Tissue.wm.color, DROP = '#10203c';

const S = {
    conc: 0.3, tr: 500,             // step 1: mM, ms
    leak: 0.06,                     // step 2: Ktrans of the lesion, 1/min
    move: 0,                        // step 3: mm
    te: 20                          // step 4: ms
};

const signal = (tissue, conc, seq = Tissue.SEQ.t1) => Tissue.spinEcho(withAgent(tissue, conc), seq).S;
const mM = c => `${c < 0.095 ? c.toFixed(2) : c < 9.95 ? c.toFixed(1) : c.toFixed(0)} mM`;
const loadHead = lesson => Head.load().then(() => lesson.redraw());

/** Repeatable random numbers 0 … 1 */
const random = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

function disc(ctx, x, y, r, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
}

// ===================== Step 1: two drops of tissue water =====================

const PULSE = 0.8, LIT = [0.83, 0.9];               // u: the drops recover, the next pulse comes, the image lights up
const ION = 0.06, WATERS = 60;                      // radius of an ion (with a molecule at its rim) in shares of the box
const IONS = [[0.3, 0.34], [0.7, 0.62], [0.33, 0.78], [0.72, 0.22], [0.52, 0.5], [0.12, 0.55], [0.88, 0.42], [0.52, 0.88], [0.5, 0.12], [0.12, 0.12]];
/** The same molecules in both drops. rank: in which order they recover; waves: a smooth path from three sines per axis */
const waters = (() => {
    const r = random(7), order = Array.from({ length: WATERS }, (_, k) => [r(), k]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
    return order.map((rank, k) => ({
        rank: (rank + 0.5) / WATERS, chance: k * 0.61803 % 1, ion: Math.floor(1000 * r()), side: 2 * Math.PI * r(), home: [0.06 + 0.88 * r(), 0.06 + 0.88 * r()],
        waves: [0, 1].map(() => [1, 2, 3].map(i => [0.16 / i, 2 * (2 + 2.2 * i) * (0.8 + 0.4 * r()), 2 * Math.PI * r()]))
    }));
})();
/** Mirror a path at the walls of the box */
const fold = (v, lo = 0.03, hi = 0.97) => {
    const s = hi - lo, q = ((v - lo) % (2 * s) + 2 * s) % (2 * s);
    return lo + (q > s ? 2 * s - q : q);
};

/**
 * One drop at the moment u. The molecule with rank q recovers at t = −T1 ln(1 − q), so the white circles follow the curve.
 * The share of the rate that belongs to the agent recovers at an ion: that path is shifted so that it touches the ion just then.
 */
function drop(u, conc, tr) {
    const { T1 } = withAgent(TUMOUR, conc), share = 1 - T1 / TUMOUR.T1, ions = IONS.slice(0, Math.round(conc * 10));
    return waters.map(w => {
        const when = -T1 * Math.log(1 - w.rank) / tr * PULSE, touch = ions.length > 0 && w.chance < share && when < PULSE, ion = ions[w.ion % (ions.length || 1)];
        const walk = (axis, v) => w.waves[axis].reduce((s, [a, f, p]) => s + a * Math.sin(f * v + p), 0);
        let p = [Math.cos(w.side), Math.sin(w.side)].map((rim, i) => fold(touch ? ion[i] + ION * rim + walk(i, u) - walk(i, when) : w.home[i] + walk(i, u)));
        // Away from an ion, except at the moment when the molecule recovers there
        const near = ION + 0.022 * (touch ? clamp(Math.abs(u - when) / 0.03) : 1);
        ions.forEach(g => {
            const d = [p[0] - g[0], p[1] - g[1]], r = Math.hypot(...d) || 1e-6;
            if (r < near) p = d.map((v, i) => g[i] + v / r * near);
        });
        return { p, done: u >= when, since: touch ? u - when : -1 };
    });
}

function drawDrops(canvas, u) {
    const { ctx, w, h } = Plot.prepare(canvas), gap = 16, side = Math.min((w - gap - 8) / 2, h - 44), left = (w - 2 * side - gap) / 2, top = 20;
    [0, S.conc].forEach((conc, i) => {
        const x = left + i * (side + gap), t = Math.min(1, u / PULSE) * S.tr, r = Math.max(2.4, side * 0.017), at = p => [x + p[0] * side, top + p[1] * side];
        ctx.fillStyle = DROP; ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(x, top, side, side, 8); ctx.fill(); ctx.stroke();
        IONS.slice(0, Math.round(conc * 10)).forEach(g => {
            const [gx, gy] = at(g), size = ION * side - r;
            disc(ctx, gx, gy, size, C.green);
            Plot.label(ctx, 'Gd', gx, gy + 0.5, { align: 'center', color: '#04150f', px: Math.max(8, size * 0.95), weight: 700, rim: null });
        });
        drop(Math.min(u, PULSE), conc, S.tr).forEach(({ p, done, since }) => {
            const [mx, my] = at(p), fresh = since / 0.05;
            if (u < PULSE && fresh >= 0 && fresh < 1) {                                 // a ring opens where a molecule has just recovered at an ion
                ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.globalAlpha = 1 - fresh;
                ctx.beginPath(); ctx.arc(mx, my, r + 2 + 8 * fresh, 0, 2 * Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
            }
            if (done && u > 0) disc(ctx, mx, my, r * 1.15, '#fff');
            else { ctx.strokeStyle = '#7f93b2'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(mx, my, r, 0, 2 * Math.PI); ctx.stroke(); }
        });
        const middle = { align: 'center' }, now = Math.round(100 * (1 - Math.exp(-t / withAgent(TUMOUR, conc).T1)));
        Plot.label(ctx, i ? 'With the agent' : 'Without the agent', x + side / 2, 9, { ...middle, color: i ? C.green : C.muted });
        Plot.label(ctx, say`recovered: ${now}%`, x + side / 2, top + side + 14, middle);
    });
}

/** Brightness of both drops: black until a pulse turns what has recovered into signal */
function drawGreys(canvas, u) {
    const { ctx, w, h } = Plot.prepare(canvas), r = Math.min(0.21 * w, 0.42 * (h - 36)), y = 12 + h / 2, show = phase(u, ...LIT);
    [0, S.conc].forEach((conc, i) => {
        const x = w * (i ? 0.75 : 0.25), g = Math.round(255 * show * (1 - Math.exp(-S.tr / withAgent(TUMOUR, conc).T1)));
        disc(ctx, x, y, r, `rgb(${g},${g},${g})`);
        ctx.strokeStyle = i ? C.green : C.muted; ctx.lineWidth = 1.5; ctx.stroke();
        Plot.label(ctx, i ? 'With' : 'Without', x, y - r - 14, { align: 'center', color: i ? C.green : C.muted });
        if (!show) Plot.label(ctx, u < PULSE ? 'no pulse yet' : '90° pulse', x, y, { align: 'center', px: 11, weight: 500, color: u < PULSE ? C.muted : C.orange, rim: null });
    });
}

// ===================== Agent in blood and tissue (steps 2 and 3) =====================

const HCT = 0.42, ARRIVES = 0.15, PASSAGE = 0.075;          // haematocrit; min from the arm to the brain; mean time in the capillaries
const DT = 0.0025, MOMENTS = 4001;                          // grid of 10 minutes
/** mM in arterial blood after 0.1 mmol/kg: Parker's average curve; its tail falls too fast after 5 min and is replaced by a slower one */
function artery(min) {
    const t = min - ARRIVES, peak = (area, at, width) => area / (width * Math.sqrt(2 * Math.PI)) * Math.exp(-((t - at) ** 2) / (2 * width ** 2));
    return t <= 0 ? 0 : peak(0.809, 0.17046, 0.0563) + peak(0.330, 0.365, 0.132) + (0.8 * Math.exp(-0.3 * t) + 0.3 * Math.exp(-0.011 * t)) / (1 + Math.exp(-38.078 * (t - 0.483)));
}
/** dc/dt = inflow · artery − outflow · c, for c(0) = 0 */
function filled(inflow, outflow) {
    const out = new Float64Array(MOMENTS), keep = Math.exp(-outflow * DT);
    for (let i = 1; i < MOMENTS; i++) out[i] = out[i - 1] * keep + inflow * artery((i - 0.5) * DT) * DT * Math.sqrt(keep);
    return out;
}
const at = (table, min) => { const p = clamp(min / DT, 0, MOMENTS - 1), i = Math.min(MOMENTS - 2, Math.floor(p)); return lerp(table[i], table[i + 1], p - i); };
/** Tofts: mM of the whole tissue; ve = share of the space between the cells */
const leaked = (ktrans, ve) => filled(ktrans / (1 - HCT), ktrans / ve);

const VE = 0.4;
const WALLS = [{ label: 'Tight', leak: 0 }, { label: 'Slightly leaky', leak: 0.02 }, { label: 'Leaky', leak: 0.06 }];
const VEINS = filled(1 / PASSAGE, 1 / PASSAGE);             // capillary and venous blood
const IN_LESION = new Map(WALLS.map(({ leak }) => [leak, leaked(leak, VE)])), IN_PLEXUS = leaked(0.3, 0.35);

/** T1-weighted signals. A voxel = vessels + tissue: water does not change sides within TR */
function signals(min, leak) {
    const blood = at(VEINS, min), voxel = (tissue, vessels, conc = 0) => (1 - vessels) * signal(tissue, conc) + vessels * signal(BLOOD, blood);
    return {
        csf: signal(Tissue.csf, 0), fat: signal(Tissue.fat, 0), wm: voxel(Tissue.wm, 0.02), gm: voxel(Tissue.gm, 0.04), oedema: voxel(Tissue.oedema, 0.02),
        lesion: voxel(TUMOUR, 0.06, at(IN_LESION.get(leak), min)), plexus: voxel(Tissue.plexus, 0.1, at(IN_PLEXUS, min)), sinus: signal(BLOOD, blood), bleed: signal(Tissue.bleed, 0)
    };
}

// ===================== Head slices =====================

/** The choroid plexus in both atria; venous blood in the superior sagittal sinus (back and front), the straight sinus and the deep veins. Vessels are void on the map */
const NORMAL = {
    plexus: [{ x: 319, y: 323, rx: 10, ry: 13, on: ['csf', 'gm', 'void'] }, { x: 199, y: 329, rx: 8, ry: 11, on: ['csf', 'gm', 'void'] }],
    sinus: [{ x: 265, y: 465, rx: 10, ry: 5 }, { x: 262, y: 460, rx: 8, ry: 8, on: ['void'] }, { x: 265, y: 60, rx: 6, ry: 6, on: ['void'] },
        { x: 263, y: 363, rx: 9, ry: 13, on: ['void'] }, { x: 259, y: 311, rx: 22, ry: 19, on: ['void'] }]
};
/** Step 2: a tumour in the frontal lobe; its oedema stays in the white matter */
const tumourSlice = new HeadSlice({ oedema: [{ x: 204, y: 126, rx: 40, wobble: 0.08, on: ['wm'] }], lesion: [{ x: 203, y: 126, rx: 17, wobble: 0.06 }], ...NORMAL });
/** Step 3, another patient: tumour A at the back, bleed B in the putamen */
const twoSpotSlice = new HeadSlice({
    oedema: [{ x: 350, y: 342, rx: 38, wobble: 0.08, on: ['wm'] }], lesion: [{ x: 350, y: 343, rx: 15, wobble: 0.06 }],
    bleed: [{ x: 205, y: 226, rx: 11, ry: 20, angle: 0.1, wobble: 0.05 }], ...NORMAL
});
const T1W_WINDOW = { min: 0.05, max: 0.65 };
const NORMAL_NAMES = [
    { text: 'Choroid plexus', short: 'Plexus', at: [66, 488], to: [199, 330] },
    { text: 'Venous sinus', short: 'Sinus', at: [446, 488], to: [273, 465], align: 'right', color: SINUS }
];
const SPOTS = [{ x: 350, y: 343, dx: 0.6, dy: 1, gap: 19, text: 'A' }, { x: 205, y: 226, dx: -1, dy: -0.25, gap: 15, text: 'B', color: C.yellow }];

/** Value of a 256 × 256 picture at the map pixel (x, y), between two pixels of a row */
function sample(values, x, y) {
    const n = Slice.N, px = x / 2 - 0.5, i = Math.floor(px), row = Math.floor(y / 2) * n;
    return i < 0 || i > n - 2 ? 0 : lerp(values[row + i], values[row + i + 1], px - i);
}

// ===================== Step 2: two capillaries =====================

const minutes = u => u < 0.45 ? u / 0.45 : 1 + 9 * (u - 0.45) / 0.55;               // the first minute is played slowly
const clock = min => { const s = Math.floor(min * 60 + 0.01); return say`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min`; };
const CORNER = 0.35;                // radius of the corners of a cell as a share of its shorter side
/** Width and height of a cell as a share of its field, so that `space` of the field stays free: 40% in the lesion, 20% in normal brain as in 2.4 */
const cellSize = (space, field, row) => Math.sqrt((1 - space) / (1 - (4 - Math.PI) * CORNER ** 2 * Math.min(field, row) / Math.max(field, row)));
const CELL = cellSize(VE, 1, 1);    // the largest cells of the lesion: those in square fields
const AREA_PER_DOT = 440;           // px² of blood or free space for one dot at 1 mM
const agentDots = (() => { const r = random(11); return Array.from({ length: 320 }, () => ({ x: r(), y: r(), speed: 0.7 + 0.5 * r(), wave: 7 * r() })); })();

/**
 * Tissue in fields of one cell: q = 0 … 3 along the wall, p = 0 … 2 away from it. The first row of cells is shifted
 * by half a field, so that the gaps of the wall (q = 0.5, 1.5, 2.5) open into the space between two cells.
 * A free place for dot k and the way to it between the cells.
 */
function route(k, marginQ, marginP) {
    const r = random(100 + 7919 * k), off = v => Math.abs(v - Math.round(v));
    let q, p;
    do { q = 0.07 + 2.86 * r(); p = 0.05 + 1.87 * r(); } while (off(p < 1 ? q : q - 0.5) < CELL / 2 + marginQ && off(p - 0.5) < CELL / 2 + marginP);
    const gap = Math.floor(q) + 0.5, channel = clamp(Math.round(q), 0.07, 2.93);
    return p > 1.15 ? [[gap, 0], [gap, 1], [channel, 1], [channel, p], [q, p]] : [[gap, 0], [gap, p], [q, p]];
}
/** Point after the share t of a way */
function along(way, t) {
    const parts = way.slice(1).map((b, i) => Math.hypot(b[0] - way[i][0], b[1] - way[i][1]));
    let left = t * parts.reduce((a, b) => a + b, 0), i = 0;
    while (i < parts.length - 1 && left > parts[i]) left -= parts[i++];
    const f = clamp(left / (parts[i] || 1));
    return [0, 1].map(d => lerp(way[i][d], way[i + 1][d], f));
}

/** Two capillaries cut lengthwise: blood on top, the wall, tissue below */
function drawCapillaries(canvas, u, min) {
    const { ctx, w, h } = Plot.prepare(canvas), gap = 12, cw = (w - gap) / 2, top = 20, lumen = (h - top) * 0.34, wall = 9;
    const wallY = top + lumen, tissue = wallY + wall, field = cw / 3, row = (h - 2 - tissue) / 2, plasma = at(VEINS, min) / (1 - HCT), between = at(IN_LESION.get(S.leak), min) / VE;
    [0, 1].forEach(i => {
        const x = i * (cw + gap), hole = i && S.leak ? 5 + 70 * S.leak : 0, dot = (px, py) => disc(ctx, px, py, 2.3, C.green);
        ctx.save(); ctx.beginPath(); ctx.roundRect(x, top, cw, h - 2 - top, 8); ctx.clip();
        ctx.fillStyle = '#3a1622'; ctx.fillRect(x, top, cw, lumen + wall);
        ctx.fillStyle = '#131f38'; ctx.fillRect(x, tissue, cw, 2 * row);
        for (let k = 0; k < 4; k++) {                                                       // endothelial cells; a tight wall has thin joints
            ctx.fillStyle = '#c98b9b'; ctx.beginPath();
            ctx.roundRect(x + (k - 0.5) * field + hole / 2 + 0.8, wallY, field - hole - 1.6, wall, hole ? 4 : 1); ctx.fill();
        }
        [0, 1, 2, 3, 0.5, 1.5, 2.5].forEach((q, k) => {
            const cx = x + q * field, cy = tissue + (k < 4 ? 0.5 : 1.5) * row, size = cellSize(i ? VE : 0.2, field, row), a = size * field, b = size * row;
            ctx.fillStyle = i ? '#5b2a49' : '#33415c'; ctx.beginPath(); ctx.roundRect(cx - a / 2, cy - b / 2, a, b, CORNER * Math.min(a, b)); ctx.fill();
            ctx.fillStyle = i ? '#7d3c65' : '#465777'; ctx.beginPath(); ctx.ellipse(cx, cy, a * (i ? 0.24 : 0.18), b * (i ? 0.24 : 0.18), 0, 0, 2 * Math.PI); ctx.fill();
        });
        agentDots.slice(0, Math.round(plasma * lumen * cw / AREA_PER_DOT)).forEach(d => dot(x + (d.x + 7 * u * d.speed) % 1 * cw, top + 4 + d.y * (lumen - 8)));
        const inside = i ? between * VE * 2 * row * cw / AREA_PER_DOT : 0;                 // as many dots per area and mM as in the blood
        for (let k = 0; k < inside; k++) {
            const [q, p] = along(route(k, 4 / field, 4 / row), clamp((inside - k) / 2)), { wave } = agentDots[k];
            dot(x + q * field + 1.5 * Math.sin(40 * u + wave), tissue + p * row + 1.5 * Math.sin(33 * u + 2 * wave));
        }
        ctx.restore();
        const name = !i ? 'Normal brain: tight wall' : !S.leak ? 'Lesion: tight wall' : S.leak < 0.05 ? 'Lesion: slightly leaky wall' : 'Lesion: leaky wall';
        Plot.label(ctx, name, x + cw / 2, 9, { align: 'center', color: i ? LESION : WM, px: cw < 180 ? 11 : 12 });
    });
    const small = { px: 11, weight: 500 };
    Plot.label(ctx, 'blood', 7, top + 10, small);
    Plot.label(ctx, 'vessel wall', 7, wallY - 8, small);
    Plot.label(ctx, 'cell', field, tissue + 0.5 * row, { ...small, align: 'center' });
}

// ===================== Step 4: the bladder =====================

const DOSE_U = 0.96, FULL = 40, START = 0.01;               // the run stops for a moment at the end; mM at the lowest point
const collected = u => START * Math.pow(FULL / START, Math.min(1, u / DOSE_U));
/** An assumed smooth layer: concentration at the depth d (0 = highest, 1 = lowest point) as a share of that at the lowest point */
const layer = d => (1 + Math.exp(-(1 - 0.72) / 0.07)) / (1 + Math.exp(-(d - 0.72) / 0.07));
const depthOf = share => 0.72 - 0.07 * Math.log((1 + Math.exp(-(1 - 0.72) / 0.07)) / share - 1);
/**
 * Agent in the full bladder, in units of its radii; every concentration shows its share of these dots, in this order.
 * Of eight random places the one farthest from the dots before it is taken, so that the dots are spread evenly.
 */
const bladderDots = (() => {
    const r = random(3), dots = [], share = y => layer((y + 1) / 2);
    const place = () => { for (;;) { const x = 2 * r() - 1, y = 2 * r() - 1; if (Math.hypot(x, y) < 0.97 && r() < share(y)) return [x, y]; } };
    while (dots.length < 420) {
        let best, far = -1;
        for (let i = 0; i < 8; i++) {
            const p = place(), near = share(p[1]) * Math.min(4, ...dots.map(d => (1.5 * (d[0] - p[0])) ** 2 + (d[1] - p[1]) ** 2));
            if (near > far) { far = near; best = p; }
        }
        dots.push(best);
    }
    return dots;
})();
const urine = c => Tissue.spinEcho(withAgent(URINE, c), { TR: 500, TE: S.te });
/** The concentration with the highest signal */
function brightest() {
    let best = START;
    for (let c = START; c < 5; c *= 1.01) if (urine(c).S > urine(best).S) best = c;
    return best;
}

function drawBladder(canvas, image, conc) {
    const { ctx, w, h } = Plot.prepare(canvas), rx = Math.min(0.33 * w, 0.62 * h), ry = 0.39 * h, cx = 0.45 * w, cy = 0.47 * h, wall = 6;
    const grey = v => { const g = Math.round(255 * clamp(v / 0.85)); return `rgb(${g},${g},${g})`; }, small = { px: 11, weight: 500, color: C.muted };
    const oval = (a, b) => { ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, 2 * Math.PI); };
    ctx.fillStyle = image ? grey(signal(Tissue.muscle, 0, { TR: 500, TE: S.te })) : '#33415c'; oval(rx + wall, ry + wall); ctx.fill();
    ctx.save(); oval(rx, ry); ctx.clip();
    if (image) for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
        ctx.fillStyle = grey(urine(conc * layer(clamp((y + 0.5 - cy + ry) / (2 * ry)))).S); ctx.fillRect(cx - rx, y, 2 * rx, 1.5);
    } else {
        ctx.fillStyle = DROP; ctx.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry);
        const shown = bladderDots.length * conc / FULL;
        bladderDots.forEach(([x, y], k) => { if (k + 0.5 < shown) disc(ctx, cx + x * rx, cy + y * ry, 2.3, C.green); });
    }
    ctx.restore();
    // Beside the bladder: how much agent, and where the signal is highest
    const mark = (c, text, color) => {
        const y = cy - ry + 2 * ry * depthOf(c / conc), x = cx + (rx + wall) * Math.sqrt(Math.max(0, 1 - ((y - cy) / (ry + wall)) ** 2)) + 4;
        ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y); ctx.stroke();
        Plot.label(ctx, text, x + 12, y, { ...small, color });
    };
    const peak = brightest();
    if (!image) [0.1, 1, 10].filter(c => c < 0.8 * conc).forEach(c => mark(c, `${c} mM`, C.muted));
    else if (conc > 1.5 * peak) mark(peak, 'brightest', C.ink);
    disc(ctx, cx, cy + ry - 6, 5, C.yellow);
    Plot.label(ctx, image ? 'lowest point' : say`lowest point: ${mM(conc)}`, cx, h - 8, { align: 'center', color: C.yellow });
    Plot.label(ctx, 'front', 4, 10, small);
    Plot.label(ctx, 'back', 4, h - 8, small);
}

// ===================== Steps =====================

const steps = [
    {
        id: 'agent', nav: 'Shorter T1', question: 'Do we see the gadolinium itself?',
        lead: 'A gadolinium ion is a very strong small magnet, because it has seven unpaired electrons. Here are two drops of the same tissue, one without and one with the agent. Wait one TR and compare them.',
        predict: {
            q: 'What is bright in an enhancing lesion?',
            options: ['The gadolinium ions', 'Water, which has recovered faster', 'Cells that have taken up the agent'],
            answer: 1,
            feedback: 'The signal always comes from water. The molecules take turns at the ion, so one ion is enough for about 200,000 of them: at 0.3 mM, T1 falls from 1400 to 484 ms.'
        },
        run: 'Wait one TR, then pulse', duration: 9000,
        controls: [
            { type: 'range', key: 'conc', label: 'Agent in the tissue', min: 0, max: 1, step: 0.1, fmt: v => `${v.toFixed(1)} mM` },
            { type: 'readout', html: ({ conc }) => say`T1 of the tissue: 1400 ms → <b>${Math.round(withAgent(TUMOUR, conc).T1)} ms</b>` }
        ],
        advanced: [{ type: 'range', key: 'tr', label: 'Repetition time TR', min: 200, max: 3000, step: 100, fmt: v => `${v} ms` }],
        explain: `
            <p><b>The formula.</b> The agent adds its rate to the rate of the tissue: 1/T1 = 1/T1₀ + r₁·C. C is the concentration in mM (millimoles per litre). r₁ is the relaxivity of the agent, about 4.5 per mM and second for the usual agents at 1.5 T.</p>
            <p><b>T2 becomes shorter too,</b> 1/T2 = 1/T2₀ + r₂·C, with an r₂ only a little larger than r₁. At 0.3 mM the T1 rate becomes three times larger (0.7 → 2.1 per second), but the T2 rate only 18% larger (9.1 → 10.7), because T2 was short to begin with. That is why the agent shows on T1-weighted images.</p>
            <p><b>What is in the syringe.</b> Free gadolinium ions are toxic. Each ion is therefore enclosed in a carrier molecule, the chelate. Macrocyclic chelates hold it more firmly than linear ones.</p>
            <p><b>Safety.</b> In severe kidney failure some linear agents have caused nephrogenic systemic fibrosis. With the agents that the American College of Radiology lists as group II, among them the usual macrocyclic ones, this risk is very low. Allergic reactions are rare, but can be severe. Ask about earlier reactions and about the kidneys, and follow the local guideline. Traces of gadolinium stay in the body even when the kidneys are healthy, more after linear than after macrocyclic agents.</p>
            <p><b>The picture is not to scale.</b> Beside each ion there would be about 200,000 water molecules, each of them there for about a microsecond or less. Each circle stands for a share of the water, and the share of white circles is the recovered part of M. The tissue is a tumour with T1 1400 ms before the agent. T2 is left out here.</p>`,
        views: [{ id: 'drops', title: 'Tissue water after a 90° pulse', sub: 'white = recovered', cls: 'wide' }, { id: 'greys', title: 'What the next pulse shows', sub: 'image brightness' }],
        plots: [{ id: 'mz', title: 'Recovery along B₀' }],
        draw(u, lesson) {
            const t = Math.min(1, u / PULSE) * S.tr, end = Math.max(1200, 1.15 * S.tr), T1s = [TUMOUR.T1, withAgent(TUMOUR, S.conc).T1];
            const mz = (T1, ms) => 1 - Math.exp(-ms / T1), rows = [['Without the agent', C.muted], ['With the agent', C.green]];
            drawDrops(lesson.canvas.drops, u);
            drawGreys(lesson.canvas.greys, u);
            Plot.draw(lesson.canvas.mz, {
                x: { min: 0, max: end, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' }, y: { min: 0, max: 1.05, label: 'Recovered', ticks: [0, 0.5, 1] },
                series: [
                    ...rows.map(([name, color], i) => ({ name, color, width: i ? 2.5 : 4, end: true, ...curve(ms => mz(T1s[i], ms), 0, t || 1e-6) })),
                    ...rows.map(([, color], i) => ({ name: 'without a next pulse', legend: !i, color, width: 1.5, dash: [4, 4], ...(u < PULSE ? { xs: [], ys: [] } : curve(ms => mz(T1s[i], ms), t, end)) }))
                ],
                vlines: [{ x: S.tr, label: 'TR: next 90° pulse', color: C.orange, dash: [6, 4] }]
            });
            const time = `${Math.round(t)} ms`, [without, withIt] = T1s.map(T1 => mz(T1, S.tr));
            if (u === 0) return ['<strong>Right after a 90° pulse</strong> no water has recovered along B₀ yet. Both drops hold the same water.', time];
            if (!S.conc) return ['<strong>No agent.</strong> Both drops recover alike.', time];
            if (u < PULSE) return ['<strong>Recovery.</strong> A molecule that touches an ion recovers and moves on, and the next one takes its place. The other molecules recover as slowly as before.', time];
            if (withIt / without < 1.25) return ['<strong>TR is long.</strong> In both drops most of the water has recovered, so their brightness is similar. The agent shows only when TR is short.', time];
            return [say`<strong>The next 90° pulse</strong> turns what has recovered into signal: ${(withIt / without).toFixed(1)} times as much with the agent. The bright thing is the water, not the gadolinium.`, time];
        }
    },
    {
        id: 'barrier', nav: 'Leaky barrier', portrait: true, question: 'Why does the lesion light up and the brain not?',
        lead: 'The agent reaches every capillary of the brain. But there the cells of the vessel wall are sealed together: the blood-brain barrier. This new patient has a tumour with oedema around it, and its vessels leak.',
        predict: {
            q: 'A tumour whose vessels still have a tight barrier: how does it look after the agent?',
            options: ['Bright, because tumour cells take up the agent', 'About as dark as before', 'Brighter than the vessels'],
            answer: 1,
            feedback: 'The agent marks a leaky barrier, not tumour cells. Many low-grade gliomas do not enhance. Choose the tight wall and watch the lesion.'
        },
        run: 'Inject the agent', duration: 16000,
        controls: [{ type: 'presets', id: 'leak', label: 'Wall of the lesion vessels', items: WALLS.map(({ label, leak }) => ({ label, set: { leak } })) }],
        explain: `
            <p><b>Tight and leaky.</b> In the brain the cells of the capillary wall are joined by tight junctions, and the agent cannot pass. In many tumours, in abscesses, in active MS plaques and in infarcts that are about one to several weeks old it leaks into the space between the cells, and later back again. The usual agents do not enter cells.</p>
            <p><b>Bright without disease.</b> Choroid plexus, pituitary gland and stalk, pineal gland and dura have no blood-brain barrier and enhance in everybody. Veins are bright because they contain the agent: here the star in the middle (deep veins), the triangle behind it (straight sinus) and the superior sagittal sinus at the front and at the back.</p>
            <p><b>When to scan.</b> The agent needs minutes to collect in a lesion. Images 10 minutes or more after the injection can show additional small metastases.</p>
            <p><b>In most other organs</b> the capillaries let the agent through, so normal tissue enhances too. There the time tells: arterial, venous and delayed phase. Scarred heart muscle has more space between its cells and keeps the agent longer (late enhancement; 2.2, step 4).</p>
            <p><b>About the model.</b> Standard dose (0.1 mmol/kg), average blood curve of Parker et al. 2006 with a slower fall after 5 minutes. Two-compartment (Tofts) exchange: K<sup>trans</sup> is 0.06 per minute for the leaky wall and 0.02 for the slightly leaky one, with 40% space between the cells of the lesion (about 20% in normal brain; 2.4, step 1). Spin echo, TR 500, TE 10 ms at 1.5 T. The slice is that of a real head: a 7 T MRI, split into the four tissues. The scalp counts as fat. Lesions, choroid plexus and venous blood are added by hand. The image is computed for one instant; a real scan takes minutes. Fast flowing blood can also be dark (2.5, step 2); this is left out.</p>`,
        views: [{ id: 'wall', title: 'Two capillaries', sub: 'green = agent', cls: 'wide' }, { id: 'img', title: 'T1-weighted image', sub: 'same moment', cls: 'narrow' }],
        plots: [{ id: 'sig', title: 'Signal on the T1-weighted image' }],
        setup: loadHead,
        draw(u, lesson) {
            const min = minutes(u), others = WALLS.map(({ leak }) => leak).filter(leak => leak !== S.leak), upto = Math.max(min, 1e-3);
            drawCapillaries(lesson.canvas.wall, u, min);
            tumourSlice.draw(lesson.canvas.img, signals(min, S.leak), { ...T1W_WINDOW, names: [{ text: 'Lesion', at: [66, 26], to: [190, 113], color: LESION }, ...NORMAL_NAMES] });
            const line = (name, color, width, key, leak, to = upto) => ({ name, color, width, ...curve(m => signals(m, leak)[key], 0, to, 400) });
            Plot.draw(lesson.canvas.sig, {
                x: { min: 0, max: 10.1, ticks: [0, 2, 4, 6, 8, 10], label: 'Time after the injection (min)', short: 'Time (min)' }, y: { min: 0.2, max: 0.8, label: 'Signal', ticks: [0.2, 0.4, 0.6, 0.8] }, rightPad: 90,
                bands: [{ x0: 4, x1: 7, color: C.muted, label: 'usual time of the scan' }],
                series: [
                    line('Venous sinus', SINUS, 2, 'sinus', S.leak), line('White matter', WM, 2, 'wm', S.leak), { ...line('Lesion', LESION, 3, 'lesion', S.leak), end: true },
                    ...others.map((leak, i) => ({ ...line('Lesion with the other walls', LESION, 1.5, 'lesion', leak, u < 1 ? 1e-3 : 10), dash: [4, 4], legend: !i }))
                ],
                endLabels: u < 1 ? [] : WALLS.map(({ label, leak }) => ({ text: label, y: signals(10, leak).lesion, color: LESION }))
            });
            const time = clock(min);
            if (u === 0) return ['<strong>Before the injection</strong> the lesion is darker than white matter, because its T1 is long.', time];
            if (min < 0.18) return ['<strong>On the way.</strong> The agent travels from the arm vein through heart and lungs to the brain.', time];
            if (min < 0.7) return ['<strong>First pass.</strong> The vessels are full of agent, also in normal brain. But they are only 2 to 4% of normal brain, so it gets hardly brighter.', time];
            if (!S.leak) return ['<strong>The wall holds.</strong> The agent stays in the vessels and leaves with the blood. The lesion is there, but it stays darker than white matter.', time];
            if (min < 4) return ['<strong>Leak.</strong> In the lesion the agent slips out through the gaps and collects between the cells. The water there recovers faster, and the lesion gets brighter.', time];
            if (min < 7) return S.leak < 0.05
                ? ['<strong>A weak leak.</strong> Little agent has collected. The lesion is now only about as bright as normal white matter.', time]
                : ['<strong>Time to scan.</strong> The lesion stands out. The choroid plexus (no blood-brain barrier) and the veins are bright too, but that is normal.', time];
            return ['<strong>Plateau.</strong> The blood loses agent slowly, and the lesion keeps its agent for many minutes. That is why the scan can wait.', time];
        }
    },
    {
        id: 'compare', nav: 'Before and after', tall: true, question: 'Is everything bright after contrast an enhancement?',
        lead: 'This T1-weighted image of another patient was made 5 minutes after contrast. Two of the bright spots are marked, A and B. Enhancement means that the agent made a place brighter.',
        predict: {
            q: 'Which spot has a leaky barrier?',
            options: ['Both: bright means enhancement', 'Only A, because it has oedema around it', 'It cannot be told from this image alone'],
            answer: 2,
            feedback: 'Subacute blood, fat and protein-rich fluid are bright on T1-weighted images without any agent (2.1, step 4). Oedema is no proof either: a bleed can have it too. You need the image before contrast.'
        },
        run: 'Add the image before contrast', duration: 7000,
        controls: [{ type: 'range', key: 'move', label: 'Head movement between the scans', min: 0, max: 3, step: 0.5, fmt: v => `${v} mm` }],
        explain: `
            <p><b>Blood changes with time.</b> From about day 3 to several weeks after a bleed it is bright on T1 (methaemoglobin), first at the edge. In the first week it is still dark on T2, later it is bright there too. After months mostly iron is left, and it is dark on T2 and T2* (2.1, step 5).</p>
            <p><b>A bleed can enhance too.</b> From about one week to several weeks after the bleed a thin rim around it often enhances. It can look like a tumour or an abscess. The rim is left out here.</p>
            <p><b>The same sequence twice.</b> The two images can only be compared when sequence, slice and receiver settings are the same.</p>
            <p><b>Fat</b> is at least as bright as an enhancing lesion. In the orbit, the skull base, the neck and the spine the image after contrast is therefore made with fat suppression (2.2, step 3).</p>
            <p><b>FLAIR after contrast.</b> FLAIR is a T2-weighted image, but its inversion pulse (2.2, step 2) makes it sensitive to T1 as well. A small amount of agent in the sulci, as in meningitis, can show up on it.</p>
            <p><b>About the model.</b> TR 500, TE 10 ms at 1.5 T. The tumour has T1 1400 and T2 110 ms before contrast, the oedema 1200 and 160 ms, the blood 350 and 150 ms. These are typical values, not measurements of a patient. The head is that of step 2. The whole head is shifted sideways between the scans; a real head also turns.</p>`,
        views: [{ id: 'post', title: 'After contrast' }, { id: 'pre', title: 'Before contrast' }, { id: 'diff', title: 'After minus before' }],
        plots: [{ id: 'change', title: 'Signal of five places', sub: 'ring = before, dot = after' }],
        setup: loadHead,
        draw(u, lesson) {
            const before = signals(0, 0.06), after = signals(5, 0.06), values = twoSpotSlice.values(after), shift = S.move * 512 / Head.SIZE;
            const moved = (x, y) => sample(values, x - shift, y), movedSpots = SPOTS.map(a => ({ ...a, x: a.x + shift })), showPre = u >= 0.15, showDiff = u >= 0.55;
            const hidden = canvas => { const { ctx, w, h } = Plot.prepare(canvas); Plot.label(ctx, 'not shown yet', w / 2, h / 2, { align: 'center', color: C.muted, weight: 500 }); };
            twoSpotSlice.draw(lesson.canvas.post, after, { ...T1W_WINDOW, arrows: movedSpots, each: (_, x, y) => moved(x, y) });
            if (showPre) twoSpotSlice.draw(lesson.canvas.pre, before, { ...T1W_WINDOW, arrows: SPOTS }); else hidden(lesson.canvas.pre);
            if (showDiff) twoSpotSlice.draw(lesson.canvas.diff, before, { max: 0.35, signed: true, arrows: movedSpots, names: NORMAL_NAMES.map(n => ({ ...n, to: [n.to[0] + shift, n.to[1]] })), each: (v, x, y) => moved(x, y) - v }); else hidden(lesson.canvas.diff);

            const wide = lesson.canvas.change.clientWidth > 520;
            const places = [['lesion', showDiff ? 'A: tumour' : 'A', 'A', LESION], ['bleed', showDiff ? 'B: blood, 2 weeks old' : 'B', 'B', C.yellow],
                ['plexus', 'choroid plexus', 'plexus', C.ink], ['sinus', 'venous sinus', 'sinus', SINUS], ['wm', 'white matter', 'WM', WM]];
            Plot.draw(lesson.canvas.change, {
                x: { min: 0.4, max: 5.6, ticks: [1, 2, 3, 4, 5], fmt: v => say(places[v - 1][wide ? 1 : 2]) }, y: { min: 0, max: 0.8, label: 'Signal', ticks: [0, 0.2, 0.4, 0.6, 0.8] }, series: [], hover: false,
                after: (ctx, { X, Y }) => places.forEach(([key, , , color], i) => {
                    const x = X(i + 1), y0 = Y(before[key]), y1 = Y(after[key]), rise = after[key] - before[key], far = y0 - y1 > 16;
                    disc(ctx, x, y1, 4.5, color);
                    if (showPre) { ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y0, 7, 0, 2 * Math.PI); ctx.stroke(); }
                    if (showDiff && far) Plot.arrow(ctx, x, y0 - 7, x, lerp(y0 - 7, y1 + 6, phase(u, 0.55, 0.85)), color, 3);
                    if (u >= 0.85) Plot.label(ctx, `+${rise.toFixed(2)}`, wide ? x + 13 : x, wide ? (y0 + y1) / 2 : y1 - 17, { px: 11, align: wide ? 'left' : 'center' });
                })
            });
            if (!showPre) return '<strong>After contrast.</strong> Two bright spots, A and B. What were they like before?';
            if (!showDiff) return '<strong>Before contrast</strong> A was dark, but B was already bright.';
            if (S.move) return say`<strong>The head moved by ${S.move} mm.</strong> Edges no longer cancel. The thin bright lines look like enhancement, but they are not.`;
            return '<strong>The difference</strong> shows what the agent did: tumour A, the choroid plexus and the veins. B cancels out: this blood is bright without the agent.';
        }
    },
    {
        id: 'dose', nav: 'Too much agent', question: 'Does more agent always mean more signal?', link: { label: 'Continue: 2.4 Diffusion →', href: 'diffusion.html' },
        lead: 'The agent shortens T1 and T2 together. A short T1 makes water brighter, a short T2 makes it darker. The kidneys concentrate the agent, and this heavy urine sinks to the lowest part of the bladder.',
        predict: {
            q: 'The patient lies on the back. The bottom of the bladder gets over 100 times more agent than a lesion. How does it look then on a T1-weighted image?',
            options: ['As bright as it can get', 'Black', 'The same grey as muscle'],
            answer: 1,
            feedback: 'T2 is so short there that the signal is gone before the echo. The brightest layer is higher up, where there is only a little agent.'
        },
        run: 'Let the agent collect', duration: 10000,
        advanced: [{ type: 'range', key: 'te', label: 'Echo time TE', min: 5, max: 40, step: 5, fmt: v => `${v} ms` }],
        explain: `
            <p><b>Two effects, one agent.</b> Signal = (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup>. The first factor can grow only up to 1. The second one can fall to 0. With little agent the first wins, with much agent the second.</p>
            <p><b>Twice the dose</b> does not give twice the signal. When the agent in the tumour of step 2 rises from 0.3 to 0.6 mM, its signal rises only from 0.49 to 0.61.</p>
            <p><b>Where it matters.</b> Layers in the bladder, dark ureters and renal pelvis, and dark arteries or veins when the bolus is very dense. A shorter echo time (More controls) moves the peak to higher concentrations. That is one reason why contrast-enhanced angiography uses a very short TE.</p>
            <p><b>About the model.</b> Urine with T1 4500 and T2 2200 ms, spin echo with TR 500 and, in this step, TE 20 ms (steps 1 to 3: 10 ms). The layering is an assumed smooth profile. 40 mM at the lowest point is a typical value for the first urine after the injection. T2* and motion are left out.</p>`,
        views: [{ id: 'conc', title: 'Agent in the bladder', sub: 'green = agent' }, { id: 'img', title: 'The same bladder, T1-weighted', sub: 'patient lying on the back' }],
        plots: [{ id: 'curve', title: 'Signal at the lowest point' }],
        draw(u, lesson) {
            const conc = collected(u), peak = brightest(), log = Math.log10(conc);
            drawBladder(lesson.canvas.conc, false, conc);
            drawBladder(lesson.canvas.img, true, conc);
            const line = f => curve(x => f(urine(10 ** x)), -2, Math.max(log, -1.999), 300);
            Plot.draw(lesson.canvas.curve, {
                x: { min: -2, max: 1.7, ticks: [-2, -1, 0, 1], fmt: x => String(+(10 ** x).toPrecision(2)), label: 'Agent there (mM), each mark is 10 times more', short: 'Agent (mM)' },
                y: { min: 0, max: 1.05, label: 'Signal', ticks: [0, 0.5, 1] },
                bands: [{ x0: -1, x1: Math.log10(0.5), color: LESION, label: 'as in a lesion' }, { x0: 1, x1: Math.log10(FULL), color: C.green, label: 'first urine' }],
                series: [
                    { name: 'Recovered (T1)', color: C.blue, dash: [6, 4], ...line(s => s.mz) },
                    { name: 'Not faded (T2)', color: C.aqua, dash: [6, 4], ...line(s => s.decay) },
                    { name: 'Signal = both multiplied', color: C.ink, width: 3, ...line(s => s.S) }
                ],
                points: [{ x: log, y: urine(conc).S, color: C.yellow }]
            });
            if (conc < 0.05) return '<strong>Almost no agent.</strong> The T1 of urine is long, so the whole bladder is dark on the T1-weighted image.';
            const top = urine(peak).S, now = urine(conc).S;
            if (now < 0.95 * top && conc < peak) return '<strong>Little agent.</strong> The more agent, the brighter the lowest point: T1 recovery grows, and T2 hardly matters yet.';
            if (now >= 0.95 * top) return say`<strong>As bright as it gets,</strong> at about ${peak.toFixed(1)} mM. Most of the water has recovered, and T2 is not yet too short.`;
            if (now < 0.05) return say`<strong>Black at the bottom.</strong> T2 is so short that the signal is gone before the echo. The brightest layer is higher up, where there is only about ${peak.toFixed(1)} mM.`;
            return '<strong>Too much.</strong> Recovery cannot improve any more, but T2 keeps getting shorter. The lowest point loses signal, and the bright layer moves up.';
        }
    }
];

const lesson = new Lesson({ steps, state: S, fresh: true });
