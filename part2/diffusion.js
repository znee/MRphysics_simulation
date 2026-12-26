/**
 * Part 2.4: Diffusion
 *
 * Step 1 and the extra step: a real random walk of water among cells, calculated here (free water 3.0 µm²/ms at 37 °C).
 * Step 2: a pair of gradient pulses, every arrow turned by the place of its proton. Steps 3 to 5: S = S₀ · e^(−b · ADC),
 * S₀ = spin echo TR 5000 / TE 80 ms, tissue values from contrast.js (1.5 T). Every picture is a function of u and S.
 * Units: µm and ms. A diffusion coefficient in µm²/ms has the same number in 10⁻³ mm²/s.
 *
 * Colours: free water and CSF, grey and white matter as in contrast.js; magenta = disease; violet = gradients; aqua = T2;
 * blue to orange = slower to faster precession (step 2); yellow = the path of a molecule; white = the sum, the signal, DWI.
 */

const { C, curve } = Plot;
const { spinEcho, csf: CSF, gm: GM, wm: WM } = Tissue;

const S = {
    space: 0.05, paths: 1,                          // step 1: share of space between the cells
    moved: 8,                                       // step 2: typical distance along the gradient, µm
    b: 0, noise: 2, fixed: false,                   // step 3: s/mm², % of white matter at b = 0, same brightness scale at every b
    lesion: 'acute', bLesion: 1000, TE: 80,         // step 4
    dir: 'lr'                                       // extra step: direction of the gradient
};

const percent = v => `${Math.round(v * 100)}%`;
const random = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const gauss = r => Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r());

// ===================== Cells and the random walk =====================

const FREE = CSF.adc;                               // diffusion coefficient of free water
const TIME = 40, STEPS = 800, FRAMES = 200;         // ms; steps of 0.05 ms, every fourth position is kept
const LEAK = 0.03;                                  // chance that a step through a membrane succeeds
const NORMAL = 0.2;                                 // share of space between the cells in normal tissue
const MOLECULES = 1000, SHOWN = 400;

/** Cells about 10 µm wide: a Voronoi pattern of 4 × 4 shifted points on a tile that repeats. A cell ends half a gap before the border to its neighbour. */
const Cells = (() => {
    const N = 4, SIZE = 10, W = N * SIZE, H = W * Math.sqrt(3) / 2, GRID = 0.25, r = random(11);
    const wrap = (d, L) => d - L * Math.round(d / L);
    for (let i = 0; i < 10; i++) r();
    const points = Array.from({ length: N * N }, (_, i) => {
        const row = Math.floor(i / N);
        return [(i % N + 0.25 + (row % 2) * 0.5) * SIZE + (r() - 0.5) * 2.6, (row + 0.5) * H / N + (r() - 0.5) * 2.6];
    });
    /** Borders of every cell to its neighbours: [nx, ny, distance from the centre] */
    const borders = points.map(([x, y]) => {
        const all = [];
        points.forEach(q => {
            for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
                const dx = wrap(q[0] - x, W) + a * W, dy = wrap(q[1] - y, H) + b * H, d = Math.hypot(dx, dy);
                if (d > 0 && d < 2.2 * SIZE) all.push([dx / d, dy / d, d / 2]);
            }
        });
        return all.sort((u, v) => u[2] - v[2]).slice(0, 10);
    });
    /** Distance from (x, y), measured from the centre of cell k, to its nearest border; negative outside */
    function depth(k, x, y) {
        let d = Infinity;
        for (const [nx, ny, at] of borders[k]) d = Math.min(d, at - x * nx - y * ny);
        return d;
    }
    // Nearest cell and depth on a fine grid: a quick answer away from the membranes
    const nx = Math.round(W / GRID), ny = Math.round(H / GRID), nearest = new Uint8Array(nx * ny), depths = new Float32Array(nx * ny);
    for (let i = 0; i < nx * ny; i++) {
        const x = (i % nx + 0.5) * W / nx, y = (Math.floor(i / nx) + 0.5) * H / ny;
        const far = points.map(p => Math.hypot(wrap(p[0] - x, W), wrap(p[1] - y, H))), k = far.indexOf(Math.min(...far));
        nearest[i] = k; depths[i] = depth(k, wrap(x - points[k][0], W), wrap(y - points[k][1], H));
    }
    const sorted = Float32Array.from(depths).sort();

    /** Half the gap that leaves the share f between the cells */
    const halfGap = f => sorted[Math.floor(f * sorted.length)];
    /** Below 20% the cells swell in the same room, above 20% cells of normal size are pushed apart */
    const stretch = f => f > NORMAL ? Math.sqrt((1 - NORMAL) / (1 - f)) : 1;
    /** Where is (x, y)? 0 = between the cells, otherwise the number of the cell (its copies on other tiles have other numbers) */
    function region(x, y, h) {
        const tx = Math.floor(x / W), ty = Math.floor(y / H), u = x - tx * W, v = y - ty * H;
        const i = Math.min(ny - 1, Math.floor(v / H * ny)) * nx + Math.min(nx - 1, Math.floor(u / W * nx)), k = nearest[i];
        if (depths[i] < h - 0.4) return 0;
        const dx = u - points[k][0], dy = v - points[k][1], wx = wrap(dx, W), wy = wrap(dy, H);
        if (depths[i] < h + 0.4 && depth(k, wx, wy) < h) return 0;
        return 1 + k + 16 * (tx + Math.round((dx - wx) / W) + 32) + 1024 * (ty + Math.round((dy - wy) / H) + 32);
    }
    /** Corner points of every cell, measured from its centre: a large square cut at every membrane */
    const outlines = f => borders.map(sides => sides.reduce((shape, [x, y, at]) => {
        const inside = p => at - halfGap(f) - p[0] * x - p[1] * y;
        return shape.flatMap((p, i) => {
            const q = shape[(i + 1) % shape.length], a = inside(p), b = inside(q), cut = a / (a - b);
            return [...(a >= 0 ? [p] : []), ...((a >= 0) !== (b >= 0) ? [[lerp(p[0], q[0], cut), lerp(p[1], q[1], cut)]] : [])];
        });
    }, [[-20, -20], [20, -20], [20, 20], [-20, 20]]));

    return { W, H, points, halfGap, stretch, region, outlines };
})();

/** All pictures start with the same drop of water: 1000 molecules within 5 µm */
const START = (() => {
    const r = random(5), at = new Float32Array(2 * MOLECULES);
    for (let i = 0; i < MOLECULES; i++) {
        const a = 2 * Math.PI * r(), d = 5 * Math.sqrt(r());
        at[2 * i] = d * Math.cos(a); at[2 * i + 1] = d * Math.sin(a);
    }
    return at;
})();

/**
 * Let the molecules walk. space = share between the cells, null = free water; sx, sy stretch the cells (nerve fibres).
 * at[frame] = positions x, y of all molecules; msd[frame] = mean square distance from the start along x and y
 */
