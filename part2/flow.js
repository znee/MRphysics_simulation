/**
 * Part 2.5: Flow
 *
 * Three things that only moving blood does: it brings M that no pulse has used (step 1), it leaves the slice
 * between two pulses (step 2), and it keeps a phase after a gradient and its reversal (step 3).
 * Every picture is a function of the progress u and the settings S. Closed formulas, blood that moves at one speed
 * (in the phase image of step 3: fastest in the centre of a vessel); tissue values from contrast.js (1.5 T).
 * The anatomy is real: vessels and pictures of flow_data.js.
 * The views on the left are seen from the front: head up, the patient's right on the left, arterial blood flows up.
 *
 * Colours: magenta = blood and vessels, the lighter the more M or signal; grey = tissue; orange = RF and slab; violet = gradient (plot of step 3);
 * yellow = the slice, place or line that another panel shows; blue, grey, orange arrows = slower, average, faster precession (Part 1).
 */

const { C, curve } = Plot;
const { blood: BLOOD } = Tissue;

const S = {
    v: 50, slab: 50, fa: 25, tr: 25,        // step 1: cm/s, mm, degrees, ms
    vSe: 30, te: 100, thick: 5,             // step 2: cm/s, ms, mm
    vPc: 60, venc: 80                       // step 3: cm/s
};

// ===================== Anatomy =====================

/** Arteries of the head as a tree. Each node lies behind its parent: the parent is closer to the heart */
const Tree = (() => {
    const bytes = Uint8Array.from(atob(FLOW_DATA.head.nodes), c => c.charCodeAt(0)), q = new Int16Array(bytes.buffer), n = q.length / 5;
    const nodes = Array.from({ length: n }, (_, i) => ({ x: q[5 * i] / 20, y: q[5 * i + 1] / 20, z: q[5 * i + 2] / 20, r: q[5 * i + 3] / 200, from: q[5 * i + 4] }));
    nodes.forEach(p => { const o = nodes[p.from]; p.step = o ? Math.hypot(p.x - o.x, p.y - o.y, p.z - o.z) : 0; });
    const ring = nodes[FLOW_DATA.m1[0]];                                    // the place that the plots show: middle cerebral artery
    const route = [];                                                       // from the inflow through the carotid artery to the ring
    for (let i = FLOW_DATA.m1[0]; i >= 0; i = nodes[i].from) route.unshift(i);

    /**
     * For a slab from `bottom` to `top` (mm): inside[i] = way through the slab (mm) up to node i, after[i] = way since it left the slab.
     * An artery that comes back into the slab goes on counting.
     */
    function ways(bottom, top) {
        const inside = new Float32Array(n), after = new Float32Array(n);
        nodes.forEach((p, i) => {
            const o = nodes[p.from];
            if (!o) return;
            const lo = Math.min(p.z, o.z), hi = Math.max(p.z, o.z);
            const share = hi - lo < 1e-6 ? +(lo >= bottom && lo <= top) : clamp((Math.min(hi, top) - Math.max(lo, bottom)) / (hi - lo));
            inside[i] = inside[p.from] + p.step * share;
            after[i] = p.z >= bottom && p.z <= top ? 0 : inside[i] ? after[p.from] + p.step * (1 - share) : 0;
        });
        return { inside, after };
    }
    const next = nodes.map(() => []);                                       // the pieces that go on from each node
    nodes.forEach((p, i) => { if (p.from >= 0) next[p.from].push(i); });
    const runs = [];                                                        // stretches of up to 8 pieces between branches, from the back to the front; each gets one closed edge
    nodes.forEach((p, i) => {
        const o = nodes[p.from];
        if (!o) return;
        if (o.run && next[p.from].length === 1 && o.run.length < 8) p.run = o.run; else runs.push(p.run = []);
        p.run.push(i);
    });
    const depth = run => run.reduce((sum, i) => sum + nodes[i].y, 0) / run.length;
    runs.sort((a, b) => depth(a) - depth(b));
    runs.forEach(run => {
        run.beside = [];                                                    // the nearest pieces before and after it
        for (let i = nodes[run[0]].from, k = 0; i >= 0 && nodes[i].from >= 0 && k < 3; i = nodes[i].from, k++) run.beside.push(i);
        let tips = next[run[run.length - 1]];
        for (let k = 0; k < 3; k++) { run.beside.push(...tips); tips = tips.flatMap(i => next[i]); }
    });
    // Places of the route that a nearer part of it covers in the view from the front
    const covered = new Set(route.filter((i, k) => route.some((j, m) => Math.abs(m - k) > 6 && nodes[j].y > nodes[i].y && Math.hypot(nodes[j].x - nodes[i].x, nodes[j].z - nodes[i].z) < nodes[j].r + 1)));
    return { nodes, ring, route, ways, runs, covered };
})();

/** The pictures of flow_data.js, once they are loaded */
const Pictures = (() => {
    const list = { headCor: FLOW_DATA.headCor.src, headAx: FLOW_DATA.headAx.src, neckCor: FLOW_DATA.neckCor.src, neckT2: FLOW_DATA.neckT2.src, lumen: FLOW_DATA.neckT2.lumen, neckAx: FLOW_DATA.neckAx.src, flow: FLOW_DATA.neckAx.flow };
    const ready = {}, values = {};
    const load = () => Promise.all(Object.entries(list).map(([name, src]) => new Promise(resolve => {
        const img = new Image();
        img.onload = () => { ready[name] = img; resolve(); };
        img.onerror = resolve;                                               // the other pictures are shown all the same
        img.src = src;
    })));
    /** Grey values 0–255 of a picture: { w, h, at }; null until loaded */
    function grey(name) {
        const img = ready[name];
        if (!img || values[name]) return values[name] || null;
        const c = document.createElement('canvas'), w = c.width = img.width, h = c.height = img.height, ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);
        const px = ctx.getImageData(0, 0, w, h).data, at = new Uint8Array(w * h);
        for (let i = 0; i < at.length; i++) at[i] = px[4 * i];
        return values[name] = { w, h, at };
    }
    return { ready, load, grey };
})();

/** Draw a picture whose edges are given in mm, with X and Y from mm to canvas pixels */
function drawPicture(ctx, name, across, down, X, Y, alpha = 1) {
    const img = Pictures.ready[name];
    if (!img) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, X(across[0]), Y(down[0]), X(across[1]) - X(across[0]), Y(down[1]) - Y(down[0]));
    ctx.restore();
}

// ===================== Step 1: pulses met on the way through the slab =====================
// A pulse every TR. The blood starts to flow right after one of them; the pulses are counted from there.

const TOP = -4;                                         // mm: upper edge of the slab, just above the circle of Willis; a thicker slab begins further down
/** Ways of the blood through the present slab, and the way to the yellow ring (mm) */
function slabWays() {
    if (slabWays.slab !== S.slab) {
        const w = Tree.ways(TOP - S.slab, TOP), inSlab = Tree.nodes.map((p, i) => i).filter(i => !w.after[i] && w.inside[i] > 0);
        Object.assign(slabWays, { slab: S.slab, w: { ...w, inSlab, ring: w.inside[FLOW_DATA.m1[0]], longest: w.inside.reduce((m, z, i) => z ? Math.max(m, z + w.after[i]) : m, 0) } });
    }
    return slabWays.w;
}
const perTR = () => S.v * S.tr / 100;                   // mm that the blood moves from pulse to pulse
/** Pulses met by blood that has come z mm through the slab, the present one included */
const pulsesMet = (z, move = perTR()) => move > 0 ? 1 + Math.floor(z / move + 1e-9) : Infinity;
/** Pulses played: until fresh blood fills all arteries in the slab and beyond it */
const pulsesPlayed = () => S.v ? Math.max(6, Math.ceil(slabWays().longest / perTR()) + 1) : 6;

/** M along B₀ right before the n-th pulse, starting from full M; n = Infinity: the steady state */
function mBefore({ T1 }, n) {
    const E1 = Math.exp(-S.tr / T1), c = Math.cos(S.fa * DEG), rest = (1 - E1) / (1 - E1 * c);
    return rest + (1 - rest) * Math.pow(E1 * c, n - 1);
}
/** Spoiled gradient echo of the n-th pulse */
const tofSignal = (t, n = Infinity) => t.pd * Math.sin(S.fa * DEG) * mBefore(t, n);

