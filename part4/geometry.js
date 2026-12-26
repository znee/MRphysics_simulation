/**
 * Part 4.1: k-Space Geometry
 * k is counted in cycles per field of view (or cycles/mm in step 3), centre at 0.
 * S(kx, ky) = Σ ρ(x, y)·e^(−i2π(kx·x + ky·y)), images are the inverse transform.
 */

const { C, curve } = Plot;

const S = {
    kx: 3, ky: 1, object: 'brain',               // step 1
    traj: 'cartesian',                           // step 2
    fov: 256, matrix: 128,                       // step 3 (mm, voxels)
    mode: 'centre', radius: 20                   // step 4 (% of the k-space half-width)
};

const pct = v => `${v < 0.095 ? (v * 100).toFixed(1) : Math.round(v * 100)}%`;
const signed = v => String(v).replace('-', '−');

// ===================== Step 1: one point =====================

const P = 64, KMAX = 16;             // 64×64 voxels, k-space shown from −16 to +16
const objects = {};

function buildObjects() {
    const make = f => Float64Array.from({ length: P * P }, (_, i) => f((i % P - P / 2) / P, (Math.floor(i / P) - P / 2) / P));
    const all = {
        brain: Head.spinEcho(P, 5000, 100, 240),
        disc: make((x, y) => Math.hypot(x, y) < 0.3 ? 1 : 0),
        dot: make((x, y) => Math.hypot(x - 0.2, y + 0.15) < 0.018 ? 1 : 0),
        stripes: make((x, y) => Math.hypot(x, y) < 0.42 ? (1 + Math.cos(2 * Math.PI * 6 * x)) / 2 : 0)
    };
    for (const key in all) {
        const re = Float64Array.from(all[key]), im = new Float64Array(P * P);
        FFT.fft2c(re, im, P);
        objects[key] = { rho: all[key], re, im, total: all[key].reduce((a, b) => a + b, 0) };
    }
}

function drawOnePoint(l) {
    const { rho, total } = objects[S.object], { kx, ky } = S;
    const wound = new Float64Array(P * P), path = [[0, 0]];
    let re = 0, im = 0;
    for (let y = 0; y < P; y++) {
        for (let x = 0; x < P; x++) {
            const p = 2 * Math.PI * (kx * (x - P / 2) + ky * (P / 2 - y)) / P, r = rho[y * P + x];   // +y points up
            wound[y * P + x] = 0.12 * (1 + Math.cos(p)) / 2 + r * (1 + Math.cos(p)) / 2 * 0.88;
            re += r * Math.cos(p); im -= r * Math.sin(p);
        }
        path.push([re / total, im / total]);
    }
    Plot.image(l.canvas.object, wound, P, { smooth: true });

    // Phasor sum, row by row
    const { ctx, w, h } = Plot.prepare(l.canvas.sum);
    const r = Math.max(10, Math.min(w * 0.4, h * 0.4, (h - 48) / 2)), cx = w / 2, cy = h / 2 - 2;        // room for one line above and below
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
    const mag = Math.hypot(re, im) / total;
    const reach = Math.max(...path.map(([a, b]) => Math.hypot(a, b)));
    const zoom = [20, 10, 5, 2, 1].find(z => reach * z <= 1.001) || 1, q = r * zoom;
    ctx.strokeStyle = C.aqua; ctx.lineWidth = 2; ctx.beginPath();
    path.forEach(([a, b], i) => { if (i) ctx.lineTo(cx + a * q, cy - b * q); else ctx.moveTo(cx, cy); });
    ctx.stroke();
    if (mag * zoom > 0.05) Plot.arrow(ctx, cx, cy, cx + re / total * q, cy - im / total * q, '#fff', 4);
    ctx.fillStyle = C.ink; ctx.textBaseline = 'middle';
    Plot.fitText(ctx, say`|S| = ${pct(mag)} of the maximum`, cx, Math.min(h - 9, cy + r + 16));
    ctx.fillStyle = C.muted; ctx.font = `12px ${Plot.FONT}`;
    if (zoom > 1) ctx.fillText(say`magnified ×${zoom}`, cx, Math.max(9, cy - r - 12));

    drawKMap(l.canvas.k);
    return mag;
}