function randomWalk({ space = null, sx = 1, sy = 1, leak = LEAK, seed = 285 }) {
    const r = random(seed), h = space === null ? 0 : Cells.halfGap(space), s = space === null ? 1 : Cells.stretch(space);
    const region = (x, y) => space === null ? 0 : Cells.region(x / (s * sx), y / (s * sy), h), length = Math.sqrt(2 * FREE * TIME / STEPS), every = STEPS / FRAMES;
    const at = [START, ...Array.from({ length: FRAMES }, () => new Float32Array(2 * MOLECULES))], msd = at.map(() => [0, 0]);
    for (let i = 0; i < MOLECULES; i++) {
        let x = START[2 * i], y = START[2 * i + 1], here = region(x, y);
        for (let k = 1; k <= STEPS; k++) {
            const d = length * Math.sqrt(-2 * Math.log(r())), a = 2 * Math.PI * r(), X = x + d * Math.cos(a), Y = y + d * Math.sin(a), there = region(X, Y);
            if (there === here || r() < (there && here ? leak * leak : leak)) { x = X; y = Y; here = there; }       // from cell to cell: two membranes
            if (k % every === 0) {
                const f = k / every;
                at[f][2 * i] = x; at[f][2 * i + 1] = y;
                msd[f][0] += (x - START[2 * i]) ** 2 / MOLECULES; msd[f][1] += (y - START[2 * i + 1]) ** 2 / MOLECULES;
            }
        }
    }
    const typical = msd.map(([x, y]) => Math.sqrt(x + y));
    /** Drawn molecules, the most typical distance after 40 ms first: fair examples for a path */
    const off = j => Math.abs(Math.hypot(at[FRAMES][2 * j] - START[2 * j], at[FRAMES][2 * j + 1] - START[2 * j + 1]) - typical[FRAMES]);
    const examples = Array.from({ length: SHOWN }, (_, j) => j).sort((i, j) => off(i) - off(j));
    return { at, msd, typical, examples };
}

const FIBRES = { space: NORMAL, sx: 4, sy: 0.5, leak: 0.015, seed: 22 };
const walks = new Map();
/** The walk in free water ('free'), among fibres ('fibres') or in tissue (share of space), calculated once: about 0.1 s */
function walk(kind) {
    if (!walks.has(kind)) walks.set(kind, randomWalk(kind === 'free' ? {} : kind === 'fibres' ? FIBRES : { space: kind }));
    return walks.get(kind);
}
/** Calculate the next missing walk while nothing moves: first the three that are shown, then those of the other slider values */
let waiting = 0;
function walkAhead(kinds, lesson) {
    const next = kinds.find(k => !walks.has(k));
    if (waiting || next === undefined) return;
    waiting = setTimeout(() => {
        waiting = 0;
        if (lesson.step.id !== 'walk' || lesson.runState === 'running') return;
        walk(next);
        lesson.redraw();                            // asks for the one after it
    }, 30);
}

/** Cells around the centre of a w × h canvas, k pixels per µm: blue = water between the cells */
function drawCells(ctx, w, h, k, { space, sx = 1, sy = 1 }) {
    const s = Cells.stretch(space) * k, X = v => w / 2 + v * s * sx, Y = v => h / 2 + v * s * sy, shapes = Cells.outlines(space);
    const na = Math.ceil(w / 2 / (Cells.W * s * sx)) + 1, nb = Math.ceil(h / 2 / (Cells.H * s * sy)) + 1;
    ctx.fillStyle = '#0d4a66'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#182338'; ctx.strokeStyle = '#7f93b5'; ctx.lineWidth = 0.8; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let a = -na; a < na; a++) for (let b = -nb; b < nb; b++) Cells.points.forEach(([x, y], i) => {
        shapes[i].forEach((p, j) => ctx[j ? 'lineTo' : 'moveTo'](X(x + p[0] + a * Cells.W), Y(y + p[1] + b * Cells.H)));
        ctx.closePath();
    });
    ctx.fill(); ctx.stroke();
}

