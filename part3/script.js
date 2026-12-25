/**
 * Part 3.2: Gradient Encoding
 *
 * Five steps that follow the pulse sequence: slice selection, frequency encoding, phase
 * encoding, filling k-space, and the inverse Fourier transform.
 * Reference: J Magn Reson Imaging 35:1038-1054 (2012), "Physics of MRI: A Primer".
 *
 * Conventions
 *   Phase of a voxel at (x, y): φ = 2π(kx·x + ky·y), k in cycles per field of view.
 *   Arrows start upright ("in step") and turn clockwise as φ grows, as in Part 1.
 *   Signal S(k) = Σ ρ·e^(−iφ), so its real part points up. Image ρ = (1/N²) Σ S·e^(+iφ).
 *   Colour = precession speed: blue slower, grey average, orange faster.
 */

const { C, curve } = Plot;
const GAMMA = 42.577;                  // Hz per mm and mT/m

const S = {
    gz: 10, T: 2, fc: 0, tbw: 4,                                                     // step 1: mT/m, ms, kHz
    tubes: 'two', gx: 5, bw: 32, n1: 64, noise1: 'off', lockFov: false, fov: 150,    // step 2: mT/m, kHz
    object: 'L', step: 3,                                                            // steps 3-5
    n: 16, sigma: 1, nex: 1, order: 'centre',                                      // steps 4 and 5
    seed: 1
};

// ===================== Slice selection (step 1) =====================

const Z = 60;                          // half of the length shown, mm

function sliceGeometry() {
    const slope = GAMMA * S.gz, bw = S.tbw / S.T;            // Hz/mm, kHz
    return { slope, bw, dz: 1000 * bw / slope, zc: 1000 * S.fc / slope };
}

/** Hann-windowed sinc, x = t/T from −0.5 to 0.5 */
function rfEnvelope(x) {
    if (Math.abs(x) > 0.5) return 0;
    const a = Math.PI * S.tbw * x;
    return (Math.abs(a) < 1e-9 ? 1 : Math.sin(a) / a) * 0.5 * (1 + Math.cos(2 * Math.PI * x));
}

/** Slice profile = |Fourier transform of the pulse| (small-tip approximation), f in kHz from the pulse centre */
function sliceProfile(f) {
    const table = memo('profile', S.tbw, () => {
        const n = 200, env = Array.from({ length: n }, (_, i) => rfEnvelope((i + 0.5) / n - 0.5));
        const area = env.reduce((a, b) => a + b, 0);
        return Array.from({ length: 1001 }, (_, j) => {            // f·T from 0 to 2·TBW
            const w = 2 * Math.PI * j / 500 * S.tbw;
            return Math.abs(env.reduce((sum, e, i) => sum + e * Math.cos(w * ((i + 0.5) / n - 0.5)), 0)) / area;
        });
    });
    const p = Math.abs(f) * S.T / S.tbw * 500, k = Math.floor(p);
    return k >= 1000 ? 0 : lerp(table[k], table[k + 1], p - k);
}

// ===================== Frequency encoding (step 2) =====================

const X_VIEW = 150;                    // half of the width shown, mm
const TUBES = {                        // [from, to (mm), signal per mm]
    two: [[-50, -30, 1], [20, 50, 0.6]],
    three: [[-58, -42, 1], [-12, 12, 0.5], [40, 52, 0.8]],
    wide: [[-30, 30, 1]],
    wider: [[-115, -85, 0.6], [-25, -5, 1], [90, 110, 0.8]]
};

/** FOV = BW/(γ̄·Gx), pixel = FOV/N, time per sample = 1/BW */
function readoutGeometry() {
    const slope = GAMMA * S.gx, fov = 1000 * S.bw / slope;
    return { slope, fov, dx: fov / S.n1, dk: 1 / fov, time: S.n1 / S.bw };       // Hz/mm, mm, mm, 1/mm, ms
}

/** Signal of one tube at k (cycles/mm): ∫ ρ·e^(−i2πkx) dx */
function tubeSignal([x0, x1, rho], k) {
    const a = 2 * Math.PI * k;
    if (Math.abs(a) < 1e-9) return { re: rho * (x1 - x0), im: 0 };
    return { re: rho * (Math.sin(a * x1) - Math.sin(a * x0)) / a, im: rho * (Math.cos(a * x1) - Math.cos(a * x0)) / a };
}
const tubesSignal = k => TUBES[S.tubes].reduce((s, t) => { const p = tubeSignal(t, k); return { re: s.re + p.re, im: s.im + p.im }; }, { re: 0, im: 0 });

/** Receiver noise per sample grows with √BW. At 32 kHz, 5 mT/m and N = 64 the profile has a noise SD of 0.06 or 0.15. */
function tubeNoise() {
    const fov = 32000 / (GAMMA * 5);
    return { off: 0, low: 0.06, high: 0.15 }[S.noise1] * fov / 8 * Math.sqrt(S.bw / 32);
}
/** SNR ∝ pixel size × √readout time, relative to the starting values */
const relativeSNR = g => g.dx / (32000 / (GAMMA * 5) / 64) * Math.sqrt(g.time / 2);

/** Samples of the readout, and the profile from the first `count` of them */
const readoutSamples = () => memo('samples', [S.tubes, S.gx, S.bw, S.n1, S.noise1, S.seed].join(), () => {
    const { dk } = readoutGeometry(), sd = tubeNoise(), z = gaussians(S.seed, 2 * S.n1);
    return Array.from({ length: S.n1 }, (_, i) => {
        const k = (i - S.n1 / 2) * dk, s = tubesSignal(k);
        return { k, re: s.re + sd * z[2 * i], im: s.im + sd * z[2 * i + 1] };
    });
});
function readoutProfile(samples, count) {
    const { dx, dk } = readoutGeometry();
    return Array.from({ length: S.n1 }, (_, m) => {
        const x = (m - S.n1 / 2) * dx;
        let re = 0, im = 0;
        for (let i = 0; i < count; i++) {
            const a = 2 * Math.PI * samples[i].k * x, c = Math.cos(a), s = Math.sin(a);
            re += samples[i].re * c - samples[i].im * s; im += samples[i].re * s + samples[i].im * c;
        }
        return { x, value: Math.hypot(re, im) * dk };
    });
}

// ===================== k-space of a small object (steps 3-5) =====================

const OBJECTS = [['L', 'Letter L'], ['dots', 'Two blocks'], ['point', 'Single voxel'], ['circle', 'Disc'], ['line', 'Vertical bar'], ['all', 'Every voxel the same']];

/** Signal per voxel, row by row from the top */
const density = n => memo('density', `${S.object}/${n}`, () => Float64Array.from({ length: n * n }, (_, i) => {
    const ix = i % n, iy = Math.floor(i / n), u = (ix + 0.5) / n, v = (iy + 0.5) / n;
    switch (S.object) {
        case 'L': return u > 0.2 && v > 0.15 && v < 0.82 && (u < 0.38 || (u < 0.75 && v > 0.7)) ? 1 : 0;
        case 'dots': return Math.abs(u - 0.3) < 0.12 && Math.abs(v - 0.3) < 0.12 ? 1 : Math.abs(u - 0.7) < 0.12 && Math.abs(v - 0.62) < 0.12 ? 0.5 : 0;
        case 'point': return ix === Math.round(0.62 * n) && iy === Math.round(0.3 * n) ? 1 : 0;
        case 'circle': return Math.hypot(u - 0.5, v - 0.5) < 0.32 ? 1 : 0;
        case 'line': return Math.abs(u - 0.5) < 0.1 && v > 0.1 && v < 0.9 ? 1 : 0;
        default: return 1;
    }
}));
const total = n => density(n).reduce((a, b) => a + b, 0);

/** Position of a voxel in fields of view: x to the right, y up, 0 in the middle */
const px = (ix, n) => (ix - (n - 1) / 2) / n;
const py = (iy, n) => ((n - 1) / 2 - iy) / n;
const voxelPhase = (kx, ky, i, n) => 2 * Math.PI * (kx * px(i % n, n) + ky * py(Math.floor(i / n), n));

function signal(kx, ky, n) {
    const rho = density(n);
    let re = 0, im = 0;
    for (let i = 0; i < n * n; i++) if (rho[i]) { const p = voxelPhase(kx, ky, i, n); re += rho[i] * Math.cos(p); im -= rho[i] * Math.sin(p); }
    return { re, im };
}