/** Central part of k-space with the chosen point; click or drag to choose another */
function drawKMap(canvas) {
    const { re, im, total } = objects[S.object], n = 2 * KMAX + 1, map = new Float64Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const q = (P / 2 + (j - KMAX)) * P + P / 2 + (i - KMAX);
        map[j * n + i] = Math.log10(1 + 300 * Math.hypot(re[q], im[q]) / total) / Math.log10(301);
    }
    const { ctx, x, y, size } = Plot.image(canvas, map, n);
    const cell = size / n, px = x + (S.kx + KMAX + 0.5) * cell, py = y + (KMAX - S.ky + 0.5) * cell;
    ctx.strokeStyle = 'rgba(163,177,198,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y + size / 2); ctx.lineTo(x + size, y + size / 2); ctx.moveTo(x + size / 2, y); ctx.lineTo(x + size / 2, y + size); ctx.stroke();
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(px, py, Math.max(7, cell * 0.8), 0, 2 * Math.PI); ctx.stroke();
    canvas._pick = e => {
        const b = canvas.getBoundingClientRect();
        S.kx = clamp(Math.floor((e.clientX - b.left - x) / cell) - KMAX, -KMAX, KMAX);
        S.ky = clamp(KMAX - Math.floor((e.clientY - b.top - y) / cell), -KMAX, KMAX);
    };
}

// ===================== Step 2: trajectories =====================

const K = 8;                          // half-width of the drawn k-space
const LINES = 16;
const TRAJ = {
    cartesian: { label: 'Line by line', shots: LINES, used: 'Most routine imaging. Robust and predictable; one line per excitation makes it slow, so TSE/FSE collects several lines per excitation.' },
    epi: { label: 'EPI', shots: 1, used: 'Diffusion and fMRI. The whole image in one excitation (tens of ms), at the price of distortion near air and bone.' },
    radial: { label: 'Radial', shots: LINES, used: 'Moving regions (free-breathing abdomen, cardiac). Every spoke crosses the centre, so motion gives mild streaks instead of ghosts.' },
    spiral: { label: 'Spiral', shots: 1, used: 'Fast cardiac, perfusion and fMRI scans. Very efficient; field errors blur the image instead of shifting it.' }
};

/** Gradient waveforms as samples; k(t) is their running integral, reset by each excitation */
function buildTrajectory(type) {
    const dt = 0.05, t = [], gx = [], gy = [], kx = [], ky = [], adc = [], shot = [];
    let x = 0, y = 0, now = 0, s = -1;
    const play = (dur, a, b, on = false) => {
        const n = Math.round(dur / dt);
        for (let i = 0; i < n; i++) {
            const [ga, gb] = typeof a === 'function' ? a((i + 0.5) / n) : [a, b];
            t.push(now); gx.push(ga); gy.push(gb); kx.push(x); ky.push(y); adc.push(on); shot.push(s);
            x += ga * dt; y += gb * dt; now += dt;
        }
    };
    const excite = () => { x = 0; y = 0; s++; play(0.6, 0, 0); };
    if (type === 'cartesian') for (let i = 0; i < LINES; i++) {
        excite(); play(1, -K, i - K + 0.5); play(4, K / 2, 0, true); play(0.6, 0, 0);
    }
    if (type === 'radial') for (let i = 0; i < LINES; i++) {
        const a = Math.PI * i / LINES;
        excite(); play(1, -K * Math.cos(a), -K * Math.sin(a)); play(4, K / 2 * Math.cos(a), K / 2 * Math.sin(a), true); play(0.6, 0, 0);
    }
    if (type === 'epi') {
        excite(); play(1, -K, -K + 0.5);
        for (let i = 0; i < LINES; i++) {
            play(2, i % 2 ? -K : K, 0, true);
            if (i < LINES - 1) play(0.25, 0, 4);
        }
    }
    if (type === 'spiral') {
        const dur = 34, turns = 8, pos = q => { const r = K * Math.pow(q, 0.6), a = 2 * Math.PI * turns * Math.pow(q, 0.6); return [r * Math.cos(a), r * Math.sin(a)]; };
        excite();
        const h = dt / dur / 2;
        play(dur, q => { const a = pos(Math.max(0, q - h)), b = pos(q + h); return [(b[0] - a[0]) / dt, (b[1] - a[1]) / dt]; }, 0, true);
    }
    return { t, gx, gy, kx, ky, adc, shot, end: now };
}
const trajectories = {};
const trajectory = type => trajectories[type] || (trajectories[type] = buildTrajectory(type));