/** M of the blood that has now come z mm through a slab in which its way is `long` mm. pos = time since the flow began, in TR */
function bloodM(z, pos, long = Infinity) {
    const move = perTR(), k = Math.floor(pos), start = z - move * pos;                  // start = its place before the flow
    if (start > long) return 1;
    const waited = start >= 0, first = waited ? 0 : Math.ceil(-start / move - 1e-9);    // blood that stood in the slab is saturated
    const last = Math.min(k, move > 0 ? Math.ceil((long - start) / move - 1e-9) - 1 : k), n = last - first + 1;
    if (!(n > 0)) return 1;
    const left = Math.cos(S.fa * DEG) * mBefore(BLOOD, waited ? Infinity : n);
    return 1 - (1 - left) * Math.exp(-(pos - last) * S.tr / BLOOD.T1);                  // recovers since its last pulse
}

// ===================== Step 2: 90° and 180° pulse on the same slice =====================

const TR_SE = Tissue.SEQ.t2.TR;
/** Share of the blood at v cm/s that is still in the slice at TE/2 and gets both pulses */
const bothPulses = v => Math.max(0, 1 - v / 100 * S.te / 2 / S.thick);
const echoSignal = t => Tissue.spinEcho(t, { TR: TR_SE, TE: S.te }).S;
/** Front view only: a fast loss of phase (ms), so that the echo can be seen to come back */
const DEPHASE = 30;

// ===================== Step 3: a gradient and its reversal =====================

const HALF = 3;                                         // ms, length of each half of the gradient
const turnsPerMm = () => 1 / (2 * S.venc / 100 * HALF * HALF);        // γ̄·G in turns per ms and mm: v = VENC ends at half a turn
/** Phase (°) at time t (ms) of a proton that starts at z (mm) and moves at v (mm/ms). First half: slower at the top */
function gradientPhase(z, v, t) {
    const area = q => z * q + v * q * q / 2;
    return 360 * turnsPerMm() * (t > HALF ? area(t) - 2 * area(HALF) : -area(t));
}
/** The value within ±limit that looks the same: angles with limit 180°, velocities with limit VENC */
const wrap = (x, limit) => x - 2 * limit * Math.sign(x) * Math.ceil(Math.abs(x) / (2 * limit) - 0.5);

/** The phase image: a slice through the neck. The peak of the carotid artery is set, the other vessels go with it */
const VEIN = -30;                                       // cm/s, peak of the jugular vein
const PHASE_NOISE = 8;                                  // degrees
/** Peak velocities of the picture `flow`: 228 = peak of the carotid artery, 28 = peak of the jugular vein, 128 = no flow */
const flowAt = (i, j) => { const f = Pictures.grey('flow'); return f ? (f.at[clamp(j, 0, f.h - 1) * f.w + clamp(i, 0, f.w - 1)] - 128) / 100 : 0; };
const speedOf = f => f > 0 ? S.vPc * f : -VEIN * f;
/** Velocity (cm/s) that the image shows in voxel (i, j) */
function voxelVelocity(i, j) {
    const img = Pictures.grey('neckAx'), n = j * FLOW_DATA.neckAx.nx + i;
    const noise = img && img.at[n] < 26 ? 90 : PHASE_NOISE;                                  // air has no signal: its phase is random
    return wrap(180 * speedOf(flowAt(i, j)) / S.venc + noise * Slice.noise()[1][n], 180) / 180 * S.venc;
}
/** The yellow line through the centre of the right jugular vein and of the right carotid artery, in voxels */
const Line = (() => {
    const { nx, ny, x, y, vessels } = FLOW_DATA.neckAx, size = (x[0] - x[1]) / nx;
    let line = null;
    /** The voxel with the highest velocity of a vessel */
    function peak([vx, vy, r], sign) {
        const ci = (x[0] - vx) / size, cj = (y[0] - vy) / size;
        let best = [-Infinity, 0, 0];
        for (let j = Math.floor(cj - r / size); j <= cj + r / size; j++) for (let i = Math.floor(ci - r / size); i <= ci + r / size; i++) best = sign * flowAt(i, j) > best[0] ? [sign * flowAt(i, j), i, j] : best;
        return { i: best[1] + 0.5, j: best[2] + 0.5 };
    }
    return () => {
        if (line || !Pictures.grey('flow') || !Pictures.grey('neckAx')) return line;
        const vein = peak(vessels.ijvR, -1), artery = peak(vessels.ccaR, 1), apart = Math.hypot(artery.i - vein.i, artery.j - vein.j);
        const di = (artery.i - vein.i) / apart, dj = (artery.j - vein.j) / apart, before = 14 / size, after = 10 / size;
        const at = mm => { const q = mm / size - before; return { i: vein.i + di * q, j: vein.j + dj * q }; };
        const mix = (i, j) => {                         // between the centres of the voxels
            const a = Math.floor(i - 0.5), b = Math.floor(j - 0.5), f = i - 0.5 - a, g = j - 0.5 - b;
            return lerp(lerp(flowAt(a, b), flowAt(a + 1, b), f), lerp(flowAt(a, b + 1), flowAt(a + 1, b + 1), f), g);
        };
        return line = { long: (before + apart + after) * size, vein: before * size, artery: (before + apart) * size, at, size,
            truth: mm => { const p = at(mm); return speedOf(mix(p.i, p.j)); }, shown: mm => { const p = at(mm); return voxelVelocity(Math.floor(p.i), Math.floor(p.j)); } };
    };
})();

// ===================== Drawing helpers =====================

const pct = v => `${Math.round(100 * v)}%`;
/** Share of the blood in per cent: 0% and 100% only when it is exactly none or all */
const part = v => v > 0 && v < 1 ? `${clamp(Math.round(100 * v), 1, 99)}%` : pct(v);
const num = v => String(v).replace('-', '−');