/** All n² samples in the order of the scan (ky from −n/2 up, kx along each line) */
const cleanKspace = () => memo('clean', `${S.object}/${S.n}`, () => Array.from({ length: S.n * S.n }, (_, i) => {
    const n = S.n, kx = i % n - n / 2, ky = Math.floor(i / n) - n / 2;
    return { kx, ky, ...signal(kx, ky, n) };
}));
/** Receiver noise of these samples for a noise level of 1: two numbers per sample */
const unitNoise = () => memo('noise', `${S.n}/${S.seed}`, () => gaussians(S.seed, 2 * S.n * S.n));
const kspace = () => memo('kspace', [S.object, S.n, S.sigma, S.nex, S.seed].join(), () => {
    const sd = noiseSD(), z = unitNoise();
    return cleanKspace().map((s, i) => ({ ...s, re: s.re + sd * z[2 * i], im: s.im + sd * z[2 * i + 1] }));
});
/** Noise per channel of each sample, after averaging */
const noiseSD = () => S.sigma / Math.sqrt(S.nex);

/** Order in which the inverse transform adds the samples; the sum does not depend on it */
const addOrder = () => memo('order', `${S.n}/${S.order}`, () => {
    const n = S.n, list = Array.from({ length: n * n }, (_, i) => i);
    if (S.order !== 'centre') return list;
    const r = i => Math.hypot(i % n - n / 2, Math.floor(i / n) - n / 2), a = i => Math.atan2(Math.floor(i / n) - n / 2, i % n - n / 2);
    return list.sort((i, j) => r(i) - r(j) || a(i) - a(j));
});

/** Sum of the first `count` stripe patterns (real part of the image). Object and noise are summed apart, so that
 *  the noise slider only scales one of them; going back in time subtracts the last patterns again. */
let partial = { key: '' };
function sumPatterns(count) {
    const n = S.n, all = n * n, key = [S.object, n, S.seed, S.order].join(), samples = cleanKspace(), z = unitNoise(), order = addOrder();
    if (partial.key !== key) partial = { key, count: 0, object: new Float64Array(all), noise: new Float64Array(all) };
    while (partial.count !== count) {
        const add = partial.count < count ? 1 : -1, j = order[add > 0 ? partial.count : partial.count - 1], s = samples[j];
        for (let i = 0; i < all; i++) {
            const p = voxelPhase(s.kx, s.ky, i, n), c = add * Math.cos(p) / all, d = add * Math.sin(p) / all;
            partial.object[i] += s.re * c - s.im * d;
            partial.noise[i] += z[2 * j] * c - z[2 * j + 1] * d;
        }
        partial.count += add;
    }
    const sd = noiseSD();
    return partial.object.map((v, i) => v + sd * partial.noise[i]);
}

// ===================== Helpers =====================

/** Last result per name; computed again when the key changes */
const cache = {};
function memo(name, key, make) {
    if (!cache[name] || cache[name].key !== key) cache[name] = { key, value: make() };
    return cache[name].value;
}

/** Standard normal numbers; the same seed gives the same noise */
function gaussians(seed, count) {
    let s = seed * 7919 + 13;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) rnd();
    return Array.from({ length: count }, () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd()));
}

const signed = (v, digits = 0) => (Math.abs(v) < 0.5 * 10 ** -digits ? '0' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(digits));
const num = v => String(v).replace('-', '−');
const mm = v => `${v.toFixed(v < 1 ? 2 : v < 10 ? 1 : 0)} mm`;
/** Colour of position x (−0.5 … 0.5 of the field of view) while a gradient is on */
const xColor = x => Plot.speed(clamp(0.5 + x));

/** Changing a setting before the first run shows the finished state */
const showResult = (key, l) => { if (key !== 'speed' && key !== 'order' && l.runState === 'idle') { l.u = 1; l.setRunState('done'); } };

/** Trapezoid between a and b with height v */
const lobe = (t, a, b, v, ramp = 0.18) => v * clamp(Math.min(t - a, b - t) / ramp);

/** Pulse sequence: one row per lane, a cursor at the present time */
function drawSequence(canvas, { T, label, ticks, lanes, now }) {
    const gap = 2.5, base = i => gap * (lanes.length - 1 - i);
    Plot.draw(canvas, {
        x: { min: 0, max: T, label, ticks }, y: { min: -1.2, max: base(0) + 1.2, hideTicks: true, ticks: lanes.map((_, i) => base(i)) },
        leftPad: 58, legend: false, hover: false,
        series: lanes.flatMap(({ color, f, ghosts = [], fill = true, points = 400 }, i) => [
            ...ghosts.map(g => ({ color, width: 1, alpha: 0.28, ...curve(t => base(i) + g(t), 0, T, points) })),
            { color, width: 2, fill, base: base(i), ...curve(t => base(i) + f(t), 0, T, points) }
        ]),
        vlines: now === undefined ? [] : [{ x: now, color: C.ink }],
        after(ctx, { X, Y }) {
            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
            lanes.forEach(({ name, color }, i) => { ctx.fillStyle = color; ctx.fillText(say(name), 52, Y(base(i))); });
            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillStyle = C.muted;
            lanes.forEach(({ zoom = 1 }, i) => { if (zoom >= 1.5) ctx.fillText(say`shown ×${Math.round(zoom)}`, X(0) + 6, Y(base(i)) - 3); });
        }
    });
}