function drawTrajectory(canvas, tr, i) {
    const { ctx, w, h } = Plot.prepare(canvas);
    const size = Math.min(w, h) * 0.86, cx = w / 2, cy = h / 2, q = size / 2 / (K + 0.6);
    const X = k => cx + k * q, Y = k => cy - k * q;
    ctx.fillStyle = 'rgba(163,177,198,0.05)'; ctx.fillRect(X(-K), Y(K), 2 * K * q, 2 * K * q);
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(X(-K - 0.5), cy); ctx.lineTo(X(K + 0.5), cy); ctx.moveTo(cx, Y(-K - 0.5)); ctx.lineTo(cx, Y(K + 0.5)); ctx.stroke();
    ctx.fillStyle = C.muted; ctx.font = `12px ${Plot.FONT}`; ctx.textBaseline = 'middle';
    ctx.textAlign = 'left'; ctx.fillText('kx', X(K + 0.5) + 5, cy); ctx.fillText('ky', cx + 7, Y(K + 0.3));

    ctx.fillStyle = C.yellow;
    for (let j = 0; j <= i; j += 4) if (tr.adc[j]) { ctx.beginPath(); ctx.arc(X(tr.kx[j]), Y(tr.ky[j]), 2.3, 0, 2 * Math.PI); ctx.fill(); }
    let a = i;
    while (a > 0 && tr.shot[a - 1] === tr.shot[i]) a--;
    ctx.strokeStyle = C.aqua; ctx.lineWidth = 2; ctx.beginPath();
    for (let j = a; j <= i; j++) { if (j === a) ctx.moveTo(X(tr.kx[j]), Y(tr.ky[j])); else ctx.lineTo(X(tr.kx[j]), Y(tr.ky[j])); }
    ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(tr.kx[i]), Y(tr.ky[i]), 7, 0, 2 * Math.PI); ctx.fill();
}

// ===================== Step 3 and 4: k-space of the head =====================

const M = 256;                        // 256 mm field of view at 1 mm
const kspace = {};                    // weighting → { re, im }

function buildKSpace() {
    for (const [key, TR, TE] of [['t2', 5000, 100], ['t1', 500, 15]]) {
        const re = Head.spinEcho(M, TR, TE, M), im = new Float64Array(M * M);
        FFT.fft2c(re, im, M);
        kspace[key] = { re, im };
    }
}

const cache = {};
/** Recompute an image only when its inputs change */
function memo(name, key, f) {
    if (!cache[name] || cache[name].key !== key) cache[name] = { key, value: f() };
    return cache[name].value;
}