const NIGHT = '#060a14';                                // behind the pictures
const TONES = [[0, [34, 14, 30]], [0.5, [206, 62, 124]], [1, [255, 226, 238]]];
/** Blood: 0 = nearly black, 1 = nearly white, magenta in between */
function bloodTone(m) {
    const k = clamp(m) <= TONES[1][0] ? 0 : 1, [a, p] = TONES[k], [b, q] = TONES[k + 1], f = (clamp(m) - a) / (b - a);
    return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], f))).join(',')})`;
}
const small = (color = C.muted) => ({ color, px: 11, weight: 500 });
function line(ctx, points, color, width, dash = []) {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
}
function ringAt(ctx, x, y, r) {
    [[C.surface, 5], [C.yellow, 2.5]].forEach(([color, width]) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke(); });
}
/** Two bars "full … none" beside the picture: tissue and blood */
function toneBars(ctx, x, top, bottom, tissue) {
    [[tissue, 'tissue'], [bloodTone, 'blood']].forEach(([tone], i) => {
        const bar = ctx.createLinearGradient(0, bottom, 0, top);
        for (let k = 0; k <= 8; k++) bar.addColorStop(k / 8, tone(k / 8));
        ctx.fillStyle = bar; ctx.fillRect(x + i * 13, top, 11, bottom - top);
    });
    Plot.label(ctx, 'full', x + 12, top - 9, { ...small(), align: 'center' });
    Plot.label(ctx, 'none', x + 12, bottom + 10, { ...small(), align: 'center' });
}

// --------------------- step 1 ---------------------

const FRONT = { x: 74, top: 26, bottom: -78 };          // mm, the part of the head in the front view
/** Step 1: the head from the front, the slab and the arteries. Returns true when the blood carries the number of pulses it has met */
function drawSlab(canvas, { u, pos, k, since, move, N }) {
    const { ctx, w, h } = Plot.prepare(canvas), gap = 48, s = Math.min(h / (FRONT.top - FRONT.bottom), (w - gap - 4) / (2 * FRONT.x));
    const wide = 2 * FRONT.x * s, tall = (FRONT.top - FRONT.bottom) * s, x0 = gap + (w - gap - wide) / 2, y0 = (h - tall) / 2, X = x => x0 + (FRONT.x - x) * s, Y = z => y0 + (FRONT.top - z) * s;
    const ways = slabWays(), wm = Tissue.wm, tissue = 1 - (1 - Math.cos(S.fa * DEG) * mBefore(wm, Infinity)) * Math.exp(-since * S.tr / wm.T1);
    const a = Y(TOP), b = Y(TOP - S.slab), { headCor } = FLOW_DATA;

    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, wide, tall); ctx.clip();
    ctx.fillStyle = NIGHT; ctx.fillRect(x0, y0, wide, tall);
    [[y0, a, 1], [a, b, tissue], [b, y0 + tall, 1]].forEach(([from, to, m]) => {
        ctx.save(); ctx.beginPath(); ctx.rect(x0, from, wide, to - from); ctx.clip();
        drawPicture(ctx, 'headCor', headCor.x, headCor.z, X, Y, 0.95 * m);
        ctx.restore();
    });
    ctx.lineCap = 'round';
    const M = i => ways.after[i] ? bloodM(ways.inside[i] + ways.after[i], pos, ways.inside[i]) : ways.inside[i] ? bloodM(ways.inside[i], pos) : 1;
    const pieces = Tree.nodes.map((p, i) => {
        const o = Tree.nodes[p.from];
        return o && { path: [[X(o.x), Y(o.z)], [X(p.x), Y(p.z)]], width: Math.max(1.3, (p.r + o.r) * s * 1.1), tone: M(i) };
    });
    const between = (top, end, q, tone) => { ctx.save(); ctx.beginPath(); ctx.rect(x0, top, wide, end - top); ctx.clip(); line(ctx, q.path, bloodTone(tone), q.width); ctx.restore(); };
    const drawn = [], paint = i => {                                        // the colour changes at the edge of the slab, not at a round end
        const p = Tree.nodes[i], q = pieces[i];
        if (Math.abs(p.z - TOP + S.slab) > p.r + 2) return line(ctx, q.path, bloodTone(q.tone), q.width);
        between(b, y0 + tall, q, ways.inside[i] < 6 ? 1 : q.tone);
        between(y0, b, q, ways.inside[i] ? q.tone : bloodM(0, pos));
    };
    Tree.runs.forEach(run => {
        run.forEach(i => { if (pieces[i].width > 3) line(ctx, pieces[i].path, NIGHT, pieces[i].width + 2.4); });
        run.forEach(i => { paint(i); drawn[i] = true; });
        if (pieces[run[0]].width > 3) run.beside.forEach(i => drawn[i] && paint(i));
    });
    ctx.lineCap = 'butt';
    const flowing = u > 0 && move > 0;
    if (u > 0 && u < 1 && k > 0 && N * S.speed <= 30) { ctx.globalAlpha = 0.4 * (1 - phase(since, 0, 0.3)); ctx.fillStyle = C.orange; ctx.fillRect(x0, a, wide, b - a); ctx.globalAlpha = 1; }       // faster pulses would flicker
    ctx.restore();

    ctx.strokeStyle = C.orange; ctx.lineWidth = 2; ctx.strokeRect(x0 + 1, a, wide - 2, b - a);
    // Portion j came in between pulse j and pulse j + 1. Its number stands on the way to the ring, that of the blood in the ring below it
    const ring = [X(Tree.ring.x), Y(Tree.ring.z)], radius = Math.max(8, 3 * s);
    let shown = 0;
    if (flowing && move * s > 9) {
        const last = [ring], put = (n, x, y) => { last.push([x, y]); shown++; Plot.label(ctx, String(n), x, y, { align: 'center', px: 12, weight: 700, color: '#ffffff' }); };
        const inRing = Math.floor(pos - ways.ring / move);
        if (inRing >= 0 && inRing < k) put(k - inRing, ring[0], ring[1] + radius + 12);
        for (let j = k - 1; j >= 0 && j > inRing; j--) {
            const mid = move * (pos - j - 0.5), i = Tree.route.find(q => ways.inside[q] >= mid);
            if (i === undefined || ways.inside[i] - mid > 2.5 || Tree.covered.has(i)) continue;
            const x = X(Tree.nodes[i].x), y = Y(Tree.nodes[i].z);
            if (!last.some(([p, q]) => Math.hypot(p - x, q - y) < 15)) put(k - j, x, y);
        }
    }
    ringAt(ctx, ...ring, radius);
    const feet = Tree.nodes.filter(p => p.from < 0).map(p => X(p.x));         // where the blood comes in
    [Math.min(...feet) - 16, Math.max(...feet) + 16].forEach(x => Plot.arrow(ctx, x, y0 + tall - 3, x, y0 + tall - 23, C.magenta, 3.5));
    Plot.label(ctx, 'slab', x0 + wide - 8, b - 11, { align: 'right', color: C.orange });
    Plot.label(ctx, 'from the heart', Math.min(...feet) - 26, y0 + tall - 12, { ...small(C.ink), align: 'right' });
    toneBars(ctx, Math.max(4, x0 - 38), y0 + 24, y0 + tall - 24, m => `rgb(${[6, 10, 20].map((v, i) => Math.round(lerp(v, [205, 208, 214][i], m))).join(',')})`);
    return shown > 0;
}

const ABOVE = { x: 66, front: 52, back: -70 };          // mm, the part of the head in the TOF image
/** Step 1: the TOF image. Along each line through the slab only the brightest point is kept (MIP). Values = signal, `max` = white */
function drawMip(canvas, { signal, tissue, max, k }) {
    const key = [canvas.clientWidth, canvas.clientHeight, devicePixelRatio, S.v, S.slab, S.fa, S.tr, k, !!Pictures.ready.headAx].join();
    if (canvas._key === key) return;                                        // it changes only from pulse to pulse
    canvas._key = key;
    const { ctx, w, h } = Plot.prepare(canvas), s = Math.min(w / (2 * ABOVE.x), h / (ABOVE.front - ABOVE.back)), wide = 2 * ABOVE.x * s, tall = (ABOVE.front - ABOVE.back) * s;
    const x0 = (w - wide) / 2, y0 = (h - tall) / 2, X = x => x0 + (ABOVE.x - x) * s, Y = y => y0 + (ABOVE.front - y) * s, ways = slabWays(), { headAx } = FLOW_DATA;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, wide, tall); ctx.clip();
    ctx.fillStyle = '#000'; ctx.fillRect(x0, y0, wide, tall);
    drawPicture(ctx, 'headAx', headAx.x, headAx.y, X, Y, Math.min(1, tissue / max * 255 / 215));                                   // white matter has the grey value 215 in this picture
    ctx.globalCompositeOperation = 'lighten'; ctx.lineCap = 'round';
    ways.inSlab.forEach(i => {
        const p = Tree.nodes[i], o = Tree.nodes[p.from], g = Math.round(255 * clamp(signal(ways.inside[i]) / max));
        if (o) line(ctx, [[X(o.x), Y(o.y)], [X(p.x), Y(p.y)]], `rgb(${g},${g},${g})`, Math.max(1.3, (p.r + o.r) * s * 1.1));
    });
    ctx.restore();
    ctx.strokeStyle = C.orange; ctx.lineWidth = 2; ctx.strokeRect(x0 + 1, y0 + 1, wide - 2, tall - 2);
    ringAt(ctx, X(Tree.ring.x), Y(Tree.ring.y), Math.max(8, 3 * s));
}

// --------------------- the neck, steps 2 and 3 ---------------------

/** Vessels of the neck: [x, y, z, radius] every 2 mm from the bottom to the top, smoothed over five points */
const NECK = Object.fromEntries(Object.entries(FLOW_DATA.neck).map(([name, q]) => [name, q.map((p, i) => {
    const n = Math.min(i, q.length - 1 - i, 2), near = q.slice(i - n, i + n + 1);
    return p.map((_, k) => near.reduce((sum, a) => sum + a[k], 0) / near.length);
})]));
/** Outline of a vessel of the neck between two heights (mm), as a path; null when it does not lie there */
function tube(name, from, to, X, Y) {
    const q = NECK[name], lo = Math.max(from, q[0][2]), hi = Math.min(to, q[q.length - 1][2]);
    if (hi <= lo) return null;
    const at = z => { const i = clamp(Math.floor((z - q[0][2]) / 2), 0, q.length - 2), f = (z - q[i][2]) / 2; return [0, 3].map(k => lerp(q[i][k], q[i + 1][k], f)); };
    const zs = [lo, ...q.map(p => p[2]).filter(z => z > lo && z < hi), hi], path = new Path2D();
    zs.forEach((z, i) => { const [x, r] = at(z); i ? path.lineTo(X(x + r), Y(z)) : path.moveTo(X(x + r), Y(z)); });
    zs.reverse().forEach(z => { const [x, r] = at(z); path.lineTo(X(x - r), Y(z)); });
    path.closePath();
    return path;
}
/** x of the centre of a vessel at the height z */
const center = (name, z) => { const q = NECK[name], i = clamp(Math.floor((z - q[0][2]) / 2), 0, q.length - 2); return lerp(q[i][0], q[i + 1][0], (z - q[i][2]) / 2); };
const ARTERIES = ['vaR', 'vaL', 'ccaR', 'ccaL'];        // from the back to the front

const VIEW2 = { top: -12, bottom: -68, slice: -56 };    // mm
/** Step 2: the slice through the neck, and the portion of blood that was in it at the 90° pulse. t = ms after that pulse */
function drawSpinEcho(canvas, { u, t, half, flash, share, stage }) {
    const { ctx, w, h } = Plot.prepare(canvas), s = h / (VIEW2.top - VIEW2.bottom), X = x => w / 2 - x * s, Y = z => (VIEW2.top - z) * s, d = S.thick, moved = S.vSe / 100 * t, cut = d * share;
    const signal = (tissue, both) => u ? tissue.pd * Math.exp(-t / tissue.T2 - (both && t > half ? 2 * half - t : t) / DEPHASE) : 0;
    const { neckCor } = FLOW_DATA, z0 = VIEW2.slice - d / 2, z1 = z0 + d;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, w, h);
    drawPicture(ctx, 'neckCor', neckCor.x, neckCor.z, X, Y, 0.4);
    ctx.save(); ctx.beginPath(); ctx.rect(0, Y(z1), w, d * s); ctx.clip();
    ctx.fillStyle = NIGHT; ctx.fillRect(0, Y(z1), w, d * s);
    drawPicture(ctx, 'neckCor', neckCor.x, neckCor.z, X, Y, clamp(0.25 + 2.6 * signal(Tissue.gm, true)));                          // the anatomy stays visible without any signal
    ctx.restore();
    ARTERIES.forEach(name => {
        const inset = stage === 'before' ? 2.5 / s : 0, front = name.startsWith('cca');                        // before the pulse: inside the yellow lines
        const walls = tube(name, -80, 8, X, Y), all = tube(name, z0 + moved + inset, z1 + moved - inset, X, Y), both = t < half ? all : cut > 0 ? tube(name, z0 + moved, z0 + moved + cut, X, Y) : null;
        if (front) { ctx.strokeStyle = NIGHT; ctx.lineWidth = 7; ctx.stroke(walls); }                           // the vertebral artery passes behind
        ctx.fillStyle = bloodTone(0); ctx.fill(walls);
        if (u) [[all, false], [both, true]].forEach(([path, twice]) => { if (path) { ctx.fillStyle = bloodTone(signal(BLOOD, twice)); ctx.fill(path); } });
        ctx.strokeStyle = C.magenta; ctx.lineWidth = 1.5; ctx.globalAlpha = front ? 1 : 0.6; ctx.stroke(walls); ctx.globalAlpha = 1;
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.setLineDash(stage === 'before' ? [4, 3] : []);
        if (all) ctx.stroke(all);
        ctx.setLineDash([]);
    });
    if (flash) { ctx.globalAlpha = 0.55 * flash; ctx.fillStyle = C.orange; ctx.fillRect(0, Y(z1), w, d * s); ctx.globalAlpha = 1; }
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 2; ctx.strokeRect(1, Y(z1), w - 2, d * s);

    const pulse = stage === 'first' ? '90° pulse' : '180° pulse';
    Plot.label(ctx, stage === 'echo' ? 'echo' : flash ? pulse : 'slice', w - 8, Y(z0) + 13, { align: 'right', color: stage === 'echo' ? C.ink : flash ? C.orange : C.yellow });
    if (u) {                                                                // beside the portion in the left carotid artery
        const name = stage === 'first' ? 'got the 90° pulse' : share === 0 ? 'got only the 90° pulse' : share === 1 ? 'got both pulses' : say`${part(share)} got both pulses`;
        const z = Math.min(VIEW2.slice + moved, VIEW2.top - 3), x = X(center('ccaL', z)) + 3 * s + 8, narrow = w - x < 140;      // on a phone: above the portion
        const gone = Y(z0 + moved) < 0;                                     // the portion has left the picture
        if (gone) Plot.arrow(ctx, X(center('ccaL', z)), 30, X(center('ccaL', z)), 8, '#ffffff', 2.5);
        Plot.label(ctx, name, narrow ? w - 6 : x, Math.max(narrow && gone ? 44 : 10, Math.min(narrow ? Y(z + d / 2) - 12 : Y(z), Y(z1) - 12)), { align: narrow ? 'right' : 'left' });
    }
    const high = VIEW2.top - 3, low = VIEW2.bottom + 3.5, foot = X(center('ccaR', low));
    Plot.label(ctx, 'carotid', X(center('ccaR', high) + 3) - 14, 12, { ...small(C.ink), align: 'right' });
    line(ctx, [[X(center('ccaR', high) + 3) - 11, 12], [X(center('ccaR', high) + 2.6), 12]], C.magenta, 1.5);
    Plot.label(ctx, 'vertebral', X(0), 12, { ...small(C.ink), align: 'center' });
    [['vaR', 1], ['vaL', -1]].forEach(([name, side]) => line(ctx, [[X(0) - side * 30, 12], [X(center(name, high) - side * 2), 12]], C.magenta, 1.5));
    Plot.arrow(ctx, foot - 1, h - 5, foot + 2, h - 27, C.magenta, 3.5);
    Plot.label(ctx, 'from the heart', X(Math.max(center('vaR', low), center('ccaR', low)) + 3) - 8, h - 13, { ...small(C.ink), align: 'right' });
}

/** Step 2: the T2 image. blood = signal of the vessels (null: not known yet), max = white */
const CORD = 86, FLUID = 255;                           // grey values of the spinal cord and of CSF in the picture; they are taken as the signal at TE 100 ms
function drawT2(canvas, { blood, max }) {
    const { ctx, w, h } = Plot.prepare(canvas), { neckT2 } = FLOW_DATA, wide = neckT2.x[0] - neckT2.x[1], tall = neckT2.y[0] - neckT2.y[1];
    const s = Math.min((w - 124) / wide, h / tall), x0 = (w - wide * s) / 2, y0 = (h - tall * s) / 2, X = x => x0 + (neckT2.x[0] - x) * s, Y = y => y0 + (neckT2.y[0] - y) * s;
    ctx.fillStyle = '#000'; ctx.fillRect(x0, y0, wide * s, tall * s);
    const img = Pictures.grey('neckT2'), lumen = Pictures.grey('lumen');
    if (img && lumen) {
        const off = canvas._t2 || (canvas._t2 = document.createElement('canvas')), key = [S.te, blood, max].join();
        if (off._key !== key) {
            off._key = key; off.width = img.w; off.height = img.h;
            // Each grey value stands for a tissue between "no signal", spinal cord and CSF. Its signal at another TE: S₀ · (S₁₀₀ / S₀)^(TE / 100)
            const at100 = t => Tissue.spinEcho(t, { TR: TR_SE, TE: 100 }).S, at0 = t => Tissue.spinEcho(t, { TR: TR_SE, TE: 0 }).S;
            const [c1, f1, c0, f0] = [at100(Tissue.gm), at100(Tissue.csf), at0(Tissue.gm), at0(Tissue.csf)];
            const table = Array.from({ length: 256 }, (_, g) => {
                if (!g) return 0;
                const k = (g - CORD) / (FLUID - CORD), s1 = k < 0 ? c1 * g / CORD : lerp(c1, f1, k), s0 = k < 0 ? c0 * Math.sqrt(g / CORD) : lerp(c0, f0, k);
                return s0 > s1 ? s0 * Math.pow(s1 / s0, S.te / 100) : s1;
            });
            const octx = off.getContext('2d'), out = octx.createImageData(img.w, img.h), fill = blood ?? table[45];
            for (let i = 0; i < img.at.length; i++) {
                const g = 255 * clamp(lerp(table[img.at[i]], fill, lumen.at[i] / 255) / max);
                out.data[4 * i] = out.data[4 * i + 1] = out.data[4 * i + 2] = g; out.data[4 * i + 3] = 255;
            }
            octx.putImageData(out, 0, 0);
        }
        ctx.save(); ctx.globalAlpha = blood === null ? 0.35 : 1; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(off, x0, y0, wide * s, tall * s); ctx.restore();
    }
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 2; ctx.strokeRect(x0 + 1, y0 + 1, wide * s - 2, tall * s - 2);
    const { caR, ecaR, vaR, ijvL } = neckT2.vessels, right = x0 + wide * s;
    const name = (text, y, [toX, toY], color = C.magenta) => {              // in the margin at the height y (mm), with a line to the place
        const left = toX > 0;
        Plot.label(ctx, text, left ? x0 - 6 : right + 8, Y(y), { ...small(C.ink), align: left ? 'right' : 'left' });
        line(ctx, [[left ? x0 - 4 : right + 5, Y(y)], [X(toX), Y(toY)]], color, 1.5);
    };
    name('carotid', 18, [caR[0] + caR[2], caR[1]]);                          // internal and external
    line(ctx, [[x0 - 4, Y(18)], [X(ecaR[0] + ecaR[2]), Y(ecaR[1])]], C.magenta, 1.5);
    name('vertebral', -12, [vaR[0] + 0.8 * vaR[2], vaR[1] - 0.7 * vaR[2]]);   // below the jugular vein
    name('jugular', ijvL[1], [ijvL[0] - ijvL[2], ijvL[1]]);
    name('CSF', -17.5, [-7.5, -17.5], C.muted);
    return { ctx, x: x0, y: y0, w: wide * s, h: tall * s };
}

/** Step 3: three protons of the tissue and three of the blood start at these heights (mm) and turn at the speed of the place where they are */
const STARTS = [-3, 0, 3], ROW = { min: -4.6, max: 11.7 }, LEVEL = -8;      // LEVEL = height of the phase image, z = 0 here
const RIGHT = 42;                                       // mm, left edge of the neck: just beyond the jugular vein
/** The neck from the front with its vessels: arteries magenta, veins dark. dark = the magnified part, only the carotid artery */
function drawNeck(ctx, X, Y, alpha, dark) {
    const { neckCor } = FLOW_DATA;
    drawPicture(ctx, 'neckCor', neckCor.x, neckCor.z, X, Y, alpha);
    (dark ? ['ccaR'] : ['ijvR', 'ijvL', ...ARTERIES]).forEach(name => {
        const path = tube(name, -80, 8, X, Y), vein = name.startsWith('ijv');
        ctx.fillStyle = vein ? '#3a2038' : dark ? '#42203a' : C.magenta; ctx.fill(path);
        ctx.strokeStyle = vein || dark ? C.magenta : NIGHT; ctx.lineWidth = dark ? 2 : 1; ctx.stroke(path);
    });
}
function drawProtons(canvas, { t, v, sign, read }) {
    const { ctx, w, h } = Plot.prepare(canvas), top = 24, scale = (h - 26) / (ROW.max - ROW.min), Z = z => top + (ROW.max - z) * scale;
    const s = h / 52, across = clamp((w - 64 - 34 * s) / scale, 11.5, 14.5), right = w - 40, left = right - across * scale, wide = Math.min(left - 24, 55 * s);
    const edge = center('ccaR', LEVEL) + 3.7, tissue = edge - across + 3;    // mm: left edge of the magnified part, and the tissue protons between the two arteries
    // Where: the neck from the front
    const X = x => (RIGHT - x) * s, Y = z => (8 - z) * s, box = [X(edge), Y(LEVEL + ROW.max), across * s, (ROW.max - ROW.min) * s];
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, wide, h); ctx.clip();
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, wide, h);
    drawNeck(ctx, X, Y, 0.55);
    [['ccaR', 1], ['ijvR', -1], ['vaR', 1], ['ccaL', 1], ['vaL', 1]].forEach(([name, up]) => {
        const x = X(center(name, -31));
        if (up < 0 || S.vPc) Plot.arrow(ctx, x, Y(-31 - up * 4), x, Y(-31 + up * 4), '#ffffff', 2.5);
    });
    Plot.label(ctx, 'vein', X(center('ijvR', -38)), Y(-38), { ...small(C.ink), align: 'center' });
    Plot.label(ctx, 'artery', X(center('ccaR', -24)), Y(-24), { ...small(C.ink), align: 'center' });
    ctx.restore();
    // The magnified part
    [0, 1].forEach(k => line(ctx, [[box[0] + box[2], box[1] + k * box[3]], [left, k ? h - 2 : top]], 'rgba(148,163,184,0.5)', 1.2));
    ctx.save(); ctx.beginPath(); ctx.rect(left, top, right - left, h - 2 - top); ctx.clip();
    ctx.fillStyle = NIGHT; ctx.fillRect(left, top, right - left, h);
    const XL = x => left + (edge - x) * scale, r = Math.min(1.36 * scale, 26);
    drawNeck(ctx, XL, z => Z(z - LEVEL), 0.45, true);
    const color = z => sign ? Plot.speed(0.5 + 0.5 * clamp(1.6 * sign * z / ROW.max, -1, 1)) : '#ffffff';
    if (sign) { ctx.globalAlpha = 0.16; for (let y = top; y < h; y += 2) { ctx.fillStyle = color(ROW.max - (y - top) / scale); ctx.fillRect(left, y, right - left, 2); } ctx.globalAlpha = 1; }
    ctx.restore();
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.strokeRect(left, top, right - left, h - 2 - top); ctx.strokeRect(...box);
    line(ctx, [[0, Y(LEVEL)], [wide, Y(LEVEL)]], C.yellow, 2);               // the slice of the phase image
    Plot.label(ctx, 'slice', wide - 5, Y(LEVEL) - 10, { align: 'right', color: C.yellow });

    // The gradient: a wedge beside the picture, its width = how much faster (orange) or slower (blue) than the average
    const wx = right + 18;
    if (sign) for (let y = top; y < h - 2; y++) {
        const z = ROW.max - (y - top) / scale, len = 15 * sign * z / ROW.max;
        ctx.fillStyle = color(z); ctx.fillRect(Math.min(wx, wx + len), y, Math.abs(len) + 0.5, 1.5);
    }
    line(ctx, [[wx, top], [wx, h - 2]], C.axis, 1.5);
    Plot.label(ctx, sign === 0 ? 'Gradient: off' : sign < 0 ? 'Gradient: on' : 'Gradient: reversed', w - 4, 9, { align: 'right' });

    const blood = z => XL(center('ccaR', LEVEL + z)), still = () => XL(tissue);
    [[blood, v, C.magenta], [still, 0, Tissue.gm.color]].forEach(([at, speed, outline]) => STARTS.forEach(start => {
        const z = start + speed * t, a = gradientPhase(start, speed, t) * DEG, x = at(z), y = Z(z);
        ctx.fillStyle = 'rgba(6,10,20,0.8)'; ctx.strokeStyle = outline; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        line(ctx, [[x, y - r - 2], [x, y - r + 3]], outline, 1.8);                                                                 // "in step"
        Plot.arrow(ctx, x - Math.sin(a) * 0.5 * r, y + Math.cos(a) * 0.5 * r, x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2), color(z), 2.5);
    }));
    Plot.label(ctx, S.vPc ? 'blood ↑' : 'blood', left, 9, { color: C.magenta });
    Plot.label(ctx, 'tissue', XL(tissue), top + 12, { align: 'center', color: Tissue.gm.color });
    if (read) [[blood, v], [still, 0]].forEach(([at, speed]) => {            // the phase that is left, above the protons or below them
        const above = 3 + speed * t < 7.5, z = speed * t + (above ? 3 : -3);
        Plot.label(ctx, say`phase ${num(Math.round(gradientPhase(0, speed, t)))}°`, Math.max(at(z), left + 42), Z(z) + (above ? -1 : 1) * (r + 12), { align: 'center', px: 13, weight: 700 });
    });
}

const CUT = { i: 0, j: 24, w: 84, h: 69 };              // voxels: the part of the slice that is shown, with one jugular vein and carotid artery
/** Step 3: the phase image. Returns the kind of vessel in whose centre noise alone turns single voxels over, if there is one */
function drawPhaseImage(canvas, read) {
    const { ctx, w, h } = Plot.prepare(canvas), { nx } = FLOW_DATA.neckAx, px = Math.min((w - 54) / CUT.w, h / CUT.h), wide = CUT.w * px, tall = CUT.h * px, x0 = (w - 52 - wide) / 2, y0 = (h - tall) / 2;
    const off = canvas._voxels || (canvas._voxels = document.createElement('canvas')), track = Line(), key = [read, S.vPc, S.venc, !!track].join();
    if (track) {
        if (off._key !== key) {
            off._key = key; off._turned = null; off.width = CUT.w; off.height = CUT.h;
            const octx = off.getContext('2d'), img = octx.createImageData(CUT.w, CUT.h), anatomy = Pictures.grey('neckAx');
            for (let q = 0; q < CUT.w * CUT.h; q++) {
                const i = CUT.i + q % CUT.w, j = CUT.j + Math.floor(q / CUT.w), shown = voxelVelocity(i, j), f = flowAt(i, j), real = speedOf(f);
                const grey = read ? 127.5 + 127.5 * shown / S.venc : anatomy.at[j * nx + i], tint = !read && Math.abs(f) > 0.02;           // no answer yet: all vessels in one colour
                if (Math.abs(f) > 0.75 && Math.abs(real) <= S.venc && Math.abs(real - shown) > S.venc && off._turned !== 'artery') off._turned = f > 0 ? 'artery' : 'vein';
                img.data.set(tint ? [190, 60, 120, 255] : [grey, grey, grey, 255], 4 * q);
            }
            octx.putImageData(img, 0, 0);
        }
        ctx.globalAlpha = read ? 1 : 0.45; ctx.imageSmoothingEnabled = !read; ctx.drawImage(off, x0, y0, wide, tall); ctx.globalAlpha = 1;
        const at = mm => { const p = track.at(mm); return [x0 + (p.i - CUT.i) * px, y0 + (p.j - CUT.j) * px]; };
        const free = [[0, track.vein - 7], [track.vein + 7, track.artery - 3.3], [track.artery + 3.3, track.long]];                          // beside the vessels
        (read ? free : [[0, track.long]]).forEach(([from, to]) => line(ctx, [at(from), at(to)], C.yellow, 1.5));
        const [ax, ay] = at(track.artery), [vx, vy] = at(track.vein);
        Plot.label(ctx, 'artery', ax - 4.4 * px, ay - 4.4 * px - 6, { align: 'right' });
        Plot.label(ctx, 'vein', vx + 8, vy + 8 * px + 8, { align: 'center' });
    }
    if (!read) Plot.label(ctx, 'read after both halves', x0 + wide / 2, y0 + tall - 14, { align: 'center', px: 13 });

    ctx.globalAlpha = read ? 1 : 0.3;
    const bar = x0 + wide + 8, g = ctx.createLinearGradient(0, y0 + tall, 0, y0);
    g.addColorStop(0, '#000'); g.addColorStop(1, '#fff');
    ctx.fillStyle = g; ctx.fillRect(bar, y0, 10, tall); ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.strokeRect(bar, y0, 10, tall);
    [[`+${S.venc}`, 6], ['cm/s', 20], ['0', tall / 2], [`−${S.venc}`, tall - 6]].forEach(([text, y]) =>
        Plot.label(ctx, text, bar + 14, y0 + y, { px: 11, weight: 500, color: text === 'cm/s' || text === '0' ? C.muted : C.ink }));
    ctx.globalAlpha = 1;
    return off._turned;
}

/** Caption for a velocity beyond VENC */
function aliasing(v, vessel) {
    const V = S.venc, shown = wrap(v, V), degrees = q => num(Math.round(180 * q / V));
    if (Math.abs(shown) === V) return say`<strong>Aliasing.</strong> A phase of ${degrees(v)}° looks the same as 180° or −180°. In the centre of the ${say(vessel)} the image shows ${V} or −${V} cm/s instead of ${num(v)}.`;
    return say`<strong>Aliasing.</strong> A phase of ${degrees(v)}° looks the same as ${degrees(shown)}°. In the centre of the ${say(vessel)} the image shows ${num(shown)} cm/s instead of ${num(v)}.`;
}

/** A series that has only its name in the legend: the curve is not known yet */
const UNKNOWN = { xs: [-99], ys: [0] };

// ===================== Steps =====================

const steps = [
    {
        id: 'inflow', nav: 'Inflow',
        question: 'Why is an artery bright without a contrast agent?',
        lead: 'Rapid pulses leave tissue with little M along B₀ (Part 1, step 7). It is then called <b>saturated</b> and looks dark. Time-of-flight (TOF) MRA does this to a thick slice, the slab. Yet the arteries in the slab are bright.',
        predict: {
            q: 'Blood and tissue are hit by the same pulses. Why does an artery stand out?',
            options: ['Moving protons give a stronger signal', 'Fresh blood comes in that no pulse has hit yet', 'Blood recovers faster, its T1 is short'],
            answer: 1,
            feedback: 'Blood enters the slab with its full M. Its T1 is long (about 1.5 s), so blood that stays in the slab ends up even darker than white matter.'
        },
        run: 'Let the blood flow', duration: 11000, live: ['v'],
        controls: [
            { type: 'range', key: 'v', label: 'Blood velocity', min: 0, max: 100, step: 5, fmt: v => `${v} cm/s` },
            { type: 'range', key: 'slab', label: 'Slab thickness', min: 15, max: 60, step: 5, fmt: v => `${v} mm` }
        ],
        advanced: [
            { type: 'range', key: 'fa', label: 'Flip angle', min: 5, max: 60, step: 5, fmt: v => `${v}°` },
            { type: 'range', key: 'tr', label: 'TR', min: 10, max: 60, step: 5, fmt: v => `${v} ms` }
        ],
        explain: `
            <p><b>Time of flight.</b> A spoiled gradient echo with a short TR saturates everything that stays in the slab. The signal of blood depends on the number of pulses it has met: its way through the slab divided by (velocity × TR). An artery that winds has a long way: in the 50 mm slab shown at first, the blood travels about 120 mm to the yellow ring on the middle cerebral artery (MCA).</p>
            <p><b>What helps.</b> Fast flow, a thin slab, a longer TR, and vessels that cross the slab straight, at a right angle. A larger flip angle makes the tissue darker, but also uses up the blood sooner. TOF of the head therefore often uses several thin overlapping slabs, or a flip angle that rises along the slab.</p>
            <p><b>What goes wrong.</b> Blood that meets many pulses fades: slow blood, as in an aneurysm sac or beyond a tight stenosis, but also fast blood in a vessel that runs within the slab for a long way. In and just behind a stenosis the flow is turbulent as well: the protons of a voxel lose step and the signal drops. TOF therefore makes a stenosis look tighter than it is. A vessel that is missing on TOF is not proof of an occlusion. The reverse also happens: fat and methaemoglobin in a subacute clot are bright because of their short T1, without any flow.</p>
            <p><b>Arteries only.</b> Most veins of the head flow the other way and enter the slab from the top. A saturation band above the slab darkens this blood before it comes in.</p>
            <p><b>About the model.</b> All blood moves at one speed, without pulsation or a slow layer at the wall. Signal at the n-th pulse: sin α · [M<sub>ss</sub> + (1 − M<sub>ss</sub>)(E₁ cos α)<sup>n−1</sup>], with E₁ = e<sup>−TR/T1</sup> and M<sub>ss</sub> the steady state. Typical values for 1.5 T, blood T1 1480 ms. The brain and its arteries are those of a healthy volunteer (7 T MRI, OpenNeuro ds003563, CC0). The arteries are extended at the lower end; veins, communicating arteries and small branches are left out. Where an artery leaves the slab and comes back, the time outside is left out. The brain in the TOF image is a single slice, shown for orientation. All pictures of this lesson show the patient's right side on the left.</p>`,
        views: [{ id: 'side', title: 'The slab from the front', sub: 'brightness = M along B₀', cls: 'wide' }, { id: 'img', title: 'TOF image (MIP)', sub: 'brightest points of the slab' }],
        plots: [{ id: 'along', title: 'Signal on the way to the yellow ring', sub: 'at the last pulse', cls: 'wide' }, { id: 'speed', title: 'Signal in the yellow ring', sub: 'MCA' }],
        draw(u, l) {
            const N = pulsesPlayed(), pos = u * N + 1e-9, k = Math.floor(pos), since = pos - k, move = perTR(), at = slabWays().ring, n = pulsesMet(at);
            const arrived = k >= n;                                                     // fresh blood was in the yellow ring at the last pulse
            const numbers = drawSlab(l.canvas.side, { u, pos, k, since, move, N });

            const fresh = tofSignal(BLOOD, 1), wm = tofSignal(Tissue.wm);
            const signal = z => tofSignal(BLOOD, k >= pulsesMet(z) ? pulsesMet(z) : Infinity);
            drawMip(l.canvas.img, { signal, tissue: wm, max: fresh, k });

            const y = { min: 0, max: 1.12 * fresh, label: 'Signal' }, tissue = { name: 'White matter', color: Tissue.wm.color, dash: [6, 4] };
            Plot.draw(l.canvas.along, {
                x: { min: 0, max: 150, label: 'Way through the slab (mm)' }, y,
                series: [{ name: 'Blood', color: C.magenta, width: 3, ...curve(signal, 0, at, 1200) }, { ...tissue, xs: [0, 150], ys: [wm, wm] }],
                vlines: [{ x: at, label: 'yellow ring', color: C.yellow, dash: [5, 4] }]
            });
            const far = v => tofSignal(BLOOD, pulsesMet(at, v * S.tr / 100));
            Plot.draw(l.canvas.speed, {
                x: { min: 0, max: 100, label: 'Blood velocity (cm/s)' }, y,
                series: [{ name: 'Blood', color: C.magenta, width: 3, ...(arrived || u === 1 ? curve(far, 0, 100, 500) : UNKNOWN) }, { ...tissue, xs: [0, 100], ys: [wm, wm] }],
                points: [{ x: u ? S.v : 0, y: signal(at), color: C.magenta, label: 'now' }]
            });

            const time = k ? say`pulse ${k}` : '', ratio = far(S.v) / wm, left = t => pct(Math.cos(S.fa * DEG) * mBefore(t, Infinity));
            if (u === 0) return [say`<strong>Blood standing still.</strong> In the slab the pulses leave ${left(Tissue.wm)} of M in white matter and ${left(BLOOD)} in the blood. Outside the slab M is full.`, time];
            if (S.v === 0) return ['<strong>No flow, no fresh blood.</strong> The blood gets every pulse, like the tissue. No blood with full M comes in.', time];
            if (!arrived) return [numbers
                ? '<strong>Fresh blood comes in</strong> with its full M. The numbers count the pulses that each portion has met. Every pulse uses up part of its M.'
                : say`<strong>Fresh blood comes in</strong> with its full M. It moves ${+move.toFixed(2)} mm from pulse to pulse. Every pulse that it meets uses up part of its M.`, time];
            if (fresh / wm < 1.7) return [say`<strong>Less contrast.</strong> With this flip angle and TR the tissue keeps ${pct(mBefore(Tissue.wm, Infinity))} of its M. Even fresh blood gives only ${(fresh / wm).toFixed(1)} times its signal.`, time];
            if (ratio >= 1.6) return [say`<strong>The artery is bright.</strong> Pulses met on the way to the yellow ring: ${n}. The blood there gives ${ratio.toFixed(1)} times the signal of white matter.`, time];
            if (ratio >= 1.1) return [say`<strong>The artery fades.</strong> Pulses met on the way to the yellow ring: ${n}. The blood there is only a little brighter than white matter.`, time];
            return [say`<strong>The artery disappears.</strong> After ${n} pulses the blood in the yellow ring does not stand out from the tissue. An open vessel can look occluded.`, time];
        }
    },
    {
        id: 'void', nav: 'Flow void', tall: true,
        question: 'Then why are arteries black on a T2 image?',
        lead: 'On a T2-weighted spin echo arteries are black, here in the neck. A spin echo needs two pulses on the same slice: a 90° pulse and, half an echo time later, a 180° pulse.',
        predict: {
            q: 'The slice is 5 mm thick, TE is 100 ms, blood flows at 30 cm/s. What happens to blood that got the 90° pulse?',
            options: ['It also gets the 180° pulse and gives an echo', 'It leaves the slice before the 180° pulse: no echo', 'It gives a stronger echo, because it is fresh'],
            answer: 1,
            feedback: 'In the 50 ms between the pulses the blood moves 15 mm, three times the thickness of the slice. Without the 180° pulse it gives no echo. The black vessel is called a flow void.'
        },
        run: 'Make a spin echo', duration: 10000, live: ['vSe'],
        controls: [
            { type: 'range', key: 'vSe', label: 'Blood velocity', min: 0, max: 60, step: 1, fmt: v => `${v} cm/s` },
            { type: 'range', key: 'te', label: 'Echo time TE', min: 10, max: 120, step: 5, fmt: v => `${v} ms` }
        ],
        advanced: [{ type: 'range', key: 'thick', label: 'Slice thickness', min: 3, max: 10, step: 1, fmt: v => `${v} mm` }],
        explain: `
            <p><b>How fast is fast enough?</b> The share of blood that gets both pulses is 1 − v·(TE/2)/d, with d the slice thickness. It is zero when the blood moves more than one slice thickness in half an echo time.</p>
            <p><b>Bright in step 1, black here.</b> A gradient echo has no 180° pulse. Blood that was excited in the slice gives its echo even after it has moved out. A spin echo has to hit the same blood twice.</p>
            <p><b>In the clinic.</b> Black carotid and basilar arteries and black large sinuses on T2 images are normal: the blood is fast. When the flow void of an artery is missing, think of slow flow, dissection or occlusion, and check with MRA. In the transverse and sigmoid sinus slow normal flow can also remove the flow void. Compare with other sequences before you call it a thrombosis. A black vessel is not proof of flow either: a fresh clot with deoxyhaemoglobin can be dark too.</p>
            <p><b>Other images.</b> With a short TE (T1, proton density) less blood escapes and the void is weaker. Slow blood that enters the first slices of a stack can even be bright, for the reason shown in step 1. Fast spin echo needs many 180° pulses, so blood misses them even more easily.</p>
            <p><b>About the model.</b> All blood moves at one speed at a right angle to the slice, and both pulses hit the same sharp slice. TR 4000 ms, typical values for 1.5 T, blood T2 240 ms. Blood that misses the 180° pulse stays dephased by the gradients of the sequence and counts as zero. In the front view the signal fades faster than in real tissue, so that the echo is easy to see. Two things are left out: turbulence, which makes the void stronger, and slow blood near the wall, which can leave a thin bright rim.</p>
            <p><b>The pictures.</b> The front view is the neck of a healthy volunteer (3 T MRI, OpenNeuro ds005616, CC0). The image is a measured T2 image of the neck of another person, higher up, where each carotid artery has already divided into two (1.5 T, fast spin echo, TE 111 ms; VAREPOP-APOLLO, The Cancer Imaging Archive, CC BY 4.0). The signal in the arteries and veins is computed. The brightness of the rest at each TE is an estimate, with the spinal cord taken as grey matter.</p>`,
        views: [{ id: 'side', title: 'The neck from the front', sub: 'brightness = signal' }, { id: 'img', title: 'The image', sub: 'every vessel at this velocity' }],
        plots: [{ id: 'speed', title: 'Echo signal for each blood velocity' }],
        draw(u, l) {
            const PULSE = 0.42, GO_ON = 0.56, ECHO = 0.92;                               // the 180° pulse is drawn out; the rest runs evenly
            const half = S.te / 2, t = half * (phase(u, 0, PULSE) + phase(u, GO_ON, ECHO)), read = u >= ECHO;
            const flash = u >= PULSE && u < GO_ON ? 1 - phase(u, PULSE, GO_ON) : u > 0 && u < PULSE ? 1 - phase(u, 0, 0.08) : 0;
            const share = bothPulses(S.vSe), moved = S.vSe / 100 * half;
            drawSpinEcho(l.canvas.side, { u, t, half, flash, share, stage: u === 0 ? 'before' : u < PULSE ? 'first' : read ? 'echo' : 'second' });

            const full = echoSignal(BLOOD), tissue = perTissue(echoSignal), max = Math.max(full, ...Object.values(tissue));
            const g = drawT2(l.canvas.img, { blood: read ? full * share : null, max });
            if (!read) Plot.label(g.ctx, 'read at TE', g.x + g.w / 2, g.y + 15, { align: 'center', px: 13 });

            const level = (k, name) => ({ name, color: Tissue[k].color, dash: [6, 4], xs: [0, 60], ys: [tissue[k], tissue[k]] });
            Plot.draw(l.canvas.speed, {
                x: { min: 0, max: 60, label: 'Blood velocity (cm/s)' }, y: { min: 0, max: 1, label: 'Signal', ticks: [0, 0.5, 1] },
                bands: [{ x0: 10, x1: 20, color: C.magenta }, { x0: 30, x1: 60, color: C.magenta }],
                series: [level('csf', 'CSF'), level('gm', 'Spinal cord'), { name: 'Blood', color: C.magenta, width: 3, ...(read ? curve(v => full * bothPulses(v), 0, 60, 600) : UNKNOWN) }],
                points: read ? [{ x: S.vSe, y: full * share, color: C.magenta, label: 'now' }] : [],
                after(ctx, m) {
                    const style = { align: 'center', color: C.muted, px: m.fs, weight: 500 }, y = m.Y(1) + 9;
                    Plot.label(ctx, 'large sinuses', m.X(15), y, style); Plot.label(ctx, 'arteries', m.X(45), y, style);
                    if (!read) Plot.label(ctx, 'blood: read at TE', m.X(45), m.Y(0) - 11, { align: 'center' });
                }
            });

            const time = `${Math.round(t)} ms`;
            if (u === 0) return ['<strong>Before the 90° pulse.</strong> The slice holds tissue and a portion of blood (dashed outline).', time];
            if (u < PULSE) return [S.vSe
                ? '<strong>After the 90° pulse</strong> the tissue and the blood of this slice give signal. It fades while the protons dephase, and the blood moves on.'
                : '<strong>After the 90° pulse</strong> the tissue and the blood of this slice give signal. It fades while the protons dephase.', time];
            if (u < GO_ON) return [share === 0 ? '<strong>180° pulse.</strong> It hits the same slice, but the outlined blood is already outside. The blood now in the slice never got the 90° pulse.'
                : share === 1 ? '<strong>180° pulse.</strong> The blood has not moved. It gets both pulses, like the tissue.'
                : say`<strong>180° pulse.</strong> ${part(share)} of the outlined blood is still in the slice and gets both pulses. The rest is already outside.`, time];
            if (!read) return [share === 1 ? '<strong>Coming back.</strong> Tissue and blood got both pulses. Their protons return in step.'
                : '<strong>Coming back.</strong> Only protons that got both pulses return in step. All others stay dephased.', time];
            if (share === 0) return [say`<strong>Echo and flow void.</strong> Between the pulses the blood moved ${+moved.toFixed(1)} mm and left the ${S.thick} mm slice. It gives no echo, so the vessels are black.`, time];
            if (share === 1) return ['<strong>No flow void.</strong> Blood at rest gets both pulses and is bright here. When a flow void is missing, the flow may be slow or stopped.', time];
            return [say`<strong>Partial signal.</strong> ${part(share)} of the blood gives an echo. The slower the flow and the shorter TE, the brighter the vessel.`, time];
        }
    },
    {
        id: 'pc', nav: 'Phase contrast',
        question: 'Can the image show how fast blood flows, and which way?',
        lead: 'A gradient makes protons precess faster on one side than on the other. Reverse it, and protons that stay in place end up in step again (Part 1, step 6). Now the blood moves in between.',
        predict: {
            q: 'After the gradient and its reversal, what is left in moving blood?',
            options: ['Nothing, the reversal cancels it', 'A phase that grows with the velocity', 'Random phases that cancel out'],
            answer: 1,
            feedback: 'During the second half the blood is in another place, so the two halves do not cancel. The phase left over is proportional to the velocity. Its sign shows the direction.'
        },
        run: 'Play the gradient', duration: 10000,
        controls: [
            { type: 'range', key: 'vPc', label: 'Peak velocity in the artery', min: 0, max: 120, step: 5, fmt: v => `${v} cm/s` },
            { type: 'range', key: 'venc', label: 'VENC (velocity for 180°)', min: 10, max: 150, step: 5, fmt: v => `${v} cm/s` }
        ],
        explain: `
            <p><b>VENC</b> (velocity encoding) is the velocity that gives a phase of 180°. Phase = 180° × v / VENC. A stronger or longer gradient pair makes the scan more sensitive, so its VENC is lower.</p>
            <p><b>Choosing VENC.</b> Too low: the fastest blood, usually in the centre of the vessel, is aliased. Too high: slow flow is lost in noise. A common rule is 20 to 25% above the highest velocity expected. Typical choices are about 80 to 100 cm/s for arteries inside the skull, 100 to 150 cm/s for the carotid artery in the neck, 150 to 200 cm/s for the aorta, 20 to 40 cm/s for veins, and 10 to 20 cm/s for CSF in the aqueduct, more in normal pressure hydrocephalus.</p>
            <p><b>Other phases.</b> Field inhomogeneity also changes the phase. The scanner repeats the measurement without the gradient pair and subtracts the two. Only the phase of motion is left. (Many scanners use two opposite pairs of half the strength, with the same result.)</p>
            <p><b>Compare with diffusion (2.4).</b> There a much stronger gradient pair meets random motion: the phases differ from proton to proton and the signal drops. Here all protons of a voxel move together: the signal stays, and only its phase changes. Velocity × area of the vessel gives the flow in ml/s, if the slice crosses the vessel at a right angle.</p>
            <p><b>About the model.</b> Two gradient halves of 3 ms each, 1.3 mT/m at a VENC of 100 cm/s. The velocity falls from the centre of a vessel to its wall. The jugular veins flow the other way at up to 30 cm/s, the vertebral arteries at 60% of the velocity in the carotid arteries. The velocities are typical values, not measured; voxels of 0.7 mm, phase noise of 8°. The anatomy is real: the neck of the front view in step 2, higher up.</p>`,
        views: [{ id: 'row', title: 'Protons in the gradient', sub: 'colour = precession speed', cls: 'wide' }, { id: 'img', title: 'Phase image', sub: 'bright = to the head' }],
        plots: [{ id: 'phases', title: 'Phase of the six protons' }, { id: 'profile', title: 'Velocity along the yellow line' }],
        link: { label: 'Continue: Part 3, Encoding →', href: '../part3/fourier.html' },
        draw(u, l) {
            const REVERSE = 0.45, OFF = 0.9, t = HALF * (phase(u, 0, REVERSE) + phase(u, REVERSE, OFF)), read = u >= OFF;
            const v = S.vPc / 100, V = S.venc, sign = u === 0 || read ? 0 : t < HALF ? -1 : 1;
            drawProtons(l.canvas.row, { t, v, sign, read });
            const flipped = drawPhaseImage(l.canvas.img, read);

            const limit = Math.max(195, 1.08 * Math.max(...STARTS.flatMap(z => [0, v].flatMap(q => [HALF, 2 * HALF].map(x => Math.abs(gradientPhase(z, q, x))))))), tick = 180 * Math.max(1, Math.floor(limit / 180));
            const line = (name, q, color, width) => STARTS.map((z, i) => ({ name, legend: !i, color, width, ...curve(x => gradientPhase(z, q, x), 0, Math.max(t, 1e-6), 80) }));
            const end = gradientPhase(0, v, 2 * HALF);
            Plot.draw(l.canvas.phases, {
                x: { min: 0, max: 2 * HALF, label: 'Time (ms)' }, y: { min: -limit, max: limit, label: 'Phase (°)', ticks: [-tick, 0, tick] },
                bands: [{ x0: 0, x1: HALF, label: 'gradient', color: C.violet }, { x0: HALF, x1: 2 * HALF, label: 'reversed', color: C.violet }],
                series: [...line('Tissue', 0, '#94a3b8', 1.5), ...line('Blood', v, C.magenta, 2)]
            });
            const track = Line(), long = track ? track.long : 36, dots = track ? Array.from({ length: Math.floor(long / track.size) }, (_, i) => (i + 0.5) * track.size) : [];
            const fastest = Math.max(S.vPc, -VEIN), top = 1.2 * Math.max(V, fastest), close = V < 0.6 * top;                 // close = the lines at ±VENC leave no room for two labels
            Plot.draw(l.canvas.profile, {
                x: { min: 0, max: long, label: 'Position (mm)' }, y: { min: -top, max: top, label: 'Velocity (cm/s)', ticks: close ? [-fastest, 0, fastest] : [-V, 0, V] },
                series: [
                    { name: 'True velocity', color: C.magenta, dash: [6, 4], ...(track ? curve(track.truth, 0, long, 300) : UNKNOWN) },
                    { name: 'Shown by the image', color: '#ffffff', dots: true, dotR: 2.5, ...(read && track ? { xs: dots, ys: dots.map(track.shown) } : UNKNOWN) }
                ],
                bands: track ? [{ x0: track.vein - 7, x1: track.vein + 7, label: 'vein', color: C.magenta }, { x0: track.artery - 3.3, x1: track.artery + 3.3, label: 'artery', color: C.magenta }] : [],
                hlines: [{ y: V, label: close ? '±VENC' : '+VENC' }, { y: -V, label: close ? '' : '−VENC' }]
            });

            const time = `${t.toFixed(1)} ms`;
            if (u === 0) return ['<strong>All in step.</strong> Three protons in tissue and three in blood, at the same heights.', time];
            if (u < REVERSE) return ['<strong>Gradient on.</strong> The precession speed depends on the height, so the arrows of each column fan out, in the tissue and in the blood.', time];
            if (!read) return [S.vPc ? '<strong>Gradient reversed.</strong> The tissue unwinds exactly. The blood has moved to another place in the meantime, so its two halves do not cancel.'
                : '<strong>Gradient reversed.</strong> All arrows unwind exactly, in the tissue and in the blood, because nothing has moved.', time];
            if (S.vPc > V) return [aliasing(S.vPc, 'artery'), time];
            if (-VEIN > V) return [aliasing(VEIN, 'vein'), time];
            if (S.vPc === 0) return ['<strong>Nothing is left in the artery.</strong> Without motion the two halves cancel, in the blood as in the tissue. Only the vein still flows.', time];
            if (flipped) return [flipped === 'artery' ? '<strong>At the limit.</strong> The phase in the centre of the artery is close to 180°. Noise already gives single voxels the wrong sign.'
                : '<strong>At the limit.</strong> The phase in the centre of the vein is close to −180°. Noise already gives single voxels the wrong sign.', time];
            if (180 * S.vPc / V < 2 * PHASE_NOISE) return [say`<strong>Lost in noise.</strong> The phase in the centre of the artery is ${Math.round(180 * S.vPc / V)}°, the noise ${PHASE_NOISE}°. The artery hardly stands out. Slow flow needs a lower VENC.`, time];
            return [S.vPc > 10 ? say`<strong>Only the motion is left.</strong> The tissue is in step again. Faster blood has a larger phase, shown in the image as velocity. Now lower VENC below ${S.vPc} cm/s.`
                : '<strong>Only the motion is left.</strong> The tissue is in step again. Faster blood has a larger phase, shown in the image as velocity.', time];
        }
    }
];

const lesson = new Lesson({ steps, state: S, fresh: true });
Pictures.load().then(() => lesson.redraw());