/** Square area in the middle of a canvas, with room for labels */
function square(canvas, pad = { l: 36, r: 14, t: 8, b: 26 }) {
    const { ctx, w, h } = Plot.prepare(canvas), size = Math.max(20, Math.min(w - pad.l - pad.r, h - pad.t - pad.b));
    ctx.font = `12px ${Plot.FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    return { ctx, w, h, size, x: pad.l + (w - pad.l - pad.r - size) / 2, y: pad.t + (h - pad.t - pad.b - size) / 2 };
}
const text = (ctx, s, x, y, color = C.muted, align = 'center') => { ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(say(s), x, y); };

/** Phase as a moon: full = in step, new moon = half a turn away */
function moon(ctx, x, y, r, phase, alpha = 1) {
    const c = Math.cos(phase), right = Math.sin(phase) >= 0;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#29324a'; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = '#eef2f8'; ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !right);
    ctx.ellipse(x, y, Math.abs(c) * r, r, 0, Math.PI / 2, -Math.PI / 2, right === c < 0);
    ctx.fill(); ctx.globalAlpha = 1;
}

/** Arrows added head to tail inside a circle that all of them would reach when in step.
 *  A weak sum can be enlarged by `zoom`; then the circle would lie outside the picture and is left out. */
function drawSum(canvas, parts, full, note, zoom = 1) {
    const { ctx, w, h } = Plot.prepare(canvas), R = Math.min(w * 0.42, (h - 40) / 2 - 6), cx = w / 2, cy = R + 14;
    if (R < 10) return;
    if (zoom === 1) {
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = C.muted; ctx.beginPath(); ctx.moveTo(cx, cy - R - 5); ctx.lineTo(cx, cy - R + 5); ctx.stroke();       // "in step"
    }
    let x = cx, y = cy, re = 0, im = 0;
    parts.forEach(p => {
        const nx = x - zoom * p.im / full * R, ny = y - zoom * p.re / full * R;       // real part up; e^(−iφ) turns clockwise
        Plot.arrow(ctx, x, y, nx, ny, p.color, parts.length > 8 ? 1.5 : 3);
        x = nx; y = ny; re += p.re; im += p.im;
    });
    Plot.arrow(ctx, cx, cy, x, y, '#ffffff', 5);
    ctx.fillStyle = C.ink; ctx.textBaseline = 'middle';
    Plot.fitText(ctx, say(note(Math.hypot(re, im) / full)), cx, Math.min(h - 12, cy + R + 20));
}

/** Grey-scale map of k-space (log scale), ky up. show(i) = brightness factor of sample i */
function drawKSpace(canvas, samples, show, mark) {
    const n = S.n, a = square(canvas), { ctx } = a, cell = a.size / n, top = Math.max(1, total(n));
    samples.forEach((s, i) => {
        const f = show(i), g = f ? Math.round(255 * Math.log10(1 + 100 * Math.min(1, Math.hypot(s.re, s.im) / top)) / Math.log10(101) * f) : 0;
        ctx.fillStyle = f ? `rgb(${g},${g},${g})` : '#18233a';
        ctx.fillRect(a.x + (i % n) * cell, a.y + (n - 1 - Math.floor(i / n)) * cell, cell - (n > 16 ? 0 : 0.7), cell - (n > 16 ? 0 : 0.7));
    });
    const at = i => [a.x + (i % n) * cell, a.y + (n - 1 - Math.floor(i / n)) * cell];
    text(ctx, 'kx →', a.x + a.size / 2, a.y + a.size + 14);
    text(ctx, 'ky ↑', a.x - 5, a.y + a.size / 2, C.muted, 'right');
    if (mark >= 0) { const [x, y] = at(mark); ctx.strokeStyle = C.yellow; ctx.lineWidth = 2.5; ctx.strokeRect(x - 1, y - 1, cell + 2, cell + 2); }
    return { ...a, cell, at };
}

/** A square image with a thin frame; `data` row by row from the top */
function drawImage(canvas, data, n, min, max) {
    const a = Plot.image(canvas, data, n, { min, max });
    a.ctx.strokeStyle = C.axis; a.ctx.lineWidth = 1; a.ctx.strokeRect(a.x, a.y, a.size, a.size);
    return a;
}

// ===================== Shared settings of steps 4 and 5 =====================

const OBJECT = { type: 'select', key: 'object', label: 'Object', options: OBJECTS };
const GRID = { type: 'select', key: 'n', label: 'Matrix', options: [[8, '8 × 8'], [16, '16 × 16'], [32, '32 × 32']] };
const NOISE = { type: 'range', key: 'sigma', label: 'Receiver noise per sample', min: 0, max: 3, step: 0.1, fmt: v => v === 0 ? 'off' : v.toFixed(1) };
const NEX = { type: 'presets', label: 'Averages (NEX)', items: [1, 2, 4, 8].map(nex => ({ label: `${nex}`, set: { nex } })) };
const NEW_NOISE = { type: 'button', id: 'seed', label: 'New noise', action: s => { s.seed++; } };

// ===================== Steps =====================

/** Step 3 in schematic time units: 90° pulse, Gy, Gx backwards, readout */
const PE = { n: 16, end: 10, rf: [0.2, 1.2], gy: [1.6, 3.6], pre: [4.1, 5.1], read: [5.6, 9.8] };
const inside = (t, [a, b]) => t >= a && t < b;

const steps = [
    {
        id: 'slice', nav: 'Slice selection',
        question: 'How do we excite only one slice?',
        lead: 'The RF pulse reaches the whole patient, but it tips only protons that precess at its own frequency. A gradient along the patient gives every position a different frequency. Now the pulse finds just one slice.',
        predict: {
            q: 'The gradient Gz becomes twice as strong, the RF pulse stays the same. What happens to the slice?',
            options: ['It becomes twice as thick', 'It becomes half as thick', 'It moves toward the head'],
            answer: 1,
            feedback: 'The line gets steeper, so the same band of frequencies fits into half the distance. A stronger gradient gives a thinner slice.'
        },
        run: 'Send the RF pulse', duration: 9000,
        controls: [
            { type: 'range', key: 'gz', label: 'Slice gradient Gz', min: 5, max: 40, step: 1, fmt: v => `${v} mT/m` },
            { type: 'range', key: 'T', label: 'Length of the RF pulse', min: 0.5, max: 6, step: 0.5, fmt: v => `${v} ms` },
            { type: 'range', key: 'fc', label: 'Frequency of the RF pulse', min: -15, max: 15, step: 0.5, fmt: v => v === 0 ? 'f₀' : `f₀ ${v > 0 ? '+' : '−'} ${Math.abs(v)} kHz` },
            { type: 'readout', html: () => { const g = sliceGeometry(); return say`Slice: <strong>${mm(g.dz)}</strong> thick, centre at <strong>${signed(g.zc)} mm</strong><br>Bandwidth of the pulse: <strong>${g.bw.toFixed(1)} kHz</strong>`; } }
        ],
        advanced: [{ type: 'range', key: 'tbw', label: 'Time × bandwidth (more = more lobes)', min: 2, max: 10, step: 1 }],
        explain: `
            <p><b>Thickness.</b> Δz = BW / (γ̄·Gz). A thinner slice needs a stronger gradient or a longer pulse, because a longer pulse has a narrower bandwidth (BW).</p>
            <p><b>Position.</b> z = Δf / (γ̄·Gz). To move the slice, the scanner changes the frequency of the pulse. The patient and the table stay where they are.</p>
            <p><b>Shape.</b> The slice profile is roughly the Fourier transform of the RF pulse. An endless sinc pulse would give a perfectly rectangular slice. A real pulse is cut short, so the edges are rounded. More lobes give sharper edges, but the pulse needs more power or more time.</p>
            <p><b>The second gradient lobe.</b> While the pulse is on, Gz also spreads the phase across the thickness of the slice. The short reversed lobe undoes this. Without it the slice would cancel its own signal.</p>
            <p><b>Try this.</b> Double Gz, then halve the pulse length: the slice is back to where it was. Under More controls set time × bandwidth to 2 and look at the edges of the profile.</p>
            <p>The frequencies are shown as differences from f₀ (63.9 MHz at 1.5 T). The picture shows how far the protons tip, not the phase. Based on: J Magn Reson Imaging 35:1038-1054 (2012).</p>`,
        views: [{ id: 'freq', title: 'Frequency along the patient' }],
        plots: [{ id: 'seq', title: 'Pulse sequence' }, { id: 'profile', title: 'Slice profile', sub: 'Fourier transform of the pulse' }],
        change: showResult,
        draw(u, l) {
            const g = sliceGeometry(), t0 = 0.6, tEnd = t0 + S.T, tAll = Math.min(10, tEnd + S.T / 2 + 0.6);
            const t = u < 0.05 ? (t0 - 0.2) * phase(u, 0, 0.05) : u < 0.25 ? lerp(t0 - 0.2, t0, phase(u, 0.05, 0.25)) : u < 0.8 ? lerp(t0, tEnd, phase(u, 0.25, 0.8)) : lerp(tEnd, tAll, phase(u, 0.8, 1));
            const on = phase(t, t0 - 0.2, t0 - 0.02);                // slope of the line, together with the ramp of Gz
            const pulse = memo('area', S.tbw, () => { let sum = 0; return Array.from({ length: 201 }, (_, i) => sum += i ? rfEnvelope((i - 0.5) / 200 - 0.5) : 0).map((v, _, all) => v / all[200]); });
            const tipped = clamp(pulse[Math.round(200 * phase(t, t0, tEnd))]), edges = [g.zc - g.dz / 2, g.zc + g.dz / 2];
            const visible = edges[1] > -Z && edges[0] < Z;
            Plot.draw(l.canvas.freq, {
                x: { min: -Z, max: Z, label: 'Position along the patient z (mm)' }, y: { min: -26, max: 26, label: 'Frequency − f₀ (kHz)', ticks: [-20, -10, 0, 10, 20] },
                leftPad: 58, legend: false, hover: false, bottomPad: 74,
                hbands: [{ y0: S.fc - g.bw / 2, y1: S.fc + g.bw / 2, color: C.orange, label: say`RF pulse: ${g.bw.toFixed(1)} kHz wide` }],
                bands: on >= 1 && visible ? [{ x0: Math.max(-Z, edges[0]), x1: Math.min(Z, edges[1]), color: C.green, label: say`slice ${mm(g.dz)}` }] : [{ x0: 0, x1: 0, label: ' ' }],       // keeps the row of the label free
                series: [{ name: 'Precession frequency', color: '#ffffff', width: on ? 3 : 1.5, ...curve(z => on * g.slope * z / 1000, -Z, Z, 200) }],
                after(ctx, { X, m, ph, h }) { drawPatient(ctx, X, m.l, g.zc, m.t + ph + 38, h - 4, z => (on < 1 ? 0 : sliceProfile(g.slope * z / 1000 - S.fc)) * tipped); }
            });
            const strength = S.gz / 40, back = S.T / 2 + 0.2;
            drawSequence(l.canvas.seq, {
                T: 10, label: 'Time (ms)', now: u > 0 ? t : undefined,
                lanes: [
                    { name: 'RF', color: C.orange, f: x => rfEnvelope((x - t0) / S.T - 0.5), points: 900 },
                    { name: 'Gz', color: C.green, f: x => lobe(x, t0 - 0.2, tEnd + 0.2, strength) - lobe(x, tEnd + 0.2, tEnd + 0.2 + back, strength) }
                ]
            });
            const F = [10, 20, 60].find(v => v >= g.dz * 0.95) || 100, half = Math.min(F, g.dz / 2);
            Plot.draw(l.canvas.profile, {
                x: { min: -F, max: F, label: 'Distance from the centre of the slice (mm)', short: 'Distance (mm)' }, y: { min: 0, max: 1.15, label: 'Tipping', ticks: [0, 0.5, 1] },
                series: [
                    { name: 'This pulse', color: C.green, width: 2.5, fill: true, ...curve(z => sliceProfile(g.slope * z / 1000), -F, F, 400) },
                    { name: 'Ideal slice', color: C.muted, width: 1.5, dash: [5, 4], xs: [-F, -half, -half, half, half, F], ys: [0, 0, 1, 1, 0, 0] }
                ]
            });
            const time = u === 0 ? '' : `${t.toFixed(1)} ms`;
            if (on === 0) return ['<strong>No gradient yet.</strong> The line is flat: all protons precess at the same frequency. A pulse at f₀ would now tip the whole patient.', time];
            if (on < 1) return ['<strong>Gradient on.</strong> The field now rises evenly along the patient, and so does the precession frequency.', time];
            if (!visible) return ['<strong>The slice lies outside this view.</strong> No position shown here has the frequency of the pulse.', time];
            if (t < tEnd) return ['<strong>RF pulse.</strong> Only where the line crosses the orange band do the frequencies match. There the protons tip, everywhere else they stay upright.', time];
            if (u < 1) return ['<strong>Gz is reversed for a moment.</strong> This brings the protons of the slice back in step. The line above still shows the slope during the pulse.', time];
            return [say`<strong>One slice of ${mm(g.dz)} is excited.</strong> Its thickness is the bandwidth divided by the slope of the line during the pulse. Only this slice can now give a signal.`, time];
        }
    },
    {
        id: 'frequency', nav: 'Frequency encoding',
        question: 'How does one signal tell left from right?',
        lead: 'While the signal is read, a gradient along x is on. Protons on the right precess faster than those on the left. The coil hears all of them at once, and the Fourier transform sorts them by frequency.',
        predict: {
            q: 'Two tubes lie side by side and the readout gradient is on. What does the spectrum of the signal look like?',
            options: ['One peak, because there is only one signal', 'Two peaks, one for each tube', 'A random pattern'],
            answer: 1,
            feedback: 'With the gradient on, frequency means position. The spectrum is a picture of the object along x.'
        },
        run: 'Read the signal', duration: 11000,
        controls: [
            { type: 'presets', label: 'Object', items: [['two', 'Two tubes'], ['three', 'Three tubes'], ['wide', 'One block'], ['wider', 'Wider than the FOV']].map(([tubes, label]) => ({ label, set: { tubes } })) },
            { type: 'range', key: 'gx', label: 'Readout gradient Gx', min: 1, max: 20, step: 0.5, fmt: v => `${+v.toFixed(1)} mT/m` },
            { type: 'readout', html: () => { const g = readoutGeometry(); return say`Field of view: <strong>${mm(g.fov)}</strong> · pixel: <strong>${mm(g.dx)}</strong><br>Readout: <strong>${g.time.toFixed(1)} ms</strong>`; } }
        ],
        advanced: [
            { type: 'range', key: 'bw', label: 'Receiver bandwidth', min: 8, max: 100, step: 1, fmt: v => `${Math.round(v)} kHz` },
            { type: 'check', key: 'lockFov', label: 'Keep the field of view (Gx and bandwidth change together)' },
            { type: 'select', key: 'n1', label: 'Number of samples', options: [[16, '16'], [32, '32'], [64, '64'], [128, '128']] },
            { type: 'select', key: 'noise1', label: 'Receiver noise', options: [['off', 'off'], ['low', 'low'], ['high', 'high']] },
            NEW_NOISE,
            { type: 'readout', html: () => say`SNR compared with the starting settings: <strong>${relativeSNR(readoutGeometry()).toFixed(2)}×</strong>` }
        ],
        explain: `
            <p><b>Frequency is position.</b> f = γ̄·Gx·x. The Fourier transform turns the list of frequencies back into a list of positions.</p>
            <p><b>Why the echo is in the middle.</b> A short reversed gradient first spreads the arrows. The readout gradient then brings them back together and spreads them again. This is the gradient echo of Part 1.</p>
            <p><b>Field of view.</b> FOV = BW / (γ̄·Gx). Tissue outside it has frequencies beyond the receiver bandwidth and wraps to the other side. Choose <b>Wider than the FOV</b> to see this, then lower Gx. This receiver has no filter. A real scanner samples faster along the readout and filters out what lies outside, so there the image is only cut off. In practice wrap-around appears along the phase-encoding direction (4.1).</p>
            <p><b>Pixel size.</b> Δx = FOV / N. More samples mean a longer readout and finer detail.</p>
            <p><b>A common misconception:</b> more bandwidth gives more resolution. It does not. At the same FOV and matrix it shortens the readout, so there is less time to average the noise (SNR falls with √BW). In return, chemical shift and distortion get smaller.</p>
            <p><b>Try this.</b> Turn the noise on, tick <b>Keep the field of view</b> and lower the bandwidth: the noise floor drops.</p>
            <p>As in Part 1, the arrows are drawn in the rotating frame. The receiver has two channels, which look at the white arrow from two sides: the real part shows how far it points up, the imaginary part how far it points sideways. Relaxation is left out here. The animation slows down around the echo; the gradient and the precession speeds stay the same.</p>`,
        views: [{ id: 'object', title: 'The object while the gradient is on', cls: 'wide' }, { id: 'sum', title: 'What the coil receives', sub: 'all tubes added up' }],
        plots: [{ id: 'signal', title: 'Received signal' }, { id: 'spec', title: 'Its Fourier transform', sub: '= the object along x' }],
        change(key, l) {
            if (key === 'lockFov') S.fov = readoutGeometry().fov;
            if (key === 'bw' && S.lockFov) { S.gx = clamp(1000 * S.bw / (GAMMA * S.fov), 1, 20); S.bw = GAMMA * S.gx * S.fov / 1000; }
            if (key === 'gx' && S.lockFov) { S.bw = clamp(GAMMA * S.gx * S.fov / 1000, 8, 100); S.gx = 1000 * S.bw / (GAMMA * S.fov); }
            showResult(key, l);
        },
        draw(u, l) {
            const g = readoutGeometry(), tubes = TUBES[S.tubes], w = 2 * u - 1, t = (0.35 * w + 0.65 * w ** 3) * g.time / 2, k = g.slope * t / 1000;       // ms (slower around the echo), cycles/mm
            const full = tubes.reduce((sum, [a, b, rho]) => sum + rho * (b - a), 0), color = ([a, b]) => xColor((a + b) / 2 / (2 * X_VIEW) * 1.6);
            drawTubes(l.canvas.object, tubes, k, g);
            drawSum(l.canvas.sum, tubes.map(tube => ({ ...tubeSignal(tube, k), color: color(tube) })), full, v => say`Signal = ${Math.round(100 * v)}%`);
            const samples = readoutSamples(), count = u >= 1 ? S.n1 : Math.floor((t / g.time + 0.5) * S.n1 + 1e-9), half = g.time / 2, at = x => tubesSignal(g.slope * x / 1000);
            const seen = samples.slice(0, count), detail = Math.min(1200, 12 * S.n1);
            Plot.draw(l.canvas.signal, {
                x: { min: -half, max: half, label: 'Time (ms), 0 = echo', short: 'Time (ms)' }, y: { min: -1.05, max: 1.05, label: 'Signal', ticks: [-1, 0, 1] },
                series: [
                    { name: 'Imaginary part', color: C.violet, width: 1.3, alpha: 0.8, ...curve(x => at(x).im / full, -half, Math.max(-half + 1e-6, t), detail) },
                    { name: 'Real part', color: '#ffffff', width: 2.2, ...curve(x => at(x).re / full, -half, Math.max(-half + 1e-6, t), detail) },
                    { name: 'Samples', color: C.yellow, dots: true, dotR: S.n1 > 64 ? 2 : 3, xs: seen.map(s => s.k / g.slope * 1000), ys: seen.map(s => clamp(s.re / full, -1.05, 1.05)) }
                ]
            });
            const profile = readoutProfile(samples, count), xs = [], ys = [];
            profile.forEach(p => { if (Math.abs(p.x) < X_VIEW + g.dx) { xs.push(p.x - g.dx / 2, p.x + g.dx / 2); ys.push(p.value, p.value); } });
            const edge = [-X_VIEW], high = [0], top = Math.max(1.2, Math.max(...ys) * 1.05);
            tubes.forEach(([a, b, rho]) => { edge.push(a, a, b, b); high.push(0, rho, rho, 0); });
            edge.push(X_VIEW); high.push(0);
            Plot.draw(l.canvas.spec, {
                x: { min: -X_VIEW, max: X_VIEW, label: say`Position x (mm), ${g.slope.toFixed(0)} Hz per mm`, short: 'x (mm)', ticks: [-150, -100, -50, 0, 50, 100, 150] },
                y: { min: 0, max: top, label: 'Amount', ticks: top > 3 ? [0, 1] : [0, 0.5, 1] },
                series: [
                    { name: 'Calculated from the samples', color: C.yellow, width: 2, fill: true, xs, ys },
                    { name: 'True object', color: C.ink, width: 1.5, dash: [5, 4], xs: edge, ys: high }
                ],
                vlines: g.fov / 2 < X_VIEW ? [{ x: -g.fov / 2, color: C.muted, label: g.fov < 45 ? '' : 'FOV' }, { x: g.fov / 2, color: C.muted, label: 'FOV' }] : []
            });
            const time = u === 0 ? '' : `${signed(t, 2)} ms`, wraps = tubes.some(([a, b]) => a < -g.fov / 2 || b > g.fov / 2);
            if (u === 0) return ['<strong>Ready to read.</strong> A short reversed gradient has already spread the arrows. The readout gradient will now bring them back together.', time];
            const strong = Math.abs(k) * (tubes[tubes.length - 1][1] - tubes[0][0]) < 0.3;       // less than 0.3 turns between the outermost arrows
            if (u < 0.5 && !strong) return ['<strong>The gradient is on.</strong> The faster arrows on the right turn clockwise, the slower ones on the left turn the other way. They are coming back together.', time];
            if (strong) return ['<strong>Echo.</strong> For a moment all arrows point the same way and the signal is largest.', time];
            if (u < 1) return ['<strong>Spreading again.</strong> Every new sample makes the Fourier transform sharper.', time];
            if (wraps) return ['<strong>Wrap-around.</strong> Tissue outside the field of view appears on the opposite side. Real scanners filter it out in this direction (see Explain more).', time];
            return ['<strong>Done.</strong> The spectrum shows how much of the object lies at each position x. Everything above and below is added together; the next step separates it.', time];
        }
    },
    {
        id: 'phase', nav: 'Phase encoding',
        question: 'And up and down? Frequency is already taken.',
        lead: 'Before the readout, a second gradient (Gy) is on for a short time. While it is on, the upper rows run faster. Then it is switched off. All rows run at the same speed again, but the upper rows keep their head start.',
        predict: {
            q: 'Gy is switched off before the signal is read. What is left of it?',
            options: ['Nothing: all rows are the same again', 'Each row keeps its own phase', 'Each row keeps its own frequency'],
            answer: 1,
            feedback: 'After Gy all rows run equally fast, but they no longer point the same way. This fixed difference in phase is the phase encoding.'
        },
        run: 'Play the gradients', duration: 14000,
        controls: [
            { type: 'range', key: 'step', label: 'Phase-encoding step (strength of Gy)', min: -8, max: 7, step: 1, fmt: num },
            { type: 'readout', html: s => s.step === 0 ? 'Gy is off: all rows stay in step' : say`From bottom to top the phase makes <strong>${Math.abs(s.step)}</strong> full turns` }
        ],
        advanced: [OBJECT],
        explain: `
            <p><b>Why not a second frequency?</b> If both gradients were on during the readout, they would add up to one tilted gradient. Many positions would then share the same frequency.</p>
            <p><b>One step is not enough.</b> The coil measures only the sum of all rows. So the scan is repeated with a different strength of Gy each time: 16 rows need 16 steps. From step to step, each row turns by an amount that depends on its height. That is again a frequency, only sampled very slowly, once per TR.</p>
            <p><b>What this means for the scan time.</b> Every phase-encoding step costs one TR. More samples along the readout are almost free. This is why the phase direction is usually the shorter one, and why motion shows up as ghosts along it.</p>
            <p><b>Moons.</b> A full moon points the same way as at the start, a new moon points the opposite way. The bright and dark stripes are the pattern that this k-space point measures.</p>
            <p><b>About the picture.</b> In a real sequence Gy and the first part of Gx are played at the same time. Here they follow each other, so that you can see each effect alone. The rephasing lobe of Gz is left out.</p>`,
        views: [{ id: 'grid', title: 'Phase of every voxel', sub: 'full moon = in step', cls: 'wide' }, { id: 'k', title: 'Where we are in k-space' }],
        plots: [{ id: 'seq', title: 'Pulse sequence' }],
        draw(u, l) {
            const { n } = PE, t = PE.end * u, part = ([a, b]) => phase(t, a, b), max = total(n);
            const ky = S.step * part(PE.gy), kx = -n / 2 * part(PE.pre) + n * part(PE.read);
            const gy = inside(t, PE.gy) && u > 0 ? S.step / (n / 2) : 0, gx = inside(t, PE.pre) ? -1 : inside(t, PE.read) && u < 1 ? 1 : 0;
            drawMoons(l.canvas.grid, n, kx, ky, gx, gy);
            drawPath(l.canvas.k, n, kx, ky, part(PE.pre), part(PE.read));
            const echo = x => inside(x, PE.read) ? signal(-n / 2 + n * phase(x, ...PE.read), S.step, n).re / max : 0;
            const wave = memo('echo', `${S.object}/${S.step}`, () => {                 // drawn relative to its own peak: most lines are weak
                const { ys } = curve(echo, 0, PE.end, 600), top = Math.max(0.01, ...ys.map(Math.abs));
                return { ys: ys.map(v => 0.9 * v / top), zoom: 1 / top };
            });
            drawSequence(l.canvas.seq, {
                T: PE.end, label: 'Time (schematic)', ticks: [], now: u > 0 ? t : undefined,
                lanes: [
                    { name: 'RF', color: C.orange, f: x => inside(x, PE.rf) ? Math.cos(Math.PI * (phase(x, ...PE.rf) - 0.5)) * Math.sin(6 * Math.PI * (phase(x, ...PE.rf) - 0.5) + 1e-9) / (6 * Math.PI * (phase(x, ...PE.rf) - 0.5) + 1e-9) : 0, points: 600 },
                    { name: 'Gy', color: C.aqua, f: x => lobe(x, ...PE.gy, S.step / 8), ghosts: [-8, -6, -4, -2, 2, 4, 6].map(s => x => lobe(x, ...PE.gy, s / 8)) },
                    { name: 'Gx', color: C.violet, f: x => lobe(x, ...PE.read, 0.5) - lobe(x, ...PE.pre, 1) },
                    { name: 'Signal', color: '#ffffff', fill: false, zoom: wave.zoom, f: x => wave.ys[Math.round(x / PE.end * 600)], points: 600 }
                ]
            });
            const label = t < PE.gy[0] ? '' : `ky = ${num(+ky.toFixed(1))}`;
            if (u === 0) return ['<strong>Before the pulse sequence.</strong> The slice is about to be excited.', label];
            if (t < PE.gy[0]) return ['<strong>After the 90° pulse</strong> all voxels are in step: every moon is full.', label];
            if (t < PE.gy[1]) return S.step === 0 ? ['<strong>Step 0:</strong> Gy stays off, so no row gets a head start.', label]
                : [S.step > 0 ? '<strong>Gy is on.</strong> The upper rows run faster, the lower rows slower. Stripes appear, one above the other.' : '<strong>Gy is on, reversed.</strong> Now the lower rows run faster and the upper rows slower. Stripes appear, one above the other.', label];
            if (t < PE.pre[0]) return S.step === 0 ? ['<strong>Nothing has changed.</strong> All rows are still in step.', label]
                : Math.abs(S.step) === n / 2 ? ['<strong>Gy is off, the pattern stays.</strong> Neighbouring rows are half a turn apart: moons lit from the left and from the right alternate. This is the finest pattern.', label]
                : ['<strong>Gy is off.</strong> All rows run equally fast again, but the stripes stay. This is the phase encoding.', label];
            if (t < PE.read[0]) return [S.step === 0 ? '<strong>Gx, reversed.</strong> It spreads the columns, to be ready for the readout. Upright stripes appear.' : '<strong>Gx, reversed.</strong> It spreads the columns, to be ready for the readout. The stripes tilt.', label];
            if (u < 1) return ['<strong>Readout.</strong> Gx turns the columns at different speeds while the coil listens. The vertical phase stays the same all the time.', label];
            return [say`<strong>One line of k-space is done:</strong> ky = ${num(S.step)}. For the next line the sequence starts again with another strength of Gy.`, label];
        }
    },
    {
        id: 'fill', nav: 'Fill k-space',
        question: 'How many measurements does an image need?',
        lead: 'The coil never sees single voxels, only their sum. At every moment this sum is one number, and it is stored as one point of k-space. One readout fills one line. Then the next phase-encoding step follows.',
        predict: {
            q: 'An image has 16 × 16 pixels. How often must the sequence be repeated?',
            options: ['Once', '16 times', '256 times'],
            answer: 1,
            feedback: 'One readout delivers a whole line of 16 samples. The number of phase-encoding steps sets the scan time: TR × steps × averages.'
        },
        run: 'Start the scan', duration: 18000,
        controls: [OBJECT, { type: 'readout', html: () => { const c = scanCount(lesson ? lesson.u : 0), n = S.n; return say`Samples: <strong>${c}</strong> of ${n * n} · readouts finished: <strong>${Math.floor(c / n)}</strong> of ${n}`; } }],
        advanced: [GRID],
        explain: `
            <p><b>Every sample contains every voxel.</b> A point of k-space is not a pixel. It says how well the object matches one stripe pattern.</p>
            <p><b>Why the centre is bright.</b> At kx = 0, ky = 0 the effects of the gradients cancel out (this is the echo), so all arrows line up and the sum is largest. Farther out the arrows point in many directions and nearly cancel.</p>
            <p><b>Scan time</b> = TR × phase-encoding steps × averages. With a TR of 500 ms, 256 steps take about 2 minutes.</p>
            <p><b>Try this.</b> Choose <b>Single voxel</b>: every point of k-space is equally bright, only the phase differs. A single point contains all stripe patterns.</p>
            <p>The scan starts slowly and then speeds up. k-space is shown on a logarithmic scale.</p>`,
        views: [{ id: 'voxels', title: '1. Each voxel has its own phase', cls: 'large' }, { id: 'sum', title: '2. The coil adds them up' }, { id: 'k', title: '3. One sample in k-space' }],
        plots: [{ id: 'seq', title: 'Pulse sequence', sub: 'Gy changes from line to line' }, { id: 'line', title: 'Signal of this readout', sub: 'the scale changes from line to line' }],
        draw(u, l) {
            const n = S.n, count = scanCount(u), i = Math.max(0, count - 1), samples = cleanKspace(), { kx, ky } = samples[i], rho = density(n), full = total(n), line = Math.floor(i / n);
            const a = square(l.canvas.voxels), cell = a.size / n, parts = [];
            for (let v = 0; v < n * n; v++) {
                const x = a.x + (v % n + 0.5) * cell, y = a.y + (Math.floor(v / n) + 0.5) * cell;
                a.ctx.fillStyle = rho[v] ? `rgba(163, 177, 198, ${0.1 + 0.14 * rho[v]})` : '#101a30';
                a.ctx.fillRect(x - cell / 2, y - cell / 2, cell - 0.7, cell - 0.7);
                if (!rho[v]) continue;
                const p = count ? voxelPhase(kx, ky, v, n) : 0, color = xColor(px(v % n, n));
                const len = cell * 0.46 * (0.4 + 0.6 * rho[v]);
                Plot.arrow(a.ctx, x - Math.sin(p) * len, y + Math.cos(p) * len, x + Math.sin(p) * len, y - Math.cos(p) * len, color, n > 16 ? 1.2 : 2);
                parts.push({ re: rho[v] * Math.cos(p), im: -rho[v] * Math.sin(p), color });
            }
            text(a.ctx, 'x: frequency encoding →', a.x + a.size / 2, a.y + a.size + 14);
            const zoom = count ? sumZoom(n, line) : 1, percent = v => v < 0.1 ? (100 * v).toFixed(1) : Math.round(100 * v);
            drawSum(l.canvas.sum, parts, full, v => !count ? 'All in step' : zoom > 1 ? say`Signal = ${percent(v)}% (shown ×${zoom})` : say`Signal = ${percent(v)}%`, zoom);
            const k = drawKSpace(l.canvas.k, samples, j => j < count ? 1 : 0, count ? i : -1);
            if (count) { k.ctx.strokeStyle = C.yellow; k.ctx.lineWidth = 1; k.ctx.globalAlpha = 0.7; k.ctx.strokeRect(k.x, k.at(line * n)[1], k.size, k.cell); k.ctx.globalAlpha = 1; }

            const smooth = signalLine(n, line), peak = Math.max(0.01 * full, ...smooth.map(q => Math.abs(q.re)));       // the echo is drawn relative to its own peak
            const step = ky / (n / 2), T = 10, read = [4.6, 9.4];
            drawSequence(l.canvas.seq, {
                T, label: 'Time within one TR (schematic)', ticks: [], now: count ? lerp(...read, (kx + n / 2 + 0.5) / n) : undefined,
                lanes: [
                    { name: 'RF', color: C.orange, f: x => { const p = phase(x, 0.5, 1.9) - 0.5; return Math.abs(p) >= 0.5 ? 0 : Math.cos(Math.PI * p) * Math.sin(6 * Math.PI * p + 1e-9) / (6 * Math.PI * p + 1e-9); }, points: 600 },
                    { name: 'Gz', color: C.green, f: x => lobe(x, 0.3, 2.1, 0.8) - lobe(x, 2.1, 3, 0.8) },
                    { name: 'Gy', color: C.aqua, f: x => lobe(x, 2.3, 3.9, count ? step : 0), ghosts: [-1, -0.75, -0.5, -0.25, 0.25, 0.5, 0.75].map(v => x => lobe(x, 2.3, 3.9, v)) },
                    { name: 'Gx', color: C.violet, f: x => lobe(x, ...read, 0.6) - lobe(x, 2.3, 3.9, 0.9) },
                    { name: 'Signal', color: '#ffffff', fill: false, zoom: count ? full / peak : 1, points: 500, f: x => count && inside(x, read) ? 0.9 * smooth[Math.round(phase(x, ...read) * 200)].re / peak : 0 }
                ]
            });
            const got = count ? samples.slice(line * n, i + 1) : [], xs = Array.from({ length: 201 }, (_, j) => -n / 2 + j / 200 * (n - 1));
            const height = 110 * Math.max(...smooth.map(q => Math.hypot(q.re, q.im))) / full, lim = [10, 20, 50].find(v => v >= height) || 120;
            Plot.draw(l.canvas.line, {
                x: { min: -n / 2, max: n / 2 - 1, label: 'kx (= time during the readout)', short: 'kx' }, y: { min: -lim, max: lim, label: 'Signal (%)', ticks: lim > 100 ? [-100, 0, 100] : [-lim, 0, lim] },
                series: [
                    { name: 'Imaginary part', color: C.violet, width: 1.3, alpha: 0.7, xs, ys: smooth.map(q => 100 * q.im / full) },
                    { name: 'Real part', color: '#ffffff', width: 2, alpha: 0.7, xs, ys: smooth.map(q => 100 * q.re / full) },
                    { name: 'Samples', color: C.yellow, dots: true, dotR: n > 16 ? 2.5 : 4, xs: got.map(q => q.kx), ys: got.map(q => 100 * q.re / full) }
                ]
            });
            const where = count ? `kx ${num(kx)}, ky ${num(ky)}` : '';
            if (!count) return ['<strong>Before the scan</strong> k-space is empty. Every arrow is one voxel that contains tissue.', where];
            if (count < n) return [say`<strong>First line, sample ${count}.</strong> Gy and Gx have turned the arrows to this pattern. The coil adds them up, and the sum goes into one cell.`, where];
            if (count === n) return ['<strong>First line complete.</strong> The magnetization is excited again, and Gy gets its next strength.', where];
            if (count < n * n) return [Math.abs(ky) < n / 8 && S.object !== 'point' ? '<strong>Central lines.</strong> The closer to the centre of k-space, the less the arrows differ. At the centre they all point the same way, and the sum is largest.' : '<strong>Line by line.</strong> Each repetition brings a new strength of Gy and fills one more line.', where];
            return [say`<strong>k-space is full:</strong> ${n} repetitions with ${n} samples each. It does not look like the object, but it contains everything needed for the image.`, where];
        }
    },
    {
        id: 'image', nav: 'k-space to image',
        question: 'How do these numbers become a picture?',
        lead: 'Each value in k-space tells how strongly one stripe pattern is contained in the object, and where its stripes lie. Draw all these patterns with the right strength and add them up. This is the inverse Fourier transform.',
        predict: {
            q: 'The receiver adds a little noise to every sample of k-space. Where does it show up in the image?',
            options: ['Only where there is tissue', 'Evenly everywhere, even in the air', 'Only at the edges'],
            answer: 1,
            feedback: 'Every sample becomes a stripe pattern across the whole image, so its noise is spread over all pixels. That is why SNR is measured against the air around the patient.'
        },
        run: 'Add the patterns', duration: 16000,
        controls: [
            NOISE, NEX,
            { type: 'readout', html: () => { const snr = snrOf(); return snr === Infinity ? 'No noise: the image is exact' : say`Expected SNR of the finished image: <strong>${snr.toFixed(0)}</strong>`; } }
        ],
        advanced: [OBJECT, GRID, { type: 'presets', id: 'order', label: 'Order of adding', items: [{ label: 'centre first', set: { order: 'centre' } }, { label: 'line by line', set: { order: 'scan' } }] }, NEW_NOISE],
        explain: `
            <p><b>In a formula.</b> ρ(x, y) = (1/N²) · Σ S(kx, ky) · e<sup>+i2π(kx·x + ky·y)</sup>. Each term is one stripe pattern.</p>
            <p><b>Coarse and fine.</b> Points near the centre of k-space are coarse stripes: they give shape and contrast. Points far out are fine stripes: they give edges and detail.</p>
            <p><b>The order does not matter</b> for the final image, because a sum does not depend on order. A scanner calculates it all at once with a fast Fourier transform (FFT). Choose <b>line by line</b> under More controls to compare.</p>
            <p><b>Averages.</b> SNR grows with √NEX: four averages double it, but the scan takes four times as long. In this model SNR = N · √NEX / σ for a voxel of signal 1. The signal per voxel stays the same when the matrix changes; in a real scan smaller voxels give less signal (Part 4).</p>
            <p><b>A common misconception:</b> a point of k-space is a pixel. Each sample contains signal from every voxel, and each pixel is built from every sample.</p>`,
        views: [{ id: 'k', title: 'k-space', sub: 'used so far' }, { id: 'pattern', title: 'The pattern being added' }, { id: 'image', title: 'Sum so far' }],
        plots: [{ id: 'row', title: 'Brightness along one row of the image', sub: 'the row marked in yellow' }],
        change: showResult,
        link: { label: 'Continue: k-space geometry →', href: '../part4/geometry.html' },
        draw(u, l) {
            const n = S.n, all = n * n, count = u === 0 ? 0 : u >= 1 ? all : clamp(Math.round(40 * u + (all - 40) * Math.max(0, (u - 0.1) / 0.9) ** 2.2), 1, all);
            const order = addOrder(), samples = kspace(), used = memo('used', `${n}/${S.order}`, () => { const rank = []; order.forEach((i, r) => { rank[i] = r; }); return rank; });
            const last = order[Math.max(0, count - 1)], s = samples[last], image = sumPatterns(count), rho = density(n), noisy = S.sigma > 0;
            drawKSpace(l.canvas.k, samples, i => used[i] < count ? 1 : 0.3, count ? last : -1);
            const M = 96, arg = Math.atan2(s.im, s.re), pattern = memo('pattern', `${s.kx},${s.ky},${arg},${count > 0}`, () => Float64Array.from({ length: M * M }, (_, i) => count ? Math.cos(voxelPhase(s.kx, s.ky, i, M) + arg) : 0));
            drawImage(l.canvas.pattern, pattern, M, -1, 1);
            const im = drawImage(l.canvas.image, image, n, 0, 1.2), row = memo('row', `${S.object}/${n}`, () => busiestRow(rho, n));
            im.ctx.strokeStyle = C.yellow; im.ctx.lineWidth = 1.5; im.ctx.strokeRect(im.x, im.y + row * im.size / n, im.size, im.size / n);
            const stairs = f => ({ xs: Array.from({ length: 2 * n }, (_, i) => (i + 1) >> 1), ys: Array.from({ length: 2 * n }, (_, i) => f[row * n + (i >> 1)]) });
            Plot.draw(l.canvas.row, {
                x: { min: 0, max: n, label: 'Position x (pixels)' }, y: { min: -0.5, max: 1.5, label: 'Brightness', ticks: [0, 1] },
                series: [
                    { name: 'Sum so far', color: C.yellow, width: 2.5, ...stairs(image) },
                    { name: 'True object', color: C.ink, width: 1.5, dash: [5, 4], ...stairs(rho) }
                ]
            });
            const where = count ? `kx ${num(s.kx)}, ky ${num(s.ky)}` : '';
            if (!count) return ['<strong>k-space is full, the image is still empty.</strong> Now each sample is turned back into its stripe pattern.', where];
            if (count === all) return [noisy ? '<strong>Image complete.</strong> The noise of all samples is spread evenly over the whole picture, over tissue and air alike.' : '<strong>Image complete.</strong> Without noise the sum is exactly the object.', where];
            if (S.order === 'scan') return [s.ky < -n / 8 ? '<strong>Outer lines first.</strong> They hold only fine stripes, so the picture stays dark, with only faint horizontal edges.'
                : s.ky <= n / 8 ? '<strong>Now the central lines.</strong> They bring the large areas and the contrast.'
                : '<strong>The outer lines on the other side.</strong> The shape is already there. These lines only sharpen the horizontal edges.', where];
            if (count === 1) return ['<strong>The centre of k-space</strong> has no stripes at all: it is the average brightness.', where];
            if (count < 13) return [say`<strong>Coarse stripes first.</strong> ${count} of ${all} patterns added: so far only broad bright and dark areas.`, where];       // up to 2 stripes across the image
            if (Math.hypot(s.kx, s.ky) < 0.3 * n) return [say`<strong>Coarse stripes first.</strong> After ${count} of ${all} patterns the shape is already there, but blurred.`, where];
            return ['<strong>Fine stripes.</strong> They sharpen the edges.', where];
        }
    }
];

/** Samples taken at progress u: the first lines slowly, the rest faster */
function scanCount(u) {
    const n = S.n;
    if (u <= 0) return 0;
    if (u < 0.3) return Math.max(1, Math.ceil(n * u / 0.3));
    if (u < 0.45) return n + Math.ceil(n * (u - 0.3) / 0.15);
    return 2 * n + Math.ceil((n * n - 2 * n) * (u - 0.45) / 0.55);
}

/** Signal of one readout, drawn as a smooth curve */
const signalLine = (n, line) => memo('line', `${S.object}/${n}/${line}`, () => Array.from({ length: 201 }, (_, j) => signal(-n / 2 + j / 200 * (n - 1), line - n / 2, n)));

/** How much the sum of the arrows can be enlarged so that it stays in the picture during the whole readout */
const sumZoom = (n, line) => memo('zoom', `${S.object}/${n}/${line}`, () => {
    const rho = density(n), full = total(n);
    let reach = 0;
    for (let c = 0; c < n; c++) {
        let re = 0, im = 0;
        for (let v = 0; v < n * n; v++) if (rho[v]) {
            const p = voxelPhase(c - n / 2, line - n / 2, v, n);
            re += rho[v] * Math.cos(p); im += rho[v] * Math.sin(p);
            reach = Math.max(reach, Math.hypot(re, im) / full);
        }
    }
    return [10, 5, 2].find(z => z * reach <= 1.05) || 1;
});

/** Mean object signal over the noise of the finished image */
function snrOf() {
    const rho = density(S.n), tissue = rho.reduce((c, v) => c + (v > 0), 0);
    return S.sigma > 0 ? total(S.n) / tissue * S.n / noiseSD() : Infinity;
}

/** Row with the most edges, for the brightness plot */
function busiestRow(rho, n) {
    let best = 0, score = -1;
    for (let y = 0; y < n; y++) {
        let sum = 0, edges = 0;
        for (let x = 0; x < n; x++) { sum += rho[y * n + x]; edges += x && rho[y * n + x] !== rho[y * n + x - 1] ? 1 : 0; }
        if (sum > 0 && edges * 100 - Math.abs(y - n / 2) > score) { score = edges * 100 - Math.abs(y - n / 2); best = y; }
    }
    return best;
}

// ===================== Pictures =====================

/** Step 1: a patient lying along z, with one arrow per position; tipping(z) = 0 upright … 1 tipped by 90°.
 *  The arrow nearest to the centre zc of the slice shows the tipping there, so even a very thin slice tips one arrow. */
function drawPatient(ctx, X, left, zc, top, bottom, tipping) {
    const mid = (top + bottom) / 2, half = Math.min(26, (bottom - top) / 2), a = X(-Z), b = X(Z);
    ctx.fillStyle = 'rgba(163, 177, 198, 0.10)'; ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(a + half, mid, half, Math.PI / 2, 1.5 * Math.PI); ctx.arc(b - half, mid, half, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.textBaseline = 'middle'; ctx.fillStyle = C.muted; ctx.textAlign = 'right';
    ctx.fillText(say('Protons'), left - 6, mid);
    const n = 2 * clamp(Math.floor((b - a) / 26), 7, 30) + 1, step = 2 * Z / n, nearest = clamp(Math.floor((zc + Z) / step), 0, n - 1);       // odd: one arrow stands at z = 0
    for (let i = 0; i < n; i++) {
        const z = -Z + (i + 0.5) * step, tip = clamp(tipping(i === nearest ? clamp(zc, -Z, Z) : z)), angle = tip * Math.PI / 2, x = X(z), len = half * 1.25;
        const dx = Math.sin(angle) * Math.min(len, (b - a) / n * 0.95), dy = Math.cos(angle) * len;      // tipped toward the viewer: seen shortened
        if (i !== nearest && (x < a + half * 0.5 || x > b - half * 0.5)) continue;
        Plot.arrow(ctx, x - dx / 2, mid + dy / 2, x + dx / 2, mid - dy / 2, tip > 0.15 ? C.green : C.muted, tip > 0.15 ? 3 : 1.5);
    }
}

/** Step 2: speed along x on top, the tubes with their protons, and one summary arrow per tube */
function drawTubes(canvas, tubes, k, g) {
    const { ctx, w, h } = Plot.prepare(canvas), left = 16, X = x => left + (x + X_VIEW) / (2 * X_VIEW) * (w - 2 * left);
    ctx.font = `12px ${Plot.FONT}`; ctx.textBaseline = 'middle';
    const top = 26, wedge = Math.max(16, h * 0.13), body = top + wedge + 24, bodyH = Math.max(30, h * 0.24), clock = body + bodyH + 24, R = Math.max(12, Math.min(34, (h - clock - 26) / 2));
    // Speed: the gradient as a coloured wedge
    const mid = top + wedge / 2;
    for (let i = 0; i < 60; i++) {
        const x = -X_VIEW + (i + 0.5) * 5, v = x / X_VIEW * wedge / 2;
        ctx.fillStyle = xColor(x / (2 * X_VIEW) * 1.6); ctx.fillRect(X(x - 2.5), Math.min(mid, mid - v), X(2.5) - X(-2.5) + 0.6, Math.abs(v));
    }
    const kHz = g.slope * X_VIEW / 1000;
    text(ctx, 'slower', left, top - 12, C.muted, 'left'); text(ctx, 'faster', w - left, top - 12, C.muted, 'right');
    text(ctx, say`Speed because of Gx: up to ±${kHz.toFixed(0)} kHz`, w / 2, top - 12, C.ink);
    // Field of view
    if (g.fov / 2 < X_VIEW) {
        ctx.fillStyle = 'rgba(163, 177, 198, 0.10)';
        ctx.fillRect(X(-X_VIEW), body - 12, X(-g.fov / 2) - X(-X_VIEW), bodyH + 14); ctx.fillRect(X(g.fov / 2), body - 12, X(X_VIEW) - X(g.fov / 2), bodyH + 14);
        ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(X(s * g.fov / 2), body - 12); ctx.lineTo(X(s * g.fov / 2), body + bodyH + 2); ctx.stroke(); });
        ctx.setLineDash([]);
    }
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(-X_VIEW), body + bodyH + 0.5); ctx.lineTo(X(X_VIEW), body + bodyH + 0.5); ctx.stroke();
    tubes.forEach(([a, b, rho]) => {
        const c = (a + b) / 2, color = xColor(c / (2 * X_VIEW) * 1.6), tall = bodyH * rho, x0 = X(a), wide = X(b) - X(a);
        ctx.globalAlpha = 0.22; ctx.fillStyle = color; ctx.fillRect(x0, body + bodyH - tall, wide, tall); ctx.globalAlpha = 1;
        ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.strokeRect(x0, body + bodyH - tall, wide, tall);
        const count = Math.max(2, Math.round(wide / 15));
        for (let i = 0; i < count; i++) {
            const x = lerp(a, b, (i + 0.5) / count), p = 2 * Math.PI * k * x, len = Math.min(8, tall * 0.36), cx = X(x), cy = body + bodyH - tall / 2;
            Plot.arrow(ctx, cx - Math.sin(p) * len, cy + Math.cos(p) * len, cx + Math.sin(p) * len, cy - Math.cos(p) * len, C.ink, 1.6);
        }
        // Sum of the protons of this tube
        const s = tubeSignal([a, b, rho], k), full = rho * (b - a), cx = X(c), cy = clock + R;
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
        Plot.arrow(ctx, cx, cy, cx - s.im / full * R, cy - s.re / full * R, color, 4);
    });
    text(ctx, 'Protons of each tube added up', w / 2, Math.min(h - 8, clock + 2 * R + 14));
}

/** Step 3: phases as moons, and the present speed of every row and column at the sides */
function drawMoons(canvas, n, kx, ky, gx, gy) {
    const a = square(canvas, { l: 80, r: 80, t: 6, b: 48 }), { ctx } = a, cell = a.size / n, rho = density(n), max = Math.max(...rho);
    for (let i = 0; i < n * n; i++) {
        const x = a.x + (i % n + 0.5) * cell, y = a.y + (Math.floor(i / n) + 0.5) * cell;
        moon(ctx, x, y, cell * 0.42, voxelPhase(kx, ky, i, n), rho[i] ? 0.45 + 0.55 * rho[i] / max : 0.28);
    }
    const bar = 34, low = a.y + a.size + 20;
    for (let i = 0; i < n; i++) {
        const vy = gy * py(i, n) * 2, vx = gx * px(i, n) * 2;
        ctx.fillStyle = Plot.speed(0.5 + 0.5 * vy);
        ctx.fillRect(a.x + a.size + 12 + bar / 2, a.y + (i + 0.15) * cell, (vy * bar / 2) || 1, cell * 0.7);
        ctx.fillStyle = Plot.speed(0.5 + 0.5 * vx);
        ctx.fillRect(a.x + (i + 0.15) * cell, low, cell * 0.7, (-vx * 12) || 1);
    }
    text(ctx, gy || gx ? 'speed now' : 'same speed', a.x + a.size + 12, low, C.muted, 'left');
    text(ctx, 'y ↑', a.x - 8, a.y + a.size / 2, C.muted, 'right');
    text(ctx, 'x →', a.x + a.size / 2, low + 20);
}

/** Step 3: the way through k-space; Gy moves up or down, Gx left or right */
function drawPath(canvas, n, kx, ky, pre, read) {
    const a = square(canvas), { ctx } = a, cell = a.size / n, X = k => a.x + (k + n / 2 + 0.5) * cell, Y = k => a.y + (n / 2 - 0.5 - k) * cell;
    ctx.fillStyle = '#18233a';
    for (let i = 0; i < n * n; i++) ctx.fillRect(a.x + (i % n) * cell, a.y + Math.floor(i / n) * cell, cell - 0.7, cell - 0.7);
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath();
    ctx.moveTo(X(0), a.y); ctx.lineTo(X(0), a.y + a.size); ctx.moveTo(a.x, Y(0)); ctx.lineTo(a.x + a.size, Y(0)); ctx.stroke();
    if (read > 0) {
        ctx.fillStyle = C.yellow;
        for (let k = -n / 2; k < n / 2 && k <= kx + 1e-6; k++) ctx.fillRect(X(k) - cell / 2, Y(ky) - cell / 2, cell - 0.7, cell - 0.7);
    }
    const right = Math.min(kx, n / 2 - 0.5);
    ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.strokeStyle = C.aqua; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(0), Y(ky)); ctx.stroke();
    if (pre > 0) { ctx.strokeStyle = C.violet; ctx.beginPath(); ctx.moveTo(X(0), Y(ky)); ctx.lineTo(X(read > 0 ? -n / 2 : kx), Y(ky)); ctx.lineTo(X(right), Y(ky)); ctx.stroke(); }
    ctx.lineCap = 'butt'; ctx.fillStyle = '#ffffff'; ctx.strokeStyle = C.surface; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(X(right), Y(ky), 6, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
    text(ctx, 'kx →', a.x + a.size / 2, a.y + a.size + 14);
    text(ctx, 'ky ↑', a.x - 5, a.y + a.size / 2, C.muted, 'right');
}

let lesson = null;
lesson = new Lesson({ steps, state: S });