/** N×N image of a 256 mm scene with field of view `fov`; tissue outside it wraps along y (phase) */
function acquire(fov, n) {
    const kmax = n / (2 * fov);                    // cycles/mm; the scene is sampled at 1/256 cycles/mm
    const re = Float64Array.from(kspace.t2.re), im = Float64Array.from(kspace.t2.im);
    for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) {
        if (Math.abs(x - M / 2) / M >= kmax || Math.abs(y - M / 2) / M >= kmax) { re[y * M + x] = 0; im[y * M + x] = 0; }
    }
    FFT.fft2c(re, im, M, true);
    const at = (x, y) => {
        if (x < 0 || y < 0 || x > M - 1 || y > M - 1) return 0;
        const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, i1 = Math.min(i + 1, M - 1), j1 = Math.min(j + 1, M - 1);
        return (re[j * M + i] * (1 - a) + re[j * M + i1] * a) * (1 - b) + (re[j1 * M + i] * (1 - a) + re[j1 * M + i1] * a) * b;
    };
    const out = new Float64Array(n * n), dx = fov / n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * dx - fov / 2 + M / 2 - 0.5, y = (j + 0.5) * dx - fov / 2 + M / 2 - 0.5;
        out[j * n + i] = at(x, y) + at(x, y - fov) + at(x, y + fov);
    }
    return out;
}