/** One panel: cells, molecules, the paths of a few, and a dashed outline at the typical distance. now = null: the walk is not ready, show the start */
function drawWalk(canvas, now, u, { cells, color, k, name, paths = 1, oval = false }) {
    const { ctx, w, h } = Plot.prepare(canvas), frame = Math.round(u * FRAMES), at = now ? now.at[frame] : START, X = v => w / 2 + v * k, Y = v => h / 2 + v * k;
    if (w < 40 || h < 40) return { ctx, w, h };
    if (cells) {
        const back = canvas._cells || (canvas._cells = document.createElement('canvas')), key = [w, h, k, cells.space].join();
        if (canvas._key !== key) {
            canvas._key = key; back.width = 2 * w; back.height = 2 * h;
            const b = back.getContext('2d');
            b.scale(2, 2); drawCells(b, w, h, k, cells);
        }
        ctx.drawImage(back, 0, 0, w, h);
    }
    ctx.fillStyle = color; ctx.globalAlpha = 0.75;
    for (let j = 0; j < SHOWN; j++) { ctx.beginPath(); ctx.arc(X(at[2 * j]), Y(at[2 * j + 1]), 1.6, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (now) {
        ctx.lineJoin = 'round';
        now.examples.slice(0, paths).forEach(j => {
            const path = new Path2D();
            for (let t = 0; t <= frame; t++) path.lineTo(X(now.at[t][2 * j]), Y(now.at[t][2 * j + 1]));
            ctx.strokeStyle = C.surface; ctx.lineWidth = 3.5; ctx.stroke(path);
            ctx.strokeStyle = ctx.fillStyle = C.yellow; ctx.lineWidth = 1.5; ctx.stroke(path);
            ctx.beginPath(); ctx.arc(X(at[2 * j]), Y(at[2 * j + 1]), 3.5, 0, 7); ctx.fill();
        });
        const [x2, y2] = now.msd[frame], r = now.typical[frame], rx = oval ? Math.sqrt(2 * x2) : r, ry = oval ? Math.sqrt(2 * y2) : r;
        if (r > 0.5) [[C.surface, 5], ['#ffffff', 2.2]].forEach(([line, width]) => {
            ctx.setLineDash([6, 4]); ctx.strokeStyle = line; ctx.lineWidth = width;
            ctx.beginPath(); ctx.ellipse(w / 2, h / 2, rx * k, ry * k, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        });
    }
    ctx.strokeStyle = C.surface; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(6, 11); ctx.lineTo(10 + 10 * k, 11); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(8, 11); ctx.lineTo(8 + 10 * k, 11); ctx.stroke();
    Plot.label(ctx, '10 µm', 14 + 10 * k, 11, { weight: 500 });
    if (name) Plot.label(ctx, name, w / 2, h - 11, { align: 'center', px: 13 });
    return { ctx, w, h };
}

// ===================== Two gradient pulses =====================

const PER_UM = Math.sqrt(1 / TIME);                 // rad per µm that each pulse adds at b = 1000 s/mm² = 1 ms/µm²
const TURN = 2 * Math.PI / PER_UM;                  // one full turn: 39.7 µm
const VIEW = 72;                                    // µm shown

/** Value of a standard normal distribution below which the share p lies */
function quantile(p) {
    if (p >= 0.5) return p === 0.5 ? 0 : -quantile(1 - p);
    let z = -4, sum = 0;
    while (sum < p) { sum += Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * 0.001; z += 0.001; }
    return z;
}
/** A random way from 0 to z in 60 steps, as a function of the time 0 … 1 */
function wander(z, r) {
    const way = [0];
    for (let i = 1; i <= 60; i++) way.push(way[i - 1] + gauss(r) / Math.sqrt(60));
    const at = way.map((v, i) => v + i / 60 * (z - way[60]));
    return s => { const i = Math.min(59, Math.floor(s * 60)); return lerp(at[i], at[i + 1], s * 60 - i); };
}
/** Protons spread over one full turn; their movements are spread evenly over the normal distribution. Lengths of the way for a typical distance of 1 µm */
const crowd = (order, seed) => {
    const r = random(seed), n = order.length;
    return order.map((rank, i) => ({ start: ((i + 0.5) / n - 0.5) * TURN, way: wander(quantile((rank + 0.5) / n), r) }));
};
const ROWS = crowd([5, 2, 6, 1, 3, 0, 4], 31);
const FORTY = crowd(Array.from({ length: 40 }, (_, i) => (i * 27 + 6) % 40), 17);

/** The sequence, stretched over the run: [u, ms] */
const CLOCK = [[0, 0], [0.04, 6.5], [0.26, 26.5], [0.40, 38], [0.50, 42], [0.64, 53.5], [0.86, 73.5], [1, 80]];
/** g1, g2 = share of each gradient pulse that is over; flip = of the 180° pulse; way = of the movement */
function sequence(u) {
    const i = Math.max(1, CLOCK.findIndex(([at]) => u <= at)), g1 = phase(u, 0.04, 0.26), g2 = phase(u, 0.64, 0.86);
    return {
        t: lerp(CLOCK[i - 1][1], CLOCK[i][1], phase(u, CLOCK[i - 1][0], CLOCK[i][0])), g1, g2, flip: phase(u, 0.40, 0.50),
        way: 0.5 * phase(u, 0.26, 0.40) + 0.5 * phase(u, 0.50, 0.64), on: (g1 > 0 && g1 < 1) || (g2 > 0 && g2 < 1)
    };
}
/** Arrow of a proton as [sideways, up], up = in step, clockwise = ahead (Part 1, step 5) */
function arrowOf(proton, moved, { g1, g2, flip, way }) {
    const x = proton.start + moved * proton.way(way), first = PER_UM * proton.start * g1;
    if (flip < 1) return { x, v: [Math.sin(first) * Math.cos(Math.PI * flip), Math.cos(first)] };      // the 180° pulse mirrors the arrow
    const left = PER_UM * x * g2 - first;
    return { x, left, v: [Math.sin(left), Math.cos(left)] };
}
/** Sum of all arrows: wound up by the first pulse, unwound by the second, minus what the movement costs */
function pairSignal({ g1, g2 }, moved) {
    const wound = Math.PI * g1 * (1 - g2);
    return (wound < 1e-6 ? 1 : Math.abs(Math.sin(wound) / wound)) * Math.exp(-((g2 * PER_UM * moved) ** 2) / 2);
}
const placeColor = x => Plot.speed(clamp(0.5 + x / TURN));

/** Seven protons, one per row, under the gradient. Returns whether there was room for the numbers */
function drawProtons(canvas, a, moved, numbers) {
    const { ctx, w, h } = Plot.prepare(canvas), rows = h < 200 ? ROWS.slice(1, 6) : ROWS, k = w / VIEW, X = v => w / 2 + v * k;
    const top = 34, step = (h - top - 4) / rows.length, r = Math.min(0.46 * step, 17), roomy = w > 220;
    // The gradient as a wedge: slower on the left, faster on the right, pale while it is off
    ctx.globalAlpha = a.on ? 1 : 0.18;
    for (let i = 0; i < 40; i++) {
        const v = (i + 0.5) / 20 - 1;
        ctx.fillStyle = placeColor(v * VIEW / 2); ctx.fillRect(i * w / 40, 14 - Math.max(0, 12 * v), w / 40 + 0.5, Math.abs(12 * v) + 1);
    }
    ctx.globalAlpha = 1;
    const text = (t, x, y, align, color = C.ink, px = roomy ? 12 : 11) => Plot.label(ctx, t, x, y, { align, color, px, weight: 500 });
    text(a.on ? 'gradient on' : 'gradient off', w / 2, 27, 'center', a.on ? C.ink : C.muted);
    if (a.on && roomy) { text('slower', 4, 7, 'left'); text('faster', w - 4, 25, 'right'); }
    rows.forEach((p, i) => {
        const y = top + (i + 0.5) * step, now = arrowOf(p, moved, a), x = X(now.x), color = placeColor(p.start);
        ctx.strokeStyle = C.grid; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(4, y); ctx.lineTo(w - 4, y); ctx.stroke();
        if (Math.abs(now.x - p.start) > 0.3) {                                              // the place during the first pulse
            ctx.setLineDash([3, 3]); ctx.strokeStyle = C.muted; ctx.beginPath(); ctx.arc(X(p.start), y, r, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.fillStyle = C.surface; ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
        Plot.arrow(ctx, x - now.v[0] * r * 0.85, y + now.v[1] * r * 0.85, x + now.v[0] * r * 0.95, y - now.v[1] * r * 0.95, color, 3);
        if (numbers && roomy) {
            const d = Math.abs(now.x - p.start), right = Math.max(x, X(p.start)) + r < w - 70;
            text(`${d < 0.05 ? 0 : d.toFixed(d < 9.95 ? 1 : 0)} µm: ${Math.round(Math.abs(now.left) / DEG)}°`, right ? w - 4 : 4, y, right ? 'right' : 'left', C.ink, 11);
        }
    });
    return numbers && roomy;
}

/** Forty arrows from one point and their sum, without and with movement */
function drawSums(canvas, a, moved) {
    const { ctx, w, h } = Plot.prepare(canvas), radius = (cw, ch) => Math.min(cw * 0.42, (ch - 44) / 2);
    const beside = radius(w / 2, h) > radius(w, h / 2), cw = beside ? w / 2 : w, ch = beside ? h : h / 2, r = radius(cw, ch);
    [[0, 'Nobody moves'], [moved, 'Everybody moves']].forEach(([d, name], i) => {
        const cx = cw * ((beside ? i : 0) + 0.5), cy = ((beside ? 0 : i) + 0.5) * ch, sum = pairSignal(a, d);
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
        ctx.globalAlpha = 0.55; ctx.lineWidth = 1.5;
        FORTY.forEach(p => {
            const { v } = arrowOf(p, d, a);
            ctx.strokeStyle = placeColor(p.start); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + v[0] * r, cy - v[1] * r); ctx.stroke();
        });
        ctx.globalAlpha = 1;
        if (sum > 0.03) [[C.surface, 9], ['#ffffff', 6]].forEach(([color, width]) => Plot.arrow(ctx, cx, cy, cx, cy - r * sum, color, width));
        else { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, 7); ctx.fill(); }
        Plot.label(ctx, name, cx, cy - r - 10, { align: 'center', color: C.muted, weight: 500 });
        Plot.label(ctx, say`Sum = ${percent(sum)}`, cx, cy + r + 11, { align: 'center', px: 13 });
    });
}

// ===================== Images =====================

const PIXELS = 128;
const WINDOW = 2.2;                                 // signal shown white, white matter = 1
const SEQ = Tissue.SEQ.dwi;
const signal = (t, b, TE = SEQ.TE, adc = t.adc) => spinEcho(t, { TR: SEQ.TR, TE }).S * Math.exp(-b / 1000 * adc);
const WM0 = signal(WM, 0), NOISE = 0.02 * WM0;
const GREY_ADC = 2;                                 // ADC shown white, 10⁻³ mm²/s

const normalSlice = new HeadSlice();
const onBrain = { on: ['gm', 'wm'] }, onWhite = { on: ['wm'] };
/** Infarct in the territory of the middle cerebral artery at three ages; oedema in the white matter of both occipital lobes; abscess in the frontal lobe */
const INFARCT = [{ x: 372, y: 200, rx: 34, ry: 46, angle: -0.15 }, { x: 384, y: 262, rx: 30, ry: 42 }, { x: 350, y: 222, rx: 18, ry: 48, angle: 0.1 }].map(e => ({ ...e, ...onBrain, wobble: 0.1, share: 0.92 }));
const infarctSlice = new HeadSlice({ lesion: INFARCT });
/** Day 2: the swelling closes the sulci inside the infarct */
const swollenSlice = new HeadSlice({ lesion: [...INFARCT, ...INFARCT.map(e => ({ ...e, rx: 0.9 * e.rx, ry: 0.9 * e.ry, on: ['csf'], share: 0.7 }))] });
const oedemaSlice = new HeadSlice({ lesion: [{ x: 178, y: 372, rx: 34, ry: 52, angle: -0.35, wobble: 0.1, ...onWhite }, { x: 342, y: 376, rx: 36, ry: 50, angle: 0.4, wobble: 0.1, ...onWhite }] });
const abscessSlice = new HeadSlice({ oedema: [{ x: 196, y: 136, rx: 46, ry: 40, wobble: 0.08, ...onWhite }], wall: [{ x: 194, y: 136, rx: 21, ry: 19, wobble: 0.04 }], lesion: [{ x: 194, y: 136, rx: 17, ry: 15, wobble: 0.04 }] });
const AT_INFARCT = [{ x: 396, y: 170, dx: 0.7, dy: -1, gap: 14 }];
const LESIONS = {
    acute: { chip: 'Acute infarct (day 2)', tissue: Tissue.acute, slice: swollenSlice, arrows: AT_INFARCT },
    subacute: { chip: 'Infarct, day 10', tissue: Tissue.subacute, slice: infarctSlice, arrows: AT_INFARCT },
    old: { chip: 'Old infarct (months)', tissue: Tissue.old, slice: infarctSlice, arrows: AT_INFARCT },
    oedema: { chip: 'Vasogenic oedema', tissue: Tissue.oedema, slice: oedemaSlice, arrows: [{ x: 160, y: 386, dx: -1, dy: 0.75, gap: 24 }, { x: 362, y: 386, dx: 1, dy: 0.75, gap: 24 }] },
    abscess: { chip: 'Abscess', tissue: Tissue.pus, slice: abscessSlice, arrows: [{ x: 194, y: 136, dx: 0.6, dy: -1, gap: 24 }] }
};

/** Three tracts of the white matter with one fibre direction each: lr = left to right, ap = front to back, hf = head to foot */
const TRACTS = {
    lr: [{ x: 263, y: 164, rx: 26, ry: 10 }, { x: 236, y: 154, rx: 22, ry: 8, angle: 0.5 }, { x: 290, y: 154, rx: 22, ry: 8, angle: -0.5 }],
    hf: [{ x: 219, y: 264, rx: 29, ry: 6, angle: 1.93 }, { x: 307, y: 264, rx: 29, ry: 6, angle: 1.21 }],
    ap: [{ x: 184, y: 335, rx: 46, ry: 6, angle: 1.62 }, { x: 341, y: 335, rx: 46, ry: 6, angle: 1.5 }]
};
const tractSlice = new HeadSlice(Object.fromEntries(Object.entries(TRACTS).map(([k, list]) => [k, list.map(s => ({ ...s, ...onWhite }))])));
const ALONG = 1.7, ACROSS = 0.2;                    // ADC along and across the fibres; the mean of three directions is that of white matter
/** along = the tract that runs in this direction, with its place in the picture; across = the two others */
const DIRECTIONS = {
    lr: { along: { text: 'corpus callosum', at: [36, 46], to: [250, 164] }, across: 'internal capsule, optic radiation' },
    ap: { along: { text: 'optic radiation', at: [476, 466], to: [343, 382], align: 'right' }, across: 'corpus callosum, internal capsule' },
    hf: { along: { text: 'internal capsule', at: [476, 46], to: [308, 262], align: 'right' }, across: 'corpus callosum, optic radiation' }
};

/** One image of 128 × 128 pixels: the signal of every tissue plus the noise of a magnitude image. take = 0 … 3: which noise. null until the map is loaded */
function acquire(slice, signals, noise, take) {
    const fine = slice.values(signals);
    if (!fine) return null;
    const out = new Float32Array(PIXELS * PIXELS), [re, im] = Slice.noise(), first = take * out.length;
    for (let i = 0; i < fine.length; i++) out[(i >> 9) * PIXELS + (i % 256 >> 1)] += fine[i] / 4;
    return out.map((v, i) => Math.hypot(v + noise * re[first + i], noise * im[first + i]));
}
/** ADC of every pixel from two images; it fades to 0 where the first one holds little tissue */
const adcMap = (s0, sb, b) => s0 && s0.map((v, i) => Math.log(v / sb[i]) / b * 1000 * phase(v, 0.25 * WM0, 0.5 * WM0));
/** Paint such an array with the arrows and names of Slice; b is written in the corner, as on a workstation */
function show(slice, canvas, image, max, { b = null, ...options } = {}) {
    const { ctx, x, y } = slice.draw(canvas, {}, { n: PIXELS, max, crop: HeadSlice.BRAIN, each: (_, px, py) => image ? image[(py >> 2) * PIXELS + (px >> 2)] : 0, ...options });
    if (b !== null) Plot.label(ctx, `b = ${b}`, x + 6, y + 12, { rim: '#000', px: canvas.clientWidth < 220 ? 11 : 13 });
}
/** Before there is a second image the ADC map is empty */
function emptyMap(canvas) {
    const { ctx, x, y, w, h } = normalSlice.draw(canvas, {}, { crop: HeadSlice.BRAIN }), px = canvas.clientWidth < 220 ? 11 : 14;
    Plot.label(ctx, 'Raise b', x + w / 2, y + h / 2 - 10, { align: 'center', px, rim: '#000' });
    Plot.label(ctx, 'two images are needed', x + w / 2, y + h / 2 + 10, { align: 'center', px, color: C.muted, weight: 500, rim: '#000' });
}
const normalSignals = b => ({ csf: signal(CSF, b), gm: signal(GM, b), wm: signal(WM, b) });

/**
 * DWI = signal at b = 0 × diffusion, both compared with white matter, on a doubling scale: right = brighter, left = darker.
 * The second bar starts where the first one ends, so the third bar is the sum of the way.
 */
function drawFactors(canvas, start, loss) {
    const { ctx, w, h } = Plot.prepare(canvas), small = w < 480, names = small ? 88 : 190, x0 = names + 52, x1 = w - 56, top = 22, row = (h - top - 4) / 3;
    const X = f => lerp(x0, x1, phase(Math.log2(f), -2, 1.85)), px = small ? 12 : 14;
    ctx.strokeStyle = WM.color; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(X(1), top); ctx.lineTo(X(1), h - 2); ctx.stroke(); ctx.setLineDash([]);
    Plot.label(ctx, 'white matter', X(1), 10, { align: 'center', color: WM.color });
    Plot.label(ctx, '← darker', x0 - 48, 10, { color: C.muted, weight: 500 });
    Plot.label(ctx, 'brighter →', w - 6, 10, { align: 'right', color: C.muted, weight: 500 });
    const rows = [
        ['b = 0', small ? '' : 'T2-weighted', C.aqua, 1, start],
        ['× diffusion', small ? '' : 'ADC', C.violet, start, start * loss],
        ['= DWI', '', '#ffffff', 1, start * loss]
    ];
    rows.forEach(([name, sub, color, from, to], i) => {
        const y = top + (i + 0.5) * row, thick = Math.min(36, row * 0.55), a = X(from), b = X(to), right = b >= a, value = i === 1 ? loss : to;
        ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5;
        if (i < 2) { ctx.beginPath(); ctx.moveTo(b, y); ctx.lineTo(b, y + row); ctx.stroke(); }                 // the next bar goes on from here
        ctx.fillStyle = color; ctx.fillRect(Math.min(a, b) - 1, y - thick / 2, Math.abs(b - a) + 2, thick);
        Plot.label(ctx, `×${value.toFixed(2)}`, b + (right ? 8 : -8), y, { align: right ? 'left' : 'right', px });
        const left = Plot.label(ctx, name, 8, y, { px });
        if (sub) Plot.label(ctx, sub, left + ctx.measureText(say(name)).width + 8, y, { color: C.muted, weight: 500 });
    });
}

// ===================== Captions that depend on the picture =====================

/** Step 1: what the third picture shows */
const cellName = f => f < NORMAL ? 'swollen cells' : f > NORMAL ? 'cells pushed apart' : 'normal cells';

/** Step 3: grey values as the reader sees them, and whether noise spoils the map */
function weightingCaption(b, noise) {
    if (!b) return '<strong>b = 0.</strong> The gradient pulses are off. This is a T2-weighted image, and CSF is bright. Now raise b.';
    const s = normalSignals(b), left = percent(Math.exp(-b / 1000 * CSF.adc));
    const spread = noise / 100 * Math.hypot(1, Math.exp(b / 1000 * WM.adc)) / (b / 1000);          // of the ADC of white matter
    if (spread > 0.25 * WM.adc && b >= 300) return say`<strong>b = ${b}.</strong> The noise of the two images makes the ADC map grainy. CSF has lost the most: ${left} of its signal is left.`;
    if (spread > 0.25 * WM.adc) return say`<strong>b = ${b}.</strong> Brain tissue has lost so little signal that the noise makes the ADC map grainy. CSF has lost the most.`;
    if (s.csf > s.gm) return say`<strong>b = ${b}.</strong> CSF loses signal fastest: ${left} is left. It started so bright that it is still the brightest.`;
    if (s.csf > 0.9 * s.wm) return say`<strong>b = ${b}.</strong> CSF loses signal fastest: ${left} is left. It is now about as bright as the brain.`;
    return say`<strong>b = ${b}.</strong> CSF keeps only ${left} of its signal. It is dark on this image and bright on the ADC map, because its water moves far.`;
}

/** Step 4: r = brightness of the lesion on the DWI compared with white matter */
function readingCaption(b, r) {
    if (!b) return '<strong>b = 0.</strong> The gradient pulses are off, so the DWI is still the T2-weighted image. Raise b to make movement count.';
    if (b < 300) return say`<strong>b = ${b}.</strong> The pulses are weak: brain tissue has lost little signal, and the ADC map is grainy. Raise b further.`;
    return {
        acute: '<strong>Acute infarct.</strong> Bright on DWI and dark on the ADC map: the water moves less than normal (restricted diffusion). Its longer T2 adds to the brightness.',
        subacute: '<strong>Infarct after ten days.</strong> Still bright on DWI, but no longer visible on the ADC map. Only its long T2 shines through.',
        old: r < 0.95
            ? '<strong>Old infarct.</strong> The cells are gone and water moves freely: bright at b = 0, bright on the ADC map, dark on DWI.'
            : '<strong>Old infarct.</strong> The cells are gone and water moves freely: bright on the ADC map. With these settings its long T2 still makes up for the loss on DWI.',
        oedema: r > 1.25
            ? '<strong>Vasogenic oedema.</strong> Bright on the ADC map: water moves more than normal. With these settings the long T2 wins, so the DWI is bright too.'
            : r < 0.8
                ? '<strong>Vasogenic oedema.</strong> Bright on the ADC map: water moves more than normal. With these settings the DWI is darker than normal white matter.'
                : '<strong>Vasogenic oedema.</strong> Bright at b = 0 and on the ADC map, but hardly visible on DWI: the long T2 and the fast diffusion cancel out.',
        abscess: '<strong>Abscess.</strong> Pus is viscous and full of cells, so its water moves little: bright on DWI, dark on the ADC map. The oedema around it is bright there.'
    }[S.lesion];
}

// ===================== Steps =====================

const B_AXIS = { min: 0, max: 1500, label: 'b-value (s/mm²)', short: 'b', ticks: [0, 500, 1000, 1500] };
const DISTANCE = { min: 0, max: 24, label: 'Distance (µm)', ticks: [0, 5, 10, 15, 20] };
const SPACES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const WALKED = [8.5, 9.8, 10.6, 11.2, 11.9, 12.5, 13.1, 13.6, 14.3, 15.0];             // µm after 40 ms, the same walk with 20,000 molecules

const steps = [
    {
        id: 'walk', nav: 'Random walk',
        question: 'How far does a water molecule get in 40 ms?',
        lead: 'Every collision sends a water molecule another way. This random walk is called <b>diffusion</b>.',
        predict: {
            q: 'In an acute infarct the cells swell. How far does the water get now?',
            options: ['Farther: the cells hold more water', 'Less far: the gaps close', 'Just as far: the speed is the same'],
            answer: 1,
            feedback: 'The molecules are as fast as before, but they meet a membrane sooner. This is called restricted diffusion.'
        },
        run: 'Let them walk', duration: 9000,
        controls: [
            {
                type: 'presets', id: 'kind', label: 'Changed tissue', items: [
                    { label: 'Swollen cells (acute infarct)', set: { space: 0.05 } },
                    { label: 'Fluid between the cells (vasogenic oedema)', set: { space: 0.5 } }
                ]
            },
            { type: 'range', key: 'space', label: 'Space between the cells', min: 0.05, max: 0.5, step: 0.05, fmt: percent }
        ],
        advanced: [{ type: 'range', key: 'paths', label: 'Paths drawn', min: 0, max: 5, step: 1 }],
        explain: `
            <p><b>Typical distance</b> is the root mean square distance from the start. In free water its square grows evenly with time: distance² = 4·D·t in the plane of the picture. With D = 3.0 × 10⁻³ mm²/s, the diffusion coefficient of water at 37 °C, this gives 22 µm after 40 ms.</p>
            <p><b>Why 40 ms?</b> This is about the time a diffusion sequence gives the water to move (step 2). So structures of a few micrometres change the signal, although a pixel is 1 to 2 mm wide.</p>
            <p><b>Swelling and oedema.</b> In severe ischaemia the cells take up water (cytotoxic oedema), and the space between them falls from about 20% to less than half of that. In vasogenic oedema fluid leaks out of the vessels into the space between the cells, and water moves more freely there.</p>
            <p><b>About the model.</b> A real random walk: every molecule makes 800 steps, and a membrane lets 3 of 100 attempts through. Only the space between the cells differs between the pictures. The circle and the curves use 1000 molecules, 400 of them are drawn. Why water moves less in ischaemia is still debated. Cell swelling is one important cause.</p>`,
        views: [{ id: 'free', title: 'Free water', sub: 'CSF' }, { id: 'normal', title: 'Normal tissue' }, { id: 'changed', title: 'Changed tissue', sub: 'you set the space' }],
        plots: [{ id: 'dist', title: 'Typical distance from the start' }, { id: 'space', title: 'Distance after 40 ms and the space between the cells' }],
        draw(u, lesson) {
            const f = +S.space.toFixed(2), kinds = ['free', NORMAL, f], boxes = ['free', 'normal', 'changed'].map(id => lesson.canvas[id]), ready = u > 0 || kinds.every(k => walks.has(k));
            walkAhead([...kinds, ...SPACES.map(p => p / 100)], lesson);
            const k = Math.min(...boxes.flatMap(c => [c.clientWidth, c.clientHeight])) / 68, all = kinds.map(kind => ready ? walk(kind) : null);
            const colors = [CSF.color, WM.color, C.magenta], names = ['no obstacles', 'normal cells', cellName(f)];
            boxes.forEach((canvas, i) => drawWalk(canvas, all[i], u, { cells: i ? { space: kinds[i] } : null, color: colors[i], k, name: names[i], paths: S.paths }));

            const n = Math.round(u * FRAMES) + 1, xs = Array.from({ length: n }, (_, i) => i * TIME / FRAMES);
            Plot.draw(lesson.canvas.dist, {
                x: { min: 0, max: TIME, label: 'Time (ms)' }, y: DISTANCE,
                series: ['Free water', 'Normal tissue', 'Changed tissue'].map((name, i) => ({
                    name, color: colors[i], width: 2.5, end: u > 0, xs, ys: ready ? all[i].typical.slice(0, n) : xs.map(() => 0)
                }))
            });
            const end = u === 1 ? all.map(w => w.typical[FRAMES]) : null;                      // the answer comes with the end of the walk
            Plot.draw(lesson.canvas.space, {
                x: { min: 0, max: 55, label: 'Space between the cells (%)', ticks: [5, 20, 35, 50] }, y: DISTANCE,
                hlines: end ? [{ y: end[0], label: 'free water', color: CSF.color }] : [],
                series: end ? [{ color: C.muted, xs: SPACES, ys: WALKED }] : [],
                points: end ? [{ x: 20, y: end[1], color: WM.color, label: f === NORMAL ? '' : 'normal cells', dy: -12, side: -1 },
                    { x: f * 100, y: end[2], color: C.magenta, label: f > NORMAL ? 'pushed apart' : cellName(f), ...(f > 0.35 ? { dy: 22, side: -1 } : { dy: 13, side: 1 }) }] : [],     // below the curve
                after(ctx, { X, Y }) { if (!end) Plot.label(ctx, 'shown when the walk is over', X(27.5), Y(12), { align: 'center', color: C.muted, weight: 500 }); }
            });

            const time = say`${Math.round(u * TIME)} ms`;
            if (u === 0) return ['<strong>Start.</strong> 400 molecules sit within 5 µm of the centre. The cells are about 10 µm wide. Blue: the space between them.', time];
            if (u < 0.15) return ['<strong>The first steps.</strong> The molecules set off in all directions. Among cells they soon meet a membrane, and only few get through.', time];
            if (u < 1) return [`<strong>The clouds grow at different rates.</strong> The dashed circle is the typical distance from the start.${['', ' Yellow: the path of one molecule.'][S.paths] ?? ' Yellow: the paths of some molecules.'}`, time];
            const [a, b, c] = end.map(v => v.toFixed(1));
            if (f === NORMAL) return [say`<strong>After 40 ms:</strong> ${a} µm in free water, ${b} µm in both tissues, because their cells now have the same space.`, time];
            return [f < NORMAL
                ? say`<strong>After 40 ms:</strong> ${a} µm in free water, ${b} µm in normal tissue, ${c} µm among swollen cells. The water is the same, only the obstacles differ.`
                : say`<strong>After 40 ms:</strong> ${a} µm in free water, ${b} µm in normal tissue, ${c} µm where the cells are pushed apart. The water is the same, only the obstacles differ.`, time];
        }
    },

    {
        id: 'pair', nav: 'Two gradients',
        question: 'How can a scanner see a movement of 10 µm?',
        lead: 'Two equal gradient pulses surround the 180° pulse of a spin echo. The first turns each arrow by an angle that depends on its place. The second should undo it.',
        predict: {
            q: 'A proton moves 10 µm between the two pulses. What happens to its arrow?',
            options: ['It is back in step with the others', 'It ends up pointing in another direction', 'It gets shorter'],
            answer: 1,
            feedback: 'The second pulse turns it back by the amount of the new place, not of the old one. Here 10 µm leave an error of about 90°.'
        },
        run: 'Play the pulses', duration: 15000, live: ['moved', 'water'],
        controls: [
            {
                type: 'presets', id: 'water', label: 'Movement along the gradient', items: [
                    { label: 'Acute infarct', set: { moved: 6 } },
                    { label: 'Normal', set: { moved: 8 } },
                    { label: 'Free water', set: { moved: 15.5 } }
                ]
            },
            { type: 'range', key: 'moved', label: 'Typical distance along the gradient', min: 0, max: 16, step: 0.5, fmt: v => `${v} µm` }
        ],
        explain: `
            <p><b>Compare with the gradient echo</b> (Part 1, step 6). There the gradient is reversed. Here the 180° pulse mirrors the arrows, so two pulses of the same direction undo each other.</p>
            <p><b>The numbers.</b> Two pulses of 29 mT/m, 20 ms long, 47 ms from start to start. Each pulse turns an arrow by 9° per µm, one full turn over 40 µm. Only movement along the gradient counts. In this one direction the typical distance is √(2·D·t): 8 µm in normal tissue, against 11 µm in the plane of step 1.</p>
            <p><b>Why the sum gets shorter but does not turn.</b> As many protons move to the right as to the left, so their errors cancel sideways.</p>
            <p><b>When the whole head moves</b> by a few µm, all arrows turn by the same angle, and this angle differs from one excitation to the next. DWI therefore usually collects the whole image after one excitation (single-shot EPI, Part 4).</p>
            <p><b>About the model.</b> The picture shows one full turn. A real pixel holds dozens of them. The protons are drawn moving only between the pulses. The calculation uses 40 ms, which includes the movement during the pulses. T2 decay is left out.</p>`,
        views: [{ id: 'stay', title: 'Protons that stay' }, { id: 'move', title: 'Protons that move' }, { id: 'sum', title: 'All arrows added up', cls: 'narrow' }],
        plots: [{ id: 'seq', title: 'The sequence and its signal', sub: 'T2 decay left out' }],
        draw(u, lesson) {
            const a = sequence(u), echo = u >= 0.86;
            drawProtons(lesson.canvas.stay, a, 0, false);
            const numbers = drawProtons(lesson.canvas.move, a, S.moved, echo && S.moved > 0);
            drawSums(lesson.canvas.sum, a, S.moved);
            const past = Array.from({ length: Math.floor(300 * u) + 1 }, (_, i) => sequence(i / 300)).concat(a), course = d => ({ xs: past.map(p => p.t), ys: past.map(p => pairSignal(p, d)) });
            Plot.draw(lesson.canvas.seq, {
                x: { min: 0, max: 90, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)', ticks: [0, 20, 40, 60, 80] }, y: { min: 0, max: 1.05, label: 'Signal', ticks: [0, 0.5, 1] },
                bands: [{ x0: 6.5, x1: 26.5, color: C.violet, label: 'gradient' }, { x0: 38, x1: 42, color: C.orange, label: '180°' }, { x0: 53.5, x1: 73.5, color: C.violet, label: 'gradient' }],
                series: [{ name: 'Nobody moves', color: C.muted, dash: [6, 4], width: 2, ...course(0) }, { name: 'Everybody moves', color: '#ffffff', width: 3, end: true, ...course(S.moved) }],
                vlines: [{ x: 80, label: 'TE', dash: [6, 4] }]
            });
            const time = say`${Math.round(a.t)} ms`;
            if (u === 0) return ['<strong>Right after the 90° pulse</strong> all arrows point the same way. Every row holds one proton. Its colour shows its place at the first pulse.', time];
            if (u < 0.26) return ['<strong>First gradient pulse.</strong> Protons on the right precess faster, on the left slower. In the end every arrow tells the place of its proton: 9° per µm.', time];
            if (u < 0.40) return [S.moved ? '<strong>Waiting.</strong> The gradient is off. The moving protons wander and take their arrows along. Dashed circles: the old places.'
                : '<strong>Waiting.</strong> The gradient is off. The distance is set to 0 µm, so nobody moves in the second picture either.', time];
            if (u < 0.50) return ['<strong>180° pulse.</strong> It mirrors every arrow (Part 1, step 5). An equal gradient pulse will now turn the arrows back instead of further away.', time];
            if (u < 0.64) return ['<strong>Still waiting.</strong> Together with the time during the pulses, the water has about 40 ms to move.', time];
            if (!echo) return ['<strong>Second gradient pulse.</strong> Every arrow is turned back, by the amount that fits the place where its proton is now.', time];
            if (!S.moved) return ['<strong>Echo.</strong> Nobody has moved, so every arrow is back in step: full signal.', time];
            if (pairSignal(a, S.moved) >= 0.995) return ['<strong>Echo.</strong> Whoever moved keeps an error of 9° per µm. At this short distance the errors are too small to cost signal.', time];
            return [numbers ? '<strong>Echo.</strong> Whoever moved keeps an error of 9° per µm. The numbers give distance and error. The arrows point different ways, so the sum is shorter.'
                : '<strong>Echo.</strong> Whoever moved keeps an error of 9° per µm. The arrows point different ways, so the sum is shorter.', time];
        }
    },

    {
        id: 'adc', nav: 'b-value & ADC', upright: true,
        question: 'How do we turn the lost signal into a number?',
        lead: 'The <b>b-value</b> says how sensitive the two pulses are to movement: stronger pulses or a longer wait give a larger b. The farther water moves, the faster the signal falls with b. This rate is the <b>apparent diffusion coefficient (ADC)</b>.',
        predict: {
            q: 'You raise b from 0 to 1000 s/mm². Which part of a normal brain loses the most signal?',
            options: ['White matter', 'Grey matter', 'CSF'],
            answer: 2,
            feedback: 'Water in CSF moves freely, and only 5% of its signal is left. Brain tissue keeps 40 to 50%.'
        },
        controls: [
            { type: 'range', key: 'b', label: 'b-value (s/mm²)', min: 0, max: 1500, step: 100 },
            {
                type: 'readout', html: s => s.b ? say`White matter keeps <strong>${percent(Math.exp(-s.b / 1000 * WM.adc))}</strong> of its signal: ADC <strong>${WM.adc.toFixed(2)} × 10⁻³ mm²/s</strong>`
                    : 'White matter has its full signal. Its ADC is still unknown.'
            }
        ],
        advanced: [
            { type: 'check', key: 'fixed', label: 'Same brightness scale at every b' },
            { type: 'range', key: 'noise', label: 'Noise (% of white matter at b = 0)', min: 0, max: 10, step: 1 }
        ],
        explain: `
            <p><b>The b-value</b> is b = γ² G² δ² (Δ − δ/3), with the gradient strength G, the duration δ of a pulse and the time Δ from one start to the other. With δ = 20 ms and Δ = 47 ms, 29 mT/m give b = 1000 s/mm². The slider changes G.</p>
            <p><b>The ADC.</b> From S = S₀ · e<sup>−b·ADC</sup> follows ADC = ln(S₀ / S<sub>b</sub>) / b, for every pixel. Some scanners use the unit 10⁻⁶ mm²/s: 0.70 is then 700. It is called apparent because membranes hold the water back: it describes the obstacles as much as the water.</p>
            <p><b>Why b = 1000?</b> With a small b the loss is hardly larger than the noise. With a large b little signal is left. For the brain 1000 s/mm² is the usual compromise. Change the noise under “More controls” to see both.</p>
            <p><b>Limits.</b> Below b of about 200, blood flow in the capillaries adds to the loss. Far above 1000 the lines of real tissue are no longer straight.</p>
            <p><b>About the model.</b> One ADC per tissue, typical values of adults: CSF 3.0, grey matter 0.85, white matter 0.70. TR 5000 ms, TE 80 ms. The slice is that of a real head: a 7 T MRI, split into tissues. The scalp is missing because its fat is suppressed, as in almost every DWI. The brightness of the image is scaled to white matter, as at the workstation. So white matter looks the same at every b, and its loss shows in the curves and in the growing noise. Tick “Same brightness scale at every b” under “More controls” to see the image get darker.</p>`,
        views: [{ id: 'img', title: 'Image at this b-value' }, { id: 'map', title: 'ADC map', sub: 'from two images' }],
        plots: [{ id: 'lin', title: 'Signal left' }, { id: 'log', title: 'The same, logarithmic scale', sub: 'slope = ADC' }],
        draw(u, lesson) {
            const { b } = S, noise = S.noise / 100 * WM0, tissues = [WM, GM, CSF], left = t => Math.exp(-b / 1000 * t.adc);
            const image = acquire(normalSlice, normalSignals(b), noise, b ? 1 : 0);
            show(normalSlice, lesson.canvas.img, image, WINDOW * (S.fixed ? WM0 : signal(WM, b)), { b, note: S.fixed ? 'same brightness scale at every b' : 'brightness scaled to white matter' });
            if (b) show(normalSlice, lesson.canvas.map, adcMap(acquire(normalSlice, normalSignals(0), noise, 0), image, b), GREY_ADC); else emptyMap(lesson.canvas.map);

            // The curves appear with the first b above 0: before that they would give the answer away
            const lines = f => tissues.map(t => ({ name: t.name, color: t.color, width: 2.5, ...(b ? curve(x => f(Math.exp(-x / 1000 * t.adc)), 0, 1500) : { xs: [0], ys: [f(1)] }) }));
            const now = f => b ? tissues.map(t => ({ x: b, y: f(left(t)), color: t.color })) : [{ x: 0, y: f(1), color: C.ink, label: 'all start here', dy: 13 }];
            const vlines = b ? [{ x: b, dash: [6, 4] }] : [];
            Plot.draw(lesson.canvas.lin, { x: B_AXIS, y: { min: 0, max: 1.02, label: 'of S at b = 0', ticks: [0, 0.5, 1], fmt: percent }, series: lines(v => v), points: now(v => v), vlines });
            Plot.draw(lesson.canvas.log, {
                x: B_AXIS, y: { min: Math.log(0.0099), max: 0.05, label: 'log scale', ticks: [1, 0.3, 0.1, 0.03, 0.01].map(Math.log), fmt: v => percent(Math.exp(v)) },
                series: lines(Math.log), points: now(Math.log), vlines, legend: false, rightPad: 74,
                endLabels: b ? tissues.map(t => ({ y: -1.5 * t.adc, color: t.color, text: `ADC ${t.adc.toFixed(2)}` })) : []
            });
            return weightingCaption(b, S.noise);
        }
    },

    {
        id: 'read', nav: 'Reading DWI', tall: true, link: { label: 'Continue: 2.5 Flow →', href: 'flow.html' },
        question: 'Bright on DWI: is diffusion really restricted?',
        lead: 'A <b>diffusion-weighted image (DWI)</b> starts as the T2-weighted image at b = 0 and loses signal where water moves. The ADC map shows the movement alone.',
        predict: {
            q: 'A ten-day-old infarct is still bright on DWI, but its ADC is normal. Why is it bright?',
            options: ['Its cells are still swollen', 'Its long T2 shines through', 'Water moves faster in it'],
            answer: 1,
            feedback: 'The b = 0 image is already bright there, and the DWI inherits this. It is called T2 shine-through.'
        },
        controls: [
            { type: 'presets', id: 'lesion', label: 'Lesion', items: Object.entries(LESIONS).map(([lesion, { chip }]) => ({ label: chip, set: { lesion } })) },
            { type: 'range', key: 'bLesion', label: 'b-value (s/mm²)', min: 0, max: 1500, step: 100 }
        ],
        advanced: [{ type: 'range', key: 'TE', label: 'Echo time TE', min: 50, max: 120, step: 5, fmt: v => `${v} ms` }],
        explain: `
            <p><b>Infarct and time.</b> In the first hours the ADC is already dark while b = 0 and FLAIR can still be normal. The example is about two days old. In the second week the ADC passes through normal values (pseudonormalisation), and the DWI is still bright. The DWI fades over weeks. It is dark once the dead tissue has become a cavity filled with fluid (encephalomalacia).</p>
            <p><b>Vasogenic oedema:</b> ADC bright. The DWI is dark, normal or slightly bright, depending on T2, TE and b. The picture shows it in both occipital lobes, as in posterior reversible encephalopathy syndrome (PRES).</p>
            <p><b>A dark ADC is not always an infarct.</b> Pus and cell-rich tumours such as lymphoma can also have a low ADC. The necrotic centre of a tumour usually has a high one. Blood products disturb both images.</p>
            <p><b>The two factors.</b> The DWI signal is S₀ · e<sup>−b·ADC</sup>. S₀ is the b = 0 signal with its T2 decay. A shorter TE weakens the T2 part, a larger b strengthens the diffusion part.</p>
            <p><b>About the model.</b> One set of typical values per lesion, not measurements of one patient (T2 in ms, ADC in 10⁻³ mm²/s): acute infarct 120, 0.45; ten-day-old infarct 150, 0.75; old infarct 250, 2.0; vasogenic oedema 160, 1.4; pus 150, 0.5; white matter 80, 0.70. TR 5000 ms, fat suppressed. The DWI is shown with a window that keeps white matter equally bright, as at the workstation. In fact every tissue loses signal when b rises. The acute infarct only loses less than the rest: at b = 1500 it keeps 51%, white matter 35%. Real DWI is usually read out with EPI and is distorted near air and bone (Part 4). This is left out here.</p>`,
        views: [{ id: 'b0', title: 'b = 0', sub: 'T2-weighted' }, { id: 'dwi', title: 'DWI', sub: 'scaled to white matter' }, { id: 'map', title: 'ADC map', sub: 'diffusion alone' }],
        plots: [{ id: 'factors', title: 'Brightness of the lesion compared with white matter' }],
        draw(u, lesson) {
            const { bLesion: b, TE } = S, { slice, tissue, arrows } = LESIONS[S.lesion], at = (t, value) => signal(t, value, TE);
            const signals = value => ({ csf: at(CSF, value), gm: at(GM, value), wm: at(WM, value), lesion: at(tissue, value), oedema: at(Tissue.oedema, value), wall: at(Tissue.wall, value) });
            const s0 = acquire(slice, signals(0), NOISE, 0), sb = b ? acquire(slice, signals(b), NOISE, 1) : s0;
            show(slice, lesson.canvas.b0, s0, WINDOW * at(WM, 0), { arrows });
            show(slice, lesson.canvas.dwi, sb, WINDOW * at(WM, b), { arrows, b });
            if (b) show(slice, lesson.canvas.map, adcMap(s0, sb, b), GREY_ADC, { arrows }); else emptyMap(lesson.canvas.map);
            const start = at(tissue, 0) / at(WM, 0), loss = Math.exp(-b / 1000 * (tissue.adc - WM.adc));
            drawFactors(lesson.canvas.factors, start, loss);
            return readingCaption(b, start * loss);
        }
    },

    {
        id: 'dir', nav: 'Fibre direction', tall: true, extra: true,
        question: 'Does the direction of the gradient matter?',
        lead: 'The cells of step 1 were as long as they were wide. Nerve fibres are long: water moves easily along them, but hardly across. The two pulses only see movement along their own gradient.',
        predict: {
            q: 'The gradient points from front to back. How does the corpus callosum look, whose fibres run from left to right?',
            options: ['Bright, a little like an infarct', 'Dark, like CSF', 'Like the other white matter'],
            answer: 0,
            feedback: 'The gradient sees only movement across these fibres, and there is little of it. Three directions combined into the mean ADC remove this trap.'
        },
        controls: [{
            type: 'presets', id: 'dir', label: 'Gradient direction', items: [
                { label: 'Left to right', set: { dir: 'lr' } },
                { label: 'Front to back', set: { dir: 'ap' } },
                { label: 'Head to foot', set: { dir: 'hf' } }
            ]
        }],
        explain: `
            <p><b>Trace image.</b> The scanner measures at least three directions at right angles. The three images are multiplied and the cube root is taken (geometric mean). This is the same as averaging the ADC. A plain average of the signals would leave some of the direction in the image. The DWI and the ADC map of everyday work are combined in this way.</p>
            <p><b>From directions to tracts.</b> With six or more directions the scanner can calculate, for every pixel, in which direction water moves most easily. This is diffusion tensor imaging (DTI). The usual colours are red for left to right, green for front to back, and blue for head to foot.</p>
            <p><b>About the model.</b> ADC along the fibres 1.7, across them 0.2 × 10⁻³ mm²/s, typical of the corpus callosum and the pyramidal tract. The three tracts are drawn into the slice by hand, each with one direction. Only the front part of the corpus callosum (genu) lies in this slice. The part of the internal capsule drawn here is the posterior limb, where the pyramidal tract runs from head to foot. Most fibres of the anterior limb run from front to back. The cells on the left are those of step 1, stretched. Real axons are only about 1 µm thick.</p>`,
        views: [{ id: 'fib', title: 'Corpus callosum' }, { id: 'one', title: 'One direction', sub: 'b = 1000' }, { id: 'all', title: 'Three directions combined', sub: 'trace image' }],
        plots: [{ id: 'angle', title: 'Signal and the angle between gradient and fibres', sub: 'b = 1000' }],
        draw(u, lesson) {
            const canvas = lesson.canvas.fib, k = Math.min(canvas.clientWidth, canvas.clientHeight) / 68;
            const { ctx, w, h } = drawWalk(canvas, walk('fibres'), 1, { cells: FIBRES, color: WM.color, k, paths: 0, oval: true });
            const R = Math.min(34, Math.min(w, h) * 0.15), x = w - R - 6, y = h - R - 6;                 // the gradient, seen in the same picture
            ctx.fillStyle = C.surface; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
            if (S.dir === 'hf') {
                ctx.strokeStyle = ctx.fillStyle = C.violet; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.arc(x, y, R * 0.45, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, R * 0.15, 0, 7); ctx.fill();
            } else [1, -1].forEach(s => Plot.arrow(ctx, x, y, x + (S.dir === 'lr' ? s * R * 0.8 : 0), y + (S.dir === 'ap' ? s * R * 0.8 : 0), C.violet, 4));
            Plot.label(ctx, say`after ${TIME} ms`, w - 6, 11, { align: 'right', weight: 500 });
            Plot.label(ctx, 'gradient', x - R - 5, h - 12, { align: 'right', color: C.violet });

            const roomy = lesson.canvas.one.clientWidth > 220, names = Object.entries(DIRECTIONS).filter(([k]) => roomy || k === S.dir).map(([, d]) => d.along);
            const b = SEQ.b, order = Object.keys(TRACTS), base = normalSignals(b);
            const images = order.map((dir, i) => acquire(tractSlice, { ...base, ...Object.fromEntries(order.map(k => [k, signal(WM, b, SEQ.TE, k === dir ? ALONG : ACROSS)])) }, NOISE, i));
            const trace = images[0] && images[0].map((v, i) => Math.cbrt(v * images[1][i] * images[2][i]));
            show(tractSlice, lesson.canvas.one, images[order.indexOf(S.dir)], WINDOW * base.wm, { names });
            show(tractSlice, lesson.canvas.all, trace, WINDOW * base.wm);

            const at = angle => Math.exp(-b / 1000 * (ALONG * Math.cos(angle * DEG) ** 2 + ACROSS * Math.sin(angle * DEG) ** 2)), mean = Math.exp(-b / 1000 * WM.adc);
            Plot.draw(lesson.canvas.angle, {
                x: { min: 0, max: 90, label: 'Angle between gradient and fibres (°)', short: 'Angle (°)', ticks: [0, 30, 60, 90] },
                y: { min: 0, max: 1, label: 'Signal left', ticks: [0, 0.5, 1], fmt: percent },
                series: [{ name: 'Signal left', color: WM.color, width: 2.5, ...curve(at, 0, 90) }], hlines: [{ y: mean }],
                after: (c, { X, Y, fs }) => Plot.label(c, X(90) - X(0) > 360 ? say`signal at the mean ADC of three directions: ${percent(mean)}` : say`signal at the mean ADC: ${percent(mean)}`, X(1.5), Y(mean) - 10, { px: fs, weight: 500 }),
                points: [{ x: 0, y: at(0), color: C.violet, label: DIRECTIONS[S.dir].along.text, dy: 13 }, { x: 90, y: at(90), color: C.violet, label: DIRECTIONS[S.dir].across, dy: -12 }]
            });
            return {
                lr: '<strong>Left to right.</strong> The gradient runs along the callosal fibres, so the corpus callosum is dark. The internal capsule and the optic radiation are bright.',
                ap: '<strong>Front to back.</strong> The gradient crosses the fibres of the corpus callosum and the internal capsule. Both look bright, although nothing is wrong with them.',
                hf: '<strong>Head to foot.</strong> The gradient runs along the internal capsule, which turns dark. The corpus callosum is bright.'
            }[S.dir];
        }
    }
];

const lesson = new Lesson({ steps, state: S, fresh: true });
Head.load().then(() => lesson.redraw());