function drawGrid(canvas) {
    const { ctx, w, h } = Plot.prepare(canvas);
    const R = 0.55, size = Math.min(w, h) * 0.9, cx = w / 2, cy = h / 2 - 6, q = size / 2 / R;
    const dk = 1 / S.fov * 8, kmax = S.matrix / (2 * S.fov);     // every 8th line, or the dots would merge
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - size / 2, cy); ctx.lineTo(cx + size / 2, cy); ctx.moveTo(cx, cy - size / 2); ctx.lineTo(cx, cy + size / 2); ctx.stroke();
    ctx.fillStyle = C.yellow;
    const n = Math.floor(Math.min(kmax, R) / dk + 1e-6), r = Math.max(1.2, Math.min(3, dk * q * 0.22));
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { ctx.beginPath(); ctx.arc(cx + i * dk * q, cy + j * dk * q, r, 0, 2 * Math.PI); ctx.fill(); }
    ctx.strokeStyle = C.aqua; ctx.lineWidth = 2;
    const e = kmax * q; if (kmax <= R) ctx.strokeRect(cx - e, cy - e, 2 * e, 2 * e);
    ctx.fillStyle = C.ink; ctx.font = `12px ${Plot.FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(kmax <= R ? say('dots: every 8th sample · frame: ±k max') : say('dots: every 8th sample · ±k max is outside the picture'), cx, h - 8);
}

/** Boolean mask test for step 4 */
const inCentre = (x, y) => Math.hypot(x - M / 2, y - M / 2) <= S.radius / 100 * M / 2;

function maskedImage() {
    const { mode } = S, re = new Float64Array(M * M), im = new Float64Array(M * M), map = new Float64Array(M * M);
    const top = Math.log(1 + Math.hypot(kspace.t2.re[M * M / 2 + M / 2], 0));
    for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) {
        const i = y * M + x, c = inCentre(x, y);
        const from = mode === 'centre' ? (c ? 't2' : null) : mode === 'edge' ? (c ? null : 't2')
            : mode === 'all' ? 't2' : mode === 't2in' ? (c ? 't2' : 't1') : (c ? 't1' : 't2');
        map[i] = Math.log(1 + Math.hypot(kspace.t2.re[i], kspace.t2.im[i])) / top * (from ? 1 : 0.12);
        if (from) { re[i] = kspace[from].re[i]; im[i] = kspace[from].im[i]; }
    }
    FFT.fft2c(re, im, M, true);
    return { img: re, map };
}

// ===================== Steps =====================

const redrawWhenReady = (l, id, build) => Head.load().then(() => { build(); if (l.step.id === id) l.redraw(); });

const steps = [
    {
        id: 'point', nav: 'One point',
        question: 'What does one point of k-space mean?',
        lead: 'Gradients impose a stripe pattern on the patient. The coil adds up every voxel under that pattern, and the total is one point. Click in k-space to choose the pattern.',
        predict: {
            q: 'Which part of the patient does a single k-space point describe?',
            options: ['The voxel at the same place in the image', 'The whole slice', 'One row of the image'],
            answer: 1,
            feedback: 'The coil always hears every voxel at once. A k-space point says how strongly the whole slice matches one stripe pattern. It is not a pixel.'
        },
        controls: [
            { type: 'range', key: 'kx', label: 'k<sub>x</sub> (stripes across)', min: -KMAX, max: KMAX, step: 1, fmt: signed },
            { type: 'range', key: 'ky', label: 'k<sub>y</sub> (stripes up-down)', min: -KMAX, max: KMAX, step: 1, fmt: signed },
            { type: 'select', key: 'object', label: 'Object', options: [['brain', 'Brain'], ['disc', 'Disc'], ['dot', 'One small dot'], ['stripes', 'Striped disc (6 cycles)']] }
        ],
        explain: `
            <p><b>Read the numbers.</b> k<sub>x</sub> = 3 means that the gradient has twisted the phase by three full turns from the left edge of the field of view to the right edge.</p>
            <p><b>Try the dot.</b> Its signal stays strong everywhere in k-space: a sharp point contains all spatial frequencies. <b>Try the striped disc:</b> it is bright where the pattern matches its own stripes, at k<sub>x</sub> = ±6.</p>
            <p><b>The coloured line</b> adds up the voxels row by row. When the voxels agree it runs straight and gets long; when they disagree it curls up.</p>
            <p>S(k<sub>x</sub>, k<sub>y</sub>) = Σ ρ(x, y) · e<sup>−i2π(k<sub>x</sub>x + k<sub>y</sub>y)</sup></p>`,
        views: [{ id: 'object', title: '1. Patient under the stripe pattern' }, { id: 'sum', title: '2. All voxels added up' }, { id: 'k', title: '3. Stored as one point', sub: 'click or drag' }],
        plots: [],
        setup(l) {
            const cv = l.canvas.k;
            const pick = e => { if (cv._pick) { cv._pick(e); l.redraw(); } };
            cv.style.cursor = 'crosshair'; cv.style.touchAction = 'none';
            cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pick(e); });
            cv.addEventListener('pointermove', e => { if (e.buttons) pick(e); });
            redrawWhenReady(l, 'point', () => objects.brain || buildObjects());
        },
        draw(u, l) {
            if (!objects.brain) return 'Loading the image…';
            const mag = drawOnePoint(l), r = Math.hypot(S.kx, S.ky);
            if (r === 0) return '<strong>The centre: no stripes.</strong> All voxels are in step, so the signal is largest. It equals the total brightness of the slice.';
            if (S.object === 'dot') return say`<strong>A small dot.</strong> A few neighbouring voxels cannot cancel completely: ${pct(mag)} of the maximum is left.`;
            if (S.object === 'stripes' && Math.abs(S.kx) === 6 && S.ky === 0) return say`<strong>A match.</strong> The pattern lines up with the disc's own stripes: ${pct(mag)} of the maximum.`;
            if (r < 4) return say`<strong>Coarse stripes, near the centre.</strong> Voxels under opposite parts of a stripe cancel: ${pct(mag)} of the maximum is left.`;
            return say`<strong>Fine stripes, far from the centre.</strong> Neighbouring voxels cancel, so only ${pct(mag)} is left. Edges and small detail live here.`;
        }
    },
    {
        id: 'path', nav: 'Trajectories',
        question: 'How do gradients move us through k-space?',
        lead: 'Every excitation starts at the centre. From there the gradients steer: their direction sets where we go, their strength how fast. Only the points passed with the receiver on are stored.',
        predict: {
            q: 'A gradient stays on with constant strength. What happens in k-space?',
            options: ['We stay at one point', 'We travel in a straight line at constant speed', 'We jump to the edge'],
            answer: 1,
            feedback: 'k is the running total of the gradient: k(t) = (γ/2π) ∫ G dt. A constant gradient means steady travel, a reversed gradient means travelling back.'
        },
        run: 'Follow the path', duration: 16000,
        controls: [
            { type: 'presets', label: 'Trajectory', items: Object.entries(TRAJ).map(([key, t]) => ({ label: t.label, set: { traj: key } })) },
            { type: 'readout', html: s => `${TRAJ[s.traj].shots === 1 ? say('<strong>One excitation</strong> for this image.') : say`<strong>${TRAJ[s.traj].shots} excitations</strong> for this image.`} ${say(TRAJ[s.traj].used)}` }
        ],
        explain: `
            <p><b>Phase and frequency encoding are the same thing.</b> Both are travel in k-space. The phase-encoding gradient is a short trip along k<sub>y</sub> before the readout; the frequency-encoding gradient travels along k<sub>x</sub> while the receiver is on.</p>
            <p><b>The echo</b> occurs when the path crosses the centre: all voxels are in step again.</p>
            <p><b>A 180° pulse</b> (not shown) jumps to the opposite side of the centre.</p>
            <p>Sixteen lines are drawn here; a clinical image needs 128 to 512.</p>`,
        views: [{ id: 'k', title: 'Path through k-space', sub: 'dots = stored samples' }, { id: 'g', title: 'Gradients', sub: 'what the scanner plays' }],
        plots: [],
        draw(u, l) {
            const tr = trajectory(S.traj), i = Math.min(tr.t.length - 1, Math.floor(u * tr.t.length));
            drawTrajectory(l.canvas.k, tr, i);
            let a = i, b = i;
            while (a > 0 && tr.shot[a - 1] === tr.shot[i]) a--;
            while (b < tr.t.length - 1 && tr.shot[b + 1] === tr.shot[i]) b++;
            const t0 = tr.t[a], xs = tr.t.slice(a, i + 1).map(v => v - t0), end = tr.t[b] - t0;
            const bands = [];
            if (TRAJ[S.traj].shots > 1 || S.traj === 'spiral') {
                const on = tr.adc.slice(a, b + 1), first = on.indexOf(true), last = on.lastIndexOf(true);
                bands.push({ x0: tr.t[a + first] - t0, x1: tr.t[a + last] - t0, label: 'receiver on', color: C.yellow });
            }
            const gmax = 1.15 * Math.max(...tr.gx.map(Math.abs), ...tr.gy.map(Math.abs));
            Plot.draw(l.canvas.g, {
                x: { min: 0, max: end, label: 'Time since the excitation (ms, schematic)', short: 'Time' },
                y: { min: -gmax, max: gmax, label: 'Gradient strength', ticks: [0], fmt: () => '0' }, bands, hover: false,
                series: [
                    { name: 'Gx', color: C.blue, width: 2.5, end: true, xs, ys: tr.gx.slice(a, i + 1) },
                    { name: 'Gy', color: C.orange, width: 2.5, end: true, xs, ys: tr.gy.slice(a, i + 1) }
                ]
            });
            const shots = TRAJ[S.traj].shots, time = u ? (shots > 1 ? say`excitation ${tr.shot[i] + 1} of ${shots}` : `${Math.round(100 * u)}%`) : '';
            if (u === 0) return ['<strong>Excitation.</strong> All spins are in step: we are at the centre of k-space.', time];
            if (u >= 1) return ['<strong>k-space is covered.</strong> An inverse Fourier transform now gives the image, whatever the path was.', time];
            if (S.traj === 'cartesian') return [tr.adc[i] ? '<strong>Readout.</strong> Gx is on and the receiver stores one horizontal line.' : '<strong>Set-up.</strong> Gy picks the line, Gx moves to its left end.', time];
            if (S.traj === 'epi') return ['<strong>EPI.</strong> Gx swings back and forth, and a small Gy blip steps up one line each time.', time];
            if (S.traj === 'radial') return ['<strong>Radial.</strong> Gx and Gy are on together. Their ratio sets the angle of the spoke.', time];
            return ['<strong>Spiral.</strong> Both gradients oscillate and grow, winding out from the centre.', time];
        }
    },
    {
        id: 'fov', nav: 'FOV & pixel size',
        question: 'What sets the field of view and the pixel size?',
        lead: 'Two distances in k-space decide it all. The gap between samples sets the field of view. The distance to the outermost sample sets the pixel size.',
        predict: {
            q: 'You halve the field of view and keep the matrix. What must happen in k-space?',
            options: ['Samples move closer together', 'Samples move further apart and reach further out', 'Nothing changes'],
            answer: 1,
            feedback: 'FOV = 1/Δk, so half the FOV needs twice the gap. With the same number of samples the outermost one is now twice as far out: pixels are half as big.'
        },
        controls: [
            { type: 'range', key: 'fov', label: 'Field of view', min: 120, max: 256, step: 4, fmt: v => `${v} mm` },
            { type: 'select', key: 'matrix', label: 'Matrix', options: [[32, '32 × 32'], [64, '64 × 64'], [128, '128 × 128'], [256, '256 × 256']] },
            { type: 'readout', html: s => say`Gap Δk = 1/FOV = <strong>${(1000 / s.fov).toFixed(1)} /m</strong><br>Reach k<sub>max</sub> = <strong>${(1000 * s.matrix / 2 / s.fov).toFixed(0)} /m</strong><br>Pixel = FOV/matrix = <strong>${(s.fov / s.matrix).toFixed(2)} mm</strong>` }
        ],
        explain: `
            <p><b>FOV = 1/Δk.</b> If the head is larger than the FOV, the part outside wraps to the opposite side. This shows along the phase direction (here up-down). Along the frequency direction scanners sample faster and filter, so the image is simply cut off.</p>
            <p><b>Pixel = 1/(2 k<sub>max</sub>).</b> Going further out needs a longer or stronger readout gradient, and more phase-encoding steps, which cost scan time.</p>
            <p><b>Same rule as in Fourier step 4:</b> sampling interval sets the range, total coverage sets the detail.</p>
            <p>Smaller pixels also hold less signal; the next lesson shows the price in SNR and time.</p>`,
        views: [{ id: 'grid', title: 'Samples in k-space' }, { id: 'img', title: 'Resulting image' }],
        plots: [],
        setup: l => redrawWhenReady(l, 'fov', () => kspace.t2 || buildKSpace()),
        draw(u, l) {
            drawGrid(l.canvas.grid);
            if (!kspace.t2) return 'Loading the image…';
            const { fov, matrix } = S;
            Plot.image(l.canvas.img, memo('fov', `${fov}/${matrix}`, () => acquire(fov, matrix)), matrix, { max: 1 });
            // the head is 206 mm long and 152 mm wide, the brain 175 mm long
            if (fov < 152) return '<strong>Wrap-around, and cut off at the sides.</strong> The front and the back of the head fold over each other. Along the frequency direction (here left-right) the image is cut off instead.';
            if (fov < 176) return '<strong>Wrap-around.</strong> The gap between samples is too large for this head, so its front and back fold over each other.';
            if (fov < 206) return '<strong>Wrap-around begins.</strong> The head is 206 mm long. The scalp of the forehead and of the back of the head already appears on the opposite side.';
            if (fov / matrix > 3) return say`<strong>Coarse pixels.</strong> Only the centre of k-space is sampled, so pixels are ${(fov / matrix).toFixed(1)} mm wide.`;
            return say`<strong>The head fits, pixels are ${(fov / matrix).toFixed(1)} mm.</strong> Shrink the FOV to see it wrap, or the matrix to see it blur.`;
        }
    },
    {
        id: 'regions', nav: 'Centre & edge',
        question: 'What lives in the centre, and what at the edge?',
        lead: 'Keep only a part of k-space and look at the image. Then combine the centre of one scan with the edge of another.',
        predict: {
            q: 'The centre comes from a T2-weighted scan and all the rest from a T1-weighted scan. What does the image look like?',
            options: ['T1-weighted', 'T2-weighted', 'An even mix of both'],
            answer: 1,
            feedback: 'The centre carries the contrast. In TSE/FSE this is why the echo that fills the centre sets the "effective TE" of the image.'
        },
        controls: [
            {
                type: 'presets', label: 'Which part is used', items: [
                    { label: 'Centre only', set: { mode: 'centre' } }, { label: 'Edge only', set: { mode: 'edge' } }, { label: 'Everything', set: { mode: 'all' } },
                    { label: 'T2w centre + T1w edge', set: { mode: 't2in' } }, { label: 'T1w centre + T2w edge', set: { mode: 't1in' } }
                ]
            },
            { type: 'range', key: 'radius', label: 'Size of the centre', min: 2, max: 60, step: 1, fmt: v => say`${v}% of the way out` },
            { type: 'readout', html: s => say`The centre holds <strong>${(Math.PI / 4 * s.radius * s.radius / 100).toFixed(s.radius < 4 ? 2 : 1)}%</strong> of all samples` }
        ],
        explain: `
            <p><b>Centre = contrast and signal, edge = detail.</b> Both parts cover the whole image; they just carry different kinds of information.</p>
            <p><b>Where this is used.</b></p>
            <ul>
                <li><b>Contrast-enhanced MRA:</b> the centre is collected first, when arterial contrast peaks.</li>
                <li><b>TSE/FSE:</b> the echo placed at the centre decides the weighting.</li>
                <li><b>Keyhole and view sharing:</b> only the centre is refreshed at every time point.</li>
                <li><b>Motion</b> while the centre is collected does the most harm.</li>
            </ul>`,
        views: [{ id: 'k', title: 'k-space used' }, { id: 'img', title: 'Resulting image' }],
        plots: [],
        link: { label: 'Continue: Image quality →', href: 'index.html' },
        setup: l => redrawWhenReady(l, 'regions', () => kspace.t2 || buildKSpace()),
        draw(u, l) {
            if (!kspace.t2) return 'Loading the image…';
            const { mode, radius } = S, r = memo('regions', `${mode}/${radius}`, maskedImage);
            const { ctx, x, y, size } = Plot.image(l.canvas.k, r.map, M, { max: 0.8 });
            if (mode !== 'all') { ctx.strokeStyle = C.yellow; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2 * radius / 100, 0, 2 * Math.PI); ctx.stroke(); }
            Plot.image(l.canvas.img, mode === 'edge' ? r.img.map(Math.abs) : r.img, M, { max: mode === 'edge' ? clamp(6 / radius, 0.1, 0.5) : 1, smooth: true });
            // Below this radius the caption of the mode would not fit the picture
            if (radius < { centre: 10, edge: 18, t2in: 11, t1in: 16, all: 0 }[mode]) return '<strong>The centre is too small.</strong> Contrast information reaches beyond this circle, so the edge still carries part of it.';
            return {
                centre: '<strong>Centre only.</strong> Contrast is right, but the image is blurred.',
                edge: '<strong>Edge only.</strong> Sharp outlines, but hardly any contrast between larger areas (shown brighter).',
                all: '<strong>All of k-space.</strong> Contrast and detail together.',
                t2in: '<strong>T2w centre with T1w edge.</strong> CSF is bright: the centre decides the contrast.',
                t1in: radius <= 22 ? '<strong>T1w centre with T2w edge.</strong> The frontal horns are dark, although most of the samples are T2-weighted. Narrow CSF spaces count as detail and stay bright.' : '<strong>T1w centre with T2w edge.</strong> The ventricles are dark, although most of the samples are T2-weighted. The centre decides the contrast.'
            }[mode];
        }
    }
];

new Lesson({ steps, state: S });
