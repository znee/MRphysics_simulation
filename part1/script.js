/**
 * Part 1: NMR Signal
 *
 * Every picture is a pure function of the animation progress u (0..1) and the
 * settings S, using closed-form Bloch solutions. Precession is clockwise seen
 * from +z (γ > 0), and an RF field along +x′ tips M from +z toward +y′.
 *
 * Colours keep one meaning in all steps: white = M, the sum, the signal; blue, grey,
 * orange = slower, average, faster precession; aqua = T2; yellow = T2*; orange also = RF.
 */

const { C, curve } = Plot;
const GAMMA_BAR = 42.577;            // MHz/T
const SURPLUS_PER_T = 3.296;         // γħ/2kT at 310 K, in ppm per tesla

const FIELDS = [0.5, 1.5, 3, 7];      // tesla

const S = {
    B0: 1.5, T1: 900,                // step 1
    fa: 90,                          // step 2
    ride: 0,                         // step 3: speed of M minus speed of the turntable (Hz)
    T2: 100, df: 3,                  // steps 4-6; df = half-width of the field spread (Hz)
    TE: 40,                          // steps 5-6
    seq: 'spoiled', faSS: 20, trSS: 10, T1ss: 900, T2ss: 80,       // step 7
    off: 0                           // off resonance: proton minus RF frequency (Hz)
};

// ===================== Physics =====================

const t2prime = () => S.df > 0 ? 1000 / (2 * Math.PI * S.df) : Infinity;       // ms
const t2star = () => 1 / (1 / S.T2 + 1 / t2prime());                          // ms

/** Offsets of 2k+1 groups that stand for a Lorentzian spread, in units of df. The widest ones are pulled in,
 *  so that the average of the few arrows drawn stays close to e^(−t/T2′) */
const SPREAD = {
    9: [0.3, 0.8, 1.6, 2.7],
    13: [0.23, 0.49, 0.81, 1.28, 2.15, 3],
    21: [0.15, 0.3, 0.47, 0.66, 0.89, 1.2, 1.63, 2.34, 3.8, 5]
};
const offsets = n => [...SPREAD[n].map(a => -a).reverse(), 0, ...SPREAD[n]].map(a => a * S.df);      // Hz, slow to fast

/** Step 6 allows less field inhomogeneity than steps 4 and 5; going back there brings the wider spread back */
let wider = null;
function limitSpread(max) {
    if (S.df > max) { wider = { from: S.df, to: max }; S.df = max; }
    else if (wider && wider.from <= max) { if (S.df === wider.to) S.df = wider.from; wider = null; }
}

/** Both echo steps: the 180° pulse, or the reversal of the gradient, takes a tenth of TE around TE/2 */
const HALF_EVENT = 0.05;
const FLIP_A = 0.36, FLIP_B = 0.5;            // the same event in the animation, slowed down
function echoTime(u) {
    const a = S.TE * (0.5 - HALF_EVENT), b = S.TE * (0.5 + HALF_EVENT), flip = phase(u, FLIP_A, FLIP_B);
    return { t: u < FLIP_A ? a * u / FLIP_A : u < FLIP_B ? lerp(a, b, flip) : lerp(b, 1.5 * S.TE, phase(u, FLIP_B, 1)), flip };
}
/** Time (ms) for which field differences are not refocused; it returns to 0 at TE */
function dephasingTime(t, TE) {
    const a = TE * (0.5 - HALF_EVENT);
    return Math.abs(t - TE / 2) < TE * HALF_EVENT ? a : t < TE / 2 ? t : Math.abs(t - TE);
}
const spinEchoSignal = (t, TE) => Math.exp(-t / S.T2 - dephasingTime(t, TE) / t2prime());

/** Gradient echo: N_POS places in a row. Neighbours are 1/N_POS turn apart at TE/2, so their sum is then exactly zero. */
const N_POS = 9;
/** Area under the gradient so far: 0 at the start, 1 at TE/2, 0 at TE. The gradient reverses linearly. */
function gradMoment(t, TE) {
    const w = TE * HALF_EVENT, d = Math.abs(t - TE / 2), peak = TE / 2 - w / 2;
    return (d < w ? TE / 2 - w + (w * w - d * d) / (2 * w) : TE / 2 - d) / peak;
}
/** Gradient at time t, from +1 (first half) to −1 */
const gradient = (t, TE) => clamp((TE / 2 - t) / (TE * HALF_EVENT), -1, 1);
/** Speed (Hz) that the gradient gives the outermost place */
const gradientEdge = TE => (N_POS - 1) / 2 / N_POS / (TE * (0.5 - HALF_EVENT / 2)) * 1000;
function gradientEchoSignal(t, TE) {
    const a = Math.PI * gradMoment(t, TE), sum = Math.abs(a) < 1e-6 ? 1 : Math.abs(Math.sin(a) / (N_POS * Math.sin(a / N_POS)));
    return Math.exp(-t / t2star()) * sum;
}

const PULSE_MS = 1, B1_HZ = 250;     // 1 ms hard pulse, 250 Hz = 5.9 µT → 90° on resonance
/** M in the frame rotating with the RF, t ms into the pulse; the protons are df Hz faster than the RF */
function rfRotation(t, df) {
    const w1 = B1_HZ, we = Math.hypot(w1, df);
    const nx = w1 / we, nz = df / we;                              // protons too fast: part of B₀ is left over and points up
    const th = -2 * Math.PI * we * t / 1000;                        // left-handed about B_eff
    const c = Math.cos(th), s = Math.sin(th);
    return [nx * nz * (1 - c), -nx * s, c + nz * nz * (1 - c)];     // Rodrigues on (0,0,1)
}
const rotZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
/** The same, during and after the pulse: afterwards M only runs ahead by df */
const rotatingFrame = (t, df) => rotZ(rfRotation(Math.min(t, PULSE_MS), df), -2 * Math.PI * df * Math.max(0, t - PULSE_MS) / 1000);

/** Transverse magnetization right after each pulse, plus the steady state. pulses: [{y, z}] */
function steadyState(seq, fa, TR, T1, T2, n) {
    const E1 = Math.exp(-TR / T1), E2 = Math.exp(-TR / T2);
    const a = fa * DEG, pulses = [];
    let y = 0, z = 1;
    if (seq === 'bssfp') {           // α/2 preparation half a TR before the train
        y = -Math.sin(a / 2) * Math.sqrt(E2);
        z = 1 + (Math.cos(a / 2) - 1) * Math.sqrt(E1);
    }
    for (let i = 0; i < n; i++) {
        const before = { y, z };
        const y1 = y * Math.cos(a) + z * Math.sin(a), z1 = z * Math.cos(a) - y * Math.sin(a);
        pulses.push({ before, y: y1, z: z1 });
        y = seq === 'bssfp' ? -y1 * E2 : 0;   // alternating RF phase = sign flip each TR; spoiling = 0
        z = 1 + (z1 - 1) * E1;
    }
    return pulses;
}
function steadySignal(seq, fa, TR, T1, T2) {
    const E1 = Math.exp(-TR / T1), E2 = Math.exp(-TR / T2), a = fa * DEG;
    return seq === 'bssfp'
        ? Math.sin(a) * (1 - E1) / (1 - (E1 - E2) * Math.cos(a) - E1 * E2)
        : Math.sin(a) * (1 - E1) / (1 - Math.cos(a) * E1);
}
/** Pulses shown: until the signal stays within 2% of the steady state */
function pulsesNeeded() {
    const { seq, faSS, trSS, T1ss, T2ss } = S, target = steadySignal(seq, faSS, trSS, T1ss, T2ss);
    const train = steadyState(seq, faSS, trSS, T1ss, T2ss, 3000);
    let n = train.length;
    while (n > 12 && Math.abs(train[n - 2].y / target - 1) < 0.02) n--;
    return n;
}

// ===================== Drawing helpers =====================

const pct = v => `${Math.round(v * 100)}%`;
const ms = v => `${v < 10 ? v.toFixed(1) : Math.round(v)} ms`;

/** Colour of a group that precesses f Hz faster than the average; full colour from ±range on */
const offsetColor = (f, range) => Plot.speed(range > 0 ? 0.5 + 0.5 * clamp(f / range, -1, 1) : 0.5);

/** Colour scale at the left edge: continuous, from slower to faster than the average */
function colorBar(view, range) {
    const { ctx } = view, h = Math.min(130, view.r * 1.2), x = 12, y = view.cy - h / 2;
    ctx.font = `12px ${Plot.FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    if (range > 0) {
        const g = ctx.createLinearGradient(0, y, 0, y + h);
        [0, 0.5, 1].forEach(k => g.addColorStop(k, Plot.speed(1 - k)));
        ctx.fillStyle = g;
    } else ctx.fillStyle = Plot.speed(0.5);
    ctx.fillRect(x, y, 10, h);
    const hz = range < 10 ? +range.toFixed(1) : Math.round(range);
    const note = (text, v, color) => { ctx.fillStyle = color; ctx.fillText(say(text), x + 16, v); };
    note(range > 0 ? 'average' : 'all equal', y + h / 2, C.muted);
    if (!(range > 0)) return;
    note('faster', y - 1, C.ink); note(`≥ +${hz} Hz`, y + 14, C.muted);
    note('slower', y + h + 1, C.ink); note(`≤ −${hz} Hz`, y + h - 14, C.muted);
}

/** Dashed circle at the length that T2 has left of every arrow */
function t2Circle(view, length) {
    const { ctx } = view;
    ctx.setLineDash([5, 4]);
    view.ring(a => [length * Math.cos(a), length * Math.sin(a), 0], C.aqua, 2);
    ctx.setLineDash([]);
    view.text(`T2: ${pct(length)}`, view.cx + view.r * 0.78, view.cy - view.r * 0.86, C.aqua);
}

/** Phases (rad) of 40 protons inside one group, at time tau = t/T2. Each proton takes a random walk; its rank
 *  among the 40 is translated into a normal distribution with variance 2t/T2, so the mean of cos(phase) is e^(−t/T2). */
const jostle = (() => {
    const N = 40, STEPS = 60, TAU = 5;
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const normal = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
    // Quantiles of the normal distribution, by bisection on its integral
    const cdf = z => { let sum = 0; for (let i = 0; i < 200; i++) { const x = z * (i + 0.5) / 200; sum += Math.exp(-x * x / 2); } return 0.5 + sum * z / 200 / Math.sqrt(2 * Math.PI); };
    const quantile = Array.from({ length: N }, (_, i) => {
        let lo = -4, hi = 4;
        for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; if (cdf(mid) < (i + 0.5) / N) lo = mid; else hi = mid; }
        return (lo + hi) / 2;
    });
    const walk = Array.from({ length: N }, normal), rows = [];
    for (let k = 0; k <= STEPS; k++) {
        const row = [];
        walk.map((v, j) => [v, j]).sort((a, b) => a[0] - b[0]).forEach(([, j], rank) => { row[j] = quantile[rank]; });
        rows.push(row);
        for (let j = 0; j < N; j++) walk[j] += normal() * 0.8;
    }
    return tau => {
        const p = clamp(tau / TAU) * STEPS, k = Math.min(STEPS - 1, Math.floor(p)), width = Math.sqrt(2 * tau);
        return rows[k].map((v, j) => width * lerp(v, rows[k + 1][j], p - k));
    };
})();

const N_SPINS = 110;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
/** Spin directions with density 1 + a·cosθ (a exaggerated so the tilt is visible) */
function spinCloud(a, angle) {
    return Array.from({ length: N_SPINS }, (_, i) => {
        const q = (i + 0.5) / N_SPINS;
        const u = a < 1e-6 ? 2 * q - 1 : (-1 + Math.sqrt(1 - 4 * a * (0.5 - a / 4 - q))) / a;
        const s = Math.sqrt(Math.max(0, 1 - u * u)), p = i * GOLDEN - angle;
        return { v: [s * Math.cos(p), s * Math.sin(p), u], color: C.blue, alpha: 0.42, id: i };
    });
}

/** A group of protons in the transverse plane; angle counts from +y′, positive = counter-clockwise */
const arrowAt = (angle, length, color, alpha = 0.95) => ({ v: [-Math.sin(angle) * length, Math.cos(angle) * length, 0], color, arrow: true, alpha });

/** Step 1: M at every field strength, side by side on one scale */
function drawFields(canvas, grown) {
    const { ctx, w, h } = Plot.prepare(canvas), col = w / FIELDS.length, base = h - 42, full = base - 30;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    FIELDS.forEach((B0, i) => {
        const x = (i + 0.5) * col, end = full * B0 / FIELDS[FIELDS.length - 1], len = end * grown, on = B0 === S.B0;
        if (on) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
            ctx.beginPath(); ctx.rect(i * col + 4, 2, col - 8, h - 4); ctx.fill();
        }
        ctx.strokeStyle = C.muted; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);      // length at equilibrium
        ctx.beginPath(); ctx.moveTo(x - 22, base - end); ctx.lineTo(x + 22, base - end); ctx.stroke(); ctx.setLineDash([]);
        const head = Math.min(11, len * 0.65);
        ctx.fillStyle = on ? '#ffffff' : C.muted;
        ctx.fillRect(x - 3.5, base - len + head * 0.9, 7, Math.max(0, len - head * 0.9));
        ctx.beginPath(); ctx.moveTo(x, base - len); ctx.lineTo(x - 9, base - len + head); ctx.lineTo(x + 9, base - len + head); ctx.fill();
        ctx.strokeStyle = C.axis; ctx.beginPath(); ctx.moveTo(x - 26, base + 0.5); ctx.lineTo(x + 26, base + 0.5); ctx.stroke();
        ctx.fillStyle = on ? C.ink : C.muted; ctx.font = `600 13px ${Plot.FONT}`;
        ctx.fillText(`×${+(B0 / 1.5).toFixed(1)}`, x, base - end - 12);
        ctx.fillText(`${B0} T`, x, base + 14);
        ctx.font = `12px ${Plot.FONT}`; ctx.fillStyle = C.muted;
        ctx.fillText(`${Math.round(GAMMA_BAR * B0)} MHz`, x, base + 30);
    });
}

/** Step 6: two fields along the row (the gradient flips, the uneven part stays) and the protons below them */
function drawRow(canvas, places, { edge, range, e2 }) {
    const { ctx, w, h } = Plot.prepare(canvas), left = 12, step = (w - 2 * left) / places.length, X = i => left + (i + 0.5) * step;
    const r = Math.min(step * 0.46, h * 0.1), lane = (h - 2 * r - 74) / 2, uneven = Math.max(2.7 * S.df, 0.1);
    ctx.font = `12px ${Plot.FONT}`; ctx.textBaseline = 'middle';
    const hz = v => v < 10 ? +v.toFixed(1) : Math.round(v);
    const strip = (top, title, note, value, max) => {
        const mid = top + 16 + lane / 2;
        ctx.textAlign = 'left'; ctx.fillStyle = C.ink; ctx.fillText(say(title), left, top + 7);
        ctx.textAlign = 'right'; ctx.fillStyle = C.muted; ctx.fillText(say(note), w - left, top + 7);
        places.forEach((p, i) => {
            const len = value(p) / max * lane / 2;
            ctx.fillStyle = offsetColor(value(p), range); ctx.fillRect(X(i) - step * 0.34, Math.min(mid, mid - len), step * 0.68, Math.abs(len));
        });
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(left, mid); ctx.lineTo(w - left, mid); ctx.stroke();
    };
    strip(0, 'Gradient: reverses', say`up to ±${hz(edge)} Hz`, p => p.ramp, edge);
    strip(lane + 24, 'Field inhomogeneity: stays', say`up to ±${hz(2.7 * S.df)} Hz`, p => p.f, uneven);
    const y = h - 20 - r;
    places.forEach((p, i) => {
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(X(i), y, r, 0, 2 * Math.PI); ctx.stroke();
        ctx.strokeStyle = C.muted; ctx.beginPath(); ctx.moveTo(X(i), y - r - 2); ctx.lineTo(X(i), y - r + 4); ctx.stroke();     // "in step"
        Plot.arrow(ctx, X(i), y, X(i) + Math.sin(p.phase) * r * e2, y - Math.cos(p.phase) * r * e2, offsetColor(p.ramp + p.f, range), 2.5);
    });
    ctx.fillStyle = C.muted; ctx.textAlign = 'center'; ctx.fillText(say('Position along the gradient →'), w / 2, h - 7);
}

let views = {};
const makeViews = (lesson, spec) => {
    views = {};
    for (const id in spec) views[id] = new SpinView(lesson.canvas[id], spec[id]);
    if (views.lab && views.rot) SpinView.link(views.lab, views.rot);
};

// ===================== Steps =====================

const steps = [
    {
        id: 'magnet', nav: 'Magnet',
        question: 'Why put the patient in a magnet?',
        lead: 'Each hydrogen proton is a tiny magnet. Without a field they point every way and cancel out. Switch the field on and watch the sum, M, at four field strengths.',
        predict: {
            q: 'Once B₀ is on, what do the protons do?',
            options: ['They all line up along B₀', 'They stay spread out, with a tiny surplus toward B₀', 'They stop moving'],
            answer: 1,
            feedback: 'Heat keeps them spread out. The surplus at 1.5 T is only about 5 per million, but there are so many protons that it adds up to a measurable M.'
        },
        run: 'Switch B₀ on', duration: 9000,
        controls: [
            { type: 'presets', label: 'Field strength B₀', items: FIELDS.map(B0 => ({ label: `${B0} T`, set: { B0 } })) },
            { type: 'readout', html: s => say`Surplus pointing along B₀: <strong>${(SURPLUS_PER_T * s.B0).toFixed(1)} per million</strong>` }
        ],
        advanced: [{ type: 'range', key: 'T1', label: 'Tissue T1', min: 200, max: 3000, step: 50, fmt: v => `${v} ms` }],
        explain: `
            <p><b>Why a stronger magnet helps.</b> M₀ is proportional to B₀, so 3 T starts with twice the magnetization of 1.5 T. M is the raw material of every MR signal: SNR grows roughly in proportion to B₀.</p>
            <p><b>What else changes.</b> The protons also precess faster, 42.58 MHz per tesla. T1 of most tissues gets longer at higher field; to keep the comparison simple, all four curves use the same T1 here.</p>
            <p><b>Why M grows slowly.</b> The balance shifts as protons exchange energy with their surroundings (T1 relaxation): M<sub>z</sub> = M₀(1 − e<sup>−t/T1</sup>). After one T1 it reaches 63%, after five T1 it is complete.</p>
            <p><b>A common misconception.</b> Textbook drawings show protons locked either "up" or "down". In tissue they point in all directions and only their average leans toward B₀. That average, M, is all that MRI ever measures.</p>
            <p><b>About the picture.</b> The lean and the M arrow are enlarged more than 10,000 times, and precession (64 million turns per second at 1.5 T) is slowed. All M arrows share one scale. One proton is drawn brighter, so you can follow its turns.</p>`,
        views: [{ id: 'spin', title: 'Protons and their sum M', sub: 'drag to rotate' }, { id: 'fields', title: 'M at each field strength', sub: 'all on one scale' }],
        plots: [{ id: 'mz', title: 'Net magnetization along B₀', sub: 'same T1 for every field' }],
        setup(l) {
            makeViews(l, { spin: '3d' });
            const c = l.canvas.fields;
            c.style.cursor = 'pointer';
            c.addEventListener('click', e => {
                S.B0 = FIELDS[clamp(Math.floor((e.clientX - c.getBoundingClientRect().left) / c.clientWidth * FIELDS.length), 0, FIELDS.length - 1)];
                l.changed('B0');
            });
        },
        draw(u, l) {
            const T = 5 * S.T1, t = u * T, grown = 1 - Math.exp(-t / S.T1), M0 = SURPLUS_PER_T * S.B0;
            const on = u > 0;
            views.spin.draw({
                spins: spinCloud(0.11 * S.B0 * grown, 2 * Math.PI * 3 * S.B0 / 1.5 * u).map(p => p.id === 40 ? { ...p, color: C.ink, alpha: 1, width: 2.5 } : p),
                M: [0, 0, 0.35 * S.B0 / 1.5 * grown], Mlabel: grown > 0.05 ? 'M' : 'M = 0', B0: on, axes: 'lab', tall: true
            });
            drawFields(l.canvas.fields, grown);
            const mz = B0 => x => SURPLUS_PER_T * B0 * (1 - Math.exp(-x / S.T1)), now = B0 => B0 === S.B0;
            const line = B0 => ({ color: now(B0) ? '#ffffff' : C.muted, width: now(B0) ? 3 : 1.5 });
            Plot.draw(l.canvas.mz, {
                x: { min: 0, max: T, label: 'Time in the magnet (ms)', short: 'Time (ms)' },
                y: { min: 0, max: 25, label: 'Mz (ppm)', ticks: [0, 10, 20] }, rightPad: 48, legend: false,
                series: [
                    ...FIELDS.map(B0 => ({ ...line(B0), width: 1.2, alpha: 0.6, dash: [6, 4], ...curve(mz(B0), 0, T) })),
                    ...(on ? FIELDS.map(B0 => ({ name: `${B0} T`, ...line(B0), end: now(B0), ...curve(mz(B0), 0, t, 120) })) : [])
                ],
                endLabels: FIELDS.map(B0 => ({ y: mz(B0)(T), text: `${B0} T`, color: now(B0) ? C.ink : C.muted })),
                vlines: [{ x: S.T1, label: `T1 = ${S.T1} ms: 63%`, dash: [6, 4] }]
            });
            const time = on ? ms(t) : '';
            if (!on) return ['<strong>No field.</strong> The protons point every way, so they cancel: M = 0.', time];
            if (u < 0.08) return ['<strong>Field on.</strong> Every proton starts to precess around B₀. M starts from zero and begins to grow.', time];
            if (u < 0.7) return ['<strong>T1 relaxation.</strong> Slightly more protons lean toward B₀, so M grows along it. The stronger the field, the larger M becomes.', time];
            if (S.B0 === 1.5) return [say`<strong>Equilibrium at 1.5 T.</strong> The surplus is only ${M0.toFixed(0)} per million, yet 1 mL of water holds about 7 × 10²² protons. M is now big enough to use.`, time];
            return [say`<strong>Equilibrium at ${S.B0} T.</strong> The surplus is ${M0.toFixed(M0 < 10 ? 1 : 0)} per million: ${+(S.B0 / 1.5).toFixed(1)}× the M of 1.5 T. M grows in proportion to the field, and so does the signal you can get from it.`, time];
        }
    },
    {
        id: 'rf', nav: 'RF pulse',
        question: 'How do we get a signal out of M?',
        lead: 'M lies along B₀ and is not moving, so the coil beside it senses nothing. A radio pulse at the right frequency tips M over.',
        predict: {
            q: 'Which flip angle gives the largest signal right after the pulse?',
            options: ['30°', '90°', '180°'],
            answer: 1,
            feedback: 'Only the part of M perpendicular to B₀ sweeps past the coil. That part is sin α, which is largest at 90° and zero at 180°.'
        },
        run: 'Send the RF pulse', duration: 9000,
        controls: [
            { type: 'range', key: 'fa', label: 'Flip angle α', min: 10, max: 180, step: 5, fmt: v => `${v}°` },
            { type: 'readout', html: s => say`Signal right after the pulse: <strong>sin ${s.fa}° = ${pct(Math.sin(s.fa * DEG))}</strong> of the maximum` }
        ],
        explain: `
            <p><b>Resonance.</b> The RF pulse must match the precession (Larmor) frequency, f = 42.58 MHz/T × B₀: 63.9 MHz at 1.5 T. The step Off resonance shows what happens otherwise.</p>
            <p><b>Induction.</b> A magnet that swings past a coil induces a voltage in it (Faraday's law). M tipped into the transverse plane does this 64 million times a second. That voltage is the MR signal.</p>
            <p><b>Flip angle.</b> α = γB₁τ: a stronger or longer pulse tips M further. A 90° pulse of 1 ms needs only about 5.9 µT.</p>
            <p><b>About the picture.</b> A real 1 ms pulse holds about 64,000 turns; here there are four. The few turns drawn after it last under 0.2 µs, far too short for any decay to show. Decay follows in step 4.</p>`,
        views: [{ id: 'spin', title: 'M and the receive coil', sub: 'drag to rotate' }],
        plots: [{ id: 'v', title: 'Voltage in the coil' }],
        setup: l => makeViews(l, { spin: '3d' }),
        draw(u, l) {
            const TURNS = 12, PULSE = 1 / 3, a = S.fa * DEG;
            const at = v => {
                const th = a * phase(v, 0, PULSE), p = Math.PI / 2 - 2 * Math.PI * TURNS * v;
                return [Math.sin(th) * Math.cos(p), Math.sin(th) * Math.sin(p), Math.cos(th)];
            };
            const volt = v => v < PULSE ? 0 : -Math.sin(a) * Math.cos(2 * Math.PI * TURNS * v);
            const trail = [];
            for (let v = 0; v <= Math.min(u, PULSE); v += 0.002) trail.push(at(v));
            const inPulse = u > 0 && u < PULSE;
            const p1 = -2 * Math.PI * TURNS * u;
            views.spin.draw({
                M: at(u), trail, B0: true, coil: volt(u), axes: 'lab',
                B1: inPulse ? [0.6 * Math.cos(p1), 0.6 * Math.sin(p1), 0] : null
            });
            Plot.draw(l.canvas.v, {
                x: { min: 0, max: TURNS, label: 'Time (turns of M, slowed)', short: 'Turn' },
                y: { min: -1.1, max: 1.1, label: 'Voltage (rel.)', ticks: [-1, 0, 1] },
                bands: [{ x0: 0, x1: TURNS * PULSE, label: 'RF pulse on (receiver off)', color: C.orange }],
                series: [{ name: 'Coil voltage', color: '#ffffff', ...curve(x => volt(x / TURNS), 0, Math.max(1e-6, u * TURNS), 500), end: u > 0, width: 2.5 }],
                hlines: u >= PULSE ? [{ y: Math.sin(a), label: say`sin α = ${Math.sin(a).toFixed(2)}` }] : []
            });
            if (u === 0) return '<strong>M is still.</strong> A steady magnet induces no voltage, so there is no signal.';
            if (inPulse) return say`<strong>RF on.</strong> B₁ turns at the same speed as M and tips it a little further each turn: now ${Math.round(S.fa * phase(u, 0, PULSE))}°.`;
            if (Math.sin(a) < 0.03) return '<strong>180°: no signal.</strong> M points against B₀, so nothing sweeps past the coil.';
            return say`<strong>RF off: this is the MR signal.</strong> The transverse part of M (${pct(Math.sin(a))}) sweeps past the coil and induces a voltage.`;
        }
    },
    {
        id: 'rotating', nav: 'Rotating frame',
        question: 'M turns 64 million times a second. How can we follow anything else?',
        lead: 'Step onto a turntable that turns as fast as the RF pulse. This view is called the rotating frame. Watch the same 90° pulse from the room and from the turntable.',
        predict: {
            q: 'You ride on the turntable at exactly the speed of M. What does M do once the pulse has ended?',
            options: ['It keeps circling around B₀', 'It stands still', 'It swings straight back to B₀'],
            answer: 1,
            feedback: 'You turn as fast as M does, so its precession disappears from view. Only a difference in speed stays visible. That is why the next steps use this frame.'
        },
        run: 'Send the RF pulse', duration: 11000,
        controls: [
            {
                type: 'presets', label: 'M compared with the turntable', items: [
                    { label: '100 Hz slower', set: { ride: -100 } }, { label: 'same speed', set: { ride: 0 } }, { label: '100 Hz faster', set: { ride: 100 } }
                ]
            }
        ],
        explain: `
            <p><b>Rotating frame.</b> The axes x′ and y′ turn with the RF, so B₁ stands still along x′. If M turns at the same speed (resonance), precession drops out completely: M simply tips around B₁ and then stays where it is.</p>
            <p><b>The signal is still there.</b> M stands still only because you turn with it. The coil stays in the room, and M keeps sweeping past it. The scanner does the same by electronics: it subtracts the RF frequency from the received signal and keeps the slow difference.</p>
            <p><b>What stays visible</b> is a difference in speed. A group of protons that is 100 Hz faster runs ahead of the turntable, 36° in every millisecond. The next steps show many such groups at once.</p>
            <p><b>About the picture.</b> Both pictures show the same moment from the same direction; drag one and the other turns with it. The pulse lasts 1 ms (B₁ = 5.9 µT). The room view shows 4 turns per millisecond instead of about 64,000. Decay is left out here; it is the next step.</p>`,
        views: [{ id: 'lab', title: 'Standing in the room', sub: 'laboratory frame, drag turns both' }, { id: 'rot', title: 'Riding on the turntable', sub: 'rotating frame' }],
        plots: [{ id: 'both', title: 'The transverse part of M, along one axis' }],
        setup: l => makeViews(l, { lab: '3d', rot: '3d' }),
        draw(u, l) {
            const END = 3 * PULSE_MS, t = u * END, table = x => -2 * Math.PI * (4 - S.ride / 1000) * x;      // angle of the turntable; M itself makes 4 turns per ms
            const room = x => rotZ(rotatingFrame(x, S.ride), table(x)), on = u > 0 && t < PULSE_MS, color = offsetColor(S.ride, 100);
            const trailR = [], trailL = [];
            for (let v = 0; v <= u; v += 0.002) { trailR.push(rotatingFrame(v * END, S.ride)); trailL.push(room(v * END)); }
            const voltage = t < PULSE_MS ? 0 : room(t)[1] / Math.hypot(...room(t).slice(0, 2));               // induced by the change of Mx
            const time = `${t.toFixed(2)} ms`;
            views.lab.draw({ time, M: room(t), trail: trailL, trailColor: color, B0: true, axes: 'lab', turn: table(t), coil: voltage, B1: on ? rotZ([0.6, 0, 0], table(t)) : null, B1label: 'B₁' });
            views.rot.draw({ time, besideCoil: true, M: rotatingFrame(t, S.ride), trail: trailR, trailColor: color, axes: 'rot', turn: 0, B1: on ? [0.6, 0, 0] : null, B1label: 'B₁' });
            const upto = Math.max(t, 1e-6);
            Plot.draw(l.canvas.both, {
                x: { min: 0, max: END, label: 'Time (ms)', ticks: [0, 1, 2, 3] }, y: { min: -1.1, max: 1.1, label: 'M along y or y′', ticks: [-1, 0, 1] },
                bands: [{ x0: 0, x1: PULSE_MS, label: 'RF pulse on', color: C.orange }],
                series: [
                    { name: 'From the room: M keeps turning', color: C.muted, width: 1.5, end: u > 0, ...curve(x => room(x)[1], 0, upto, 600) },
                    { name: 'From the turntable', color: '#ffffff', width: 3, end: u > 0, ...curve(x => rotatingFrame(x, S.ride)[1], 0, upto, 400) }
                ],
                vlines: u > 0 ? [{ x: t }] : []
            });
            if (u === 0) return ['<strong>Before the pulse</strong> M lies along B₀ in both views. The disc with x′ and y′ is the turntable: it turns in the room and stands still for you.', time];
            if (on) return ['<strong>Pulse on.</strong> From the room M spirals down. From the turntable B₁ stands still and M simply tips around it.', time];
            if (S.ride === 0) return ['<strong>Pulse off.</strong> On the turntable M stands still, because you turn with it. In the room it keeps sweeping past the coil, and that is the signal.', time];
            return [S.ride > 0 ? '<strong>Faster than the turntable.</strong> M runs ahead by 36° every millisecond. All that is left to see is the difference in speed.' : '<strong>Slower than the turntable.</strong> M falls behind by 36° every millisecond. All that is left to see is the difference in speed.', time];
        }
    },
    {
        id: 'fid', nav: 'Decay',
        question: 'Why does the signal fade so fast?',
        lead: 'Look down along B₀ in the rotating frame. Each arrow is a group of many protons with the same average speed. Watch two things: the arrows spread, and each arrow gets shorter.',
        predict: {
            q: 'After a 90° pulse the protons keep precessing. Why is the signal gone within tens of milliseconds?',
            options: ['M has already returned along B₀ (T1)', 'The protons fall out of step and cancel', 'The coil is switched off'],
            answer: 1,
            feedback: 'The groups drift apart, and inside each group the protons lose step too. Both make the sum smaller. Return along B₀ (T1) is far slower.'
        },
        run: 'Tip M by 90°', duration: 11000,
        controls: [
            { type: 'range', key: 'df', label: 'Field inhomogeneity (spread, T2′)', min: 0, max: 20, step: 1, fmt: v => `±${v} Hz` },
            { type: 'range', key: 'T2', label: 'Tissue T2 (arrow length)', min: 30, max: 300, step: 10, fmt: v => `${v} ms` },
            { type: 'readout', html: s => say`T2 = <strong>${s.T2} ms</strong>, the signal fades with T2* = <strong>${ms(t2star())}</strong>` }
        ],
        explain: `
            <p><b>Why does each arrow get shorter?</b> An arrow is itself a sum over many protons. Every proton is a tiny magnet and slightly changes the field of its neighbours. As the molecules tumble, this extra field changes at random, so each proton runs a little faster or slower at random. The protons inside one arrow lose step and their sum shrinks. This is <b>T2</b> (spin-spin relaxation), and it cannot be undone.</p>
            <p><b>Why is T2 long in CSF?</b> In free water the molecules tumble so fast that these disturbances average out. Water near large molecules tumbles slowly, so less averages out and T2 is short.</p>
            <p><b>The arrow does not tilt back up.</b> The part along B₀ grows back separately (T1), and much more slowly: with a T1 of 900 ms only about 10% has recovered after 100 ms.</p>
            <p><b>Why do the arrows spread?</b> The magnet, air, iron or calcium make the field slightly uneven (field inhomogeneity). Each group runs at a steady but different speed. This is <b>T2′</b>, and an echo can undo it (next step).</p>
            <p>Together they give T2*: 1/T2* = 1/T2 + 1/T2′. The decaying signal is the <b>free induction decay (FID)</b>.</p>
            <p><b>About the picture.</b> Only the tiny surplus from step 1 is drawn; all other protons still cancel. The thin curve is the received signal as an oscillation, drawn at a far lower frequency than the real one. The spread is a Lorentzian line with half-width Δf, so 1/T2′ = 2πΔf.</p>`,
        views: [{ id: 'spin', title: 'All groups: the arrows spread', sub: 'rotating frame, from above' }, { id: 'inside', title: 'Inside arrow A: it gets shorter', sub: 'protons of one group' }],
        plots: [{ id: 'fid', title: 'Free induction decay (FID)' }],
        setup(l) { limitSpread(20); makeViews(l, { spin: 'top', inside: 'top' }); },
        draw(u, l) {
            const T = clamp(5 * t2star(), 30, 300), t = u * T;
            const e2 = Math.exp(-t / S.T2), sig = Math.exp(-t / t2star());
            const range = 2 * S.df, groups = offsets(21), A = 16, angle = f => -2 * Math.PI * f * t / 1000;
            views.spin.draw({
                spins: groups.map(f => arrowAt(angle(f), e2, offsetColor(f, range), Math.abs(f) > range ? 0.4 : 0.95)),
                M: [0, sig, 0], Mlabel: '', sum: say`Sum = ${pct(sig)}`, axes: 'rot'
            });
            t2Circle(views.spin, e2);
            colorBar(views.spin, range);
            const tip = arrowAt(angle(groups[A]), e2 + 0.11).v;
            const p = views.spin.project(tip);
            views.spin.text('A', p.x, p.y, C.ink, 'center', 700);
            const color = offsetColor(groups[A], range);
            views.inside.draw({
                spins: jostle(t / S.T2).map(a => ({ v: [-Math.sin(a), Math.cos(a), 0], color, alpha: 0.5 })),
                M: [0, e2, 0], Mcolor: color, Mlabel: '', sum: say`Sum = length of arrow A = ${pct(e2)}`, axes: 'none'
            });
            t2Circle(views.inside, e2);
            const upto = Math.max(t, 1e-6), env = x => Math.exp(-x / t2star());
            Plot.draw(l.canvas.fid, {
                x: { min: 0, max: T, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' },
                y: { min: -1.05, max: 1.05, label: 'Signal', ticks: [-1, 0, 1] },
                series: [
                    { name: 'Received signal', color: C.muted, width: 1.2, alpha: 0.8, ...curve(x => env(x) * Math.cos(2 * Math.PI * 14 * x / T), 0, upto, 500) },
                    { name: 'Length of each arrow (T2)', color: C.aqua, dash: [6, 4], ...curve(x => Math.exp(-x / S.T2), 0, T) },
                    { name: 'T2* decay', color: C.yellow, dash: [3, 4], ...curve(env, 0, T) },
                    { name: 'Sum of all arrows', color: '#ffffff', width: 3, end: true, ...curve(env, 0, upto) }
                ],
                vlines: [{ x: t2star(), label: `T2* = ${ms(t2star())}: 37%`, dash: [6, 4] }]
            });
            if (u === 0) return ['<strong>Right after the pulse</strong> all groups point the same way and every arrow has its full length: full signal.', '0 ms'];
            if (S.df === 0) return ['<strong>Perfect field.</strong> The arrows do not spread. They only get shorter, because the protons inside each arrow lose step (T2).', ms(t)];
            if (u < 0.35) return ['<strong>Two effects at once.</strong> The arrows spread (T2′), and inside each arrow the protons lose step at random, so it gets shorter (T2).', ms(t)];
            return [say`<strong>Out of step.</strong> T2 has left ${pct(e2)} of each arrow. Because the arrows also point different ways, their sum is down to ${pct(sig)} (T2*).`, ms(t)];
        }
    },
    {
        id: 'se', nav: 'Spin echo',
        question: 'Can we get the lost signal back?',
        lead: 'Field inhomogeneity dephases the groups in an orderly way: a fast group stays fast. A 180° pulse at half the echo time uses this to bring them back together.',
        predict: {
            q: 'Some groups run ahead, others lag. How do you bring them back in step?',
            options: ['Wait until they meet again', 'Flip all the arrows over with a 180° pulse, so the leaders are now behind', 'Send a stronger 90° pulse'],
            answer: 1,
            feedback: 'The flip puts the fast groups behind. They keep their speed, so they catch up exactly at TE.'
        },
        run: 'Make a spin echo', duration: 11000,
        controls: [
            { type: 'range', key: 'TE', label: 'Echo time TE', min: 10, max: 120, step: 2, fmt: v => `${v} ms` },
            { type: 'range', key: 'df', label: 'Field inhomogeneity', min: 0, max: 20, step: 1, fmt: v => `±${v} Hz` },
            { type: 'readout', html: s => say`Signal at TE: <strong>${pct(Math.exp(-s.TE / s.T2))}</strong> with the 180° pulse, ${pct(Math.exp(-s.TE / t2star()))} without it` }
        ],
        advanced: [{ type: 'range', key: 'T2', label: 'Tissue T2', min: 30, max: 300, step: 10, fmt: v => `${v} ms` }],
        explain: `
            <p><b>The 180° pulse</b> turns the whole fan of arrows over around y′ at TE/2, like a page. It does not bring the arrows together by itself; it only reverses their order. Whatever a group gained in the first half it loses in the second, so the echo height depends on T2 only: e<sup>−TE/T2</sup>.</p>
            <p><b>What does not come back.</b> Inside each arrow the protons lose step at random (T2), and random steps cannot be reversed. At TE the arrows are together again, but each one is shorter.</p>
            <p><b>In the clinic.</b> Spin-echo images are robust near metal, air and bone, because the effect of field inhomogeneity is refocused.</p>
            <p>The readout gradient is left out here, so only the effect of field inhomogeneity is visible.</p>`,
        views: [{ id: 'spin', title: 'All groups from above', sub: 'rotating frame' }, { id: 'race', title: 'Who is ahead, who is behind?' }],
        plots: [{ id: 'echo', title: 'Signal of the spin echo' }],
        setup(l) { limitSpread(20); makeViews(l, { spin: 'top' }); },
        draw(u, l) {
            const { TE } = S, { t, flip } = echoTime(u), range = 2 * S.df, groups = offsets(13), FAST = 10, SLOW = 2;
            const a = TE * (0.5 - HALF_EVENT), b = TE - a, end = 1.5 * TE;         // the 180° pulse lasts from a to b
            const e2 = Math.exp(-t / S.T2), sig = spinEchoSignal(t, TE), bold = i => i === FAST || i === SLOW;
            const before = f => 360 * f * Math.min(t, a) / 1000, after = f => 360 * f * Math.max(0, t - b) / 1000;      // degrees gained
            views.spin.el = Math.PI / 2 - 0.8 * Math.sin(Math.PI * flip);              // look from the side while the fan turns over
            views.spin.az = -0.7 * Math.sin(Math.PI * flip);
            views.spin.draw({
                spins: groups.map((f, i) => {
                    const p = before(f) * DEG, x = Math.sin(p), y = Math.cos(p);
                    const v = rotZ([x * Math.cos(Math.PI * flip) * e2, y * e2, 0], -after(f) * DEG);
                    return { v: [v[0], v[1], -x * Math.sin(Math.PI * flip) * e2], color: offsetColor(f, range), arrow: true, alpha: bold(i) ? 1 : 0.6, width: bold(i) ? 3 : 2 };
                }),
                M: [0, sig, 0], Mlabel: '', sum: say`Sum = ${pct(sig)}`, axes: 'rot', B1: flip > 0 && flip < 1 ? [0, -0.8, 0] : null
            });
            t2Circle(views.spin, e2);
            colorBar(views.spin, range);

            const max = Math.max(5, 1.1 * 3 * S.df * a * 0.36), lead = groups[FAST] * a * 0.36, pulse = { x0: a, x1: b, color: C.orange, label: '180° pulse' };
            Plot.draw(l.canvas.race, {
                x: { min: 0, max: end, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' },
                y: { min: -max, max, label: 'behind ← 0° → ahead' }, bands: [pulse],
                series: groups.flatMap((f, i) => {                  // nothing is drawn inside the pulse: the order is simply mirrored after it
                    const look = { color: offsetColor(f, range), width: bold(i) ? 3.5 : 1.5, alpha: bold(i) ? 1 : 0.6 }, dot = bold(i) && u > 0;
                    return [
                        { ...look, xs: [0, Math.min(t, a)], ys: [0, before(f)], end: dot && t < b },
                        ...(t >= b ? [{ ...look, xs: [b, t], ys: [-before(f), after(f) - before(f)], end: dot }] : [])
                    ];
                }),
                points: S.df ? [
                    ...(t >= a ? [{ x: a, y: lead, color: offsetColor(groups[FAST], range), label: say`${Math.round(lead)}° ahead`, side: -1 }] : []),
                    ...(t >= b ? [{ x: b, y: -lead, color: offsetColor(groups[FAST], range), label: say`${Math.round(lead)}° behind`, side: 1, dy: 12 }] : [])
                ] : [],
                vlines: [{ x: TE, label: 'TE', dash: [6, 4] }]
            });

            const upto = Math.max(t, 1e-6);
            Plot.draw(l.canvas.echo, {
                x: { min: 0, max: end, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' },
                y: { min: 0, max: 1.05, label: 'Signal', ticks: [0, 0.5, 1] }, bands: [pulse],
                series: [
                    { name: 'T2 decay', color: C.aqua, dash: [6, 4], ...curve(x => Math.exp(-x / S.T2), 0, end) },
                    { name: 'T2* decay', color: C.yellow, dash: [3, 4], ...curve(x => Math.exp(-x / t2star()), 0, end) },
                    { name: 'Spin echo', color: '#ffffff', width: 3, end: true, ...curve(x => spinEchoSignal(x, TE), 0, upto, 400) }
                ],
                vlines: [{ x: TE, label: 'TE', dash: [6, 4] }],
                points: t >= TE ? [{ x: TE, y: Math.exp(-TE / S.T2), label: pct(Math.exp(-TE / S.T2)) }] : []
            });
            const time = ms(t);
            if (u === 0) return ['<strong>Right after the 90° pulse</strong> all groups are in step: full signal.', time];
            if (S.df === 0) return ['<strong>Perfect field.</strong> The groups never fall out of step, so there is nothing to refocus. Only T2 shortens the arrows.', time];
            if (u < FLIP_A) return ['<strong>Fanning out.</strong> Fast groups run ahead, slow ones fall behind. The signal drops with T2*.', time];
            if (u < FLIP_B) return ['<strong>180° pulse at TE/2.</strong> The whole fan of arrows turns over like a page. The sum stays the same, but the order is reversed: the leaders are now behind.', time];
            if (t < TE * 0.97) return ['<strong>Coming back.</strong> Every group keeps its speed (colour), so the fast ones catch up with the slow ones.', time];
            if (t < TE * 1.1) return [say`<strong>Echo.</strong> At TE all arrows come together again, but each has only ${pct(Math.exp(-TE / S.T2))} of its length. The pulse undoes the spread (T2′), not the loss inside each arrow (T2).`, time];
            return ['<strong>After TE</strong> the groups dephase again. The scanner reads the signal in a window centred on TE.', time];
        }
    },
    {
        id: 'gre', nav: 'Gradient echo',
        question: 'Can we make an echo without a 180° pulse?',
        lead: 'A gradient is an extra field that the scanner switches on. It rises evenly from one side of the patient to the other, so speed depends on position. Reverse it, and the fast places become the slow ones.',
        predict: {
            q: 'Reversing the gradient brings an echo. What does it undo?',
            options: ['Everything, T2 included', 'Only the dephasing that the gradient itself made', 'Only the dephasing from field inhomogeneity'],
            answer: 1,
            feedback: 'The gradient cancels only its own effect. Field inhomogeneity (T2′) and T2 act all the time, so the echo follows T2*.'
        },
        run: 'Make a gradient echo', duration: 11000,
        controls: [
            { type: 'range', key: 'TE', label: 'Echo time TE', min: 10, max: 120, step: 2, fmt: v => `${v} ms` },
            { type: 'range', key: 'df', label: 'Field inhomogeneity', min: 0, max: 5, step: 1, fmt: v => `±${v} Hz` },
            { type: 'readout', html: s => say`At TE: gradient echo <strong>${pct(Math.exp(-s.TE / t2star()))}</strong>, spin echo ${pct(Math.exp(-s.TE / s.T2))}` }
        ],
        advanced: [{ type: 'range', key: 'T2', label: 'Tissue T2', min: 30, max: 300, step: 10, fmt: v => `${v} ms` }],
        explain: `
            <p><b>Gradient echo.</b> There is no 180° pulse. A gradient dephases the protons on purpose and is then reversed. It undoes its own effect, but not that of field inhomogeneity, so the echo height follows T2*: e<sup>−TE/T2*</sup>.</p>
            <p><b>Compare the two.</b> The 180° pulse reverses the order and every group keeps its speed. The gradient reversal leaves the order and changes the speeds.</p>
            <p><b>In the clinic.</b> Blood products, calcium and tissue next to air make the field uneven. They are dark on gradient echo, T2* and SWI images, but much less so on spin echo.</p>
            <p><b>When does the echo come?</b> When the areas (strength × time) of the two gradient directions cancel. Both are equally strong here, so that is at twice the time of the reversal. Scanners often use a shorter, stronger first part.</p>
            <p><b>Why use it?</b> Without a 180° pulse TE and TR can be very short, and small flip angles are enough. Gradient echoes are the basis of fast imaging (next step).</p>`,
        views: [{ id: 'spin', title: 'Arrows of all places, from above', sub: 'rotating frame' }, { id: 'row', title: 'The same arrows in order of position', sub: 'colour = speed right now' }],
        plots: [{ id: 'echo', title: 'Signal of the gradient echo' }],
        setup(l) { limitSpread(5); makeViews(l, { spin: 'top' }); },       // nine arrows stand for the formula only up to ±5 Hz
        draw(u, l) {
            const { TE } = S, { t } = echoTime(u), m = gradMoment(t, TE), edge = gradientEdge(TE), range = Math.max(edge, 2.7 * S.df);
            const e2 = Math.exp(-t / S.T2), sig = gradientEchoSignal(t, TE), end = 1.5 * TE;
            const ORDER = [5, 3, 7, 0, 2, 6, 4, 8, 1], uneven = offsets(N_POS);          // field offsets, unrelated to the position
            const places = ORDER.map((k, i) => {
                const x = i - (N_POS - 1) / 2, f = uneven[k];
                return { f, ramp: gradient(t, TE) * edge * x * 2 / (N_POS - 1), phase: 2 * Math.PI * (f * t / 1000 + x / N_POS * m) };
            });
            views.spin.draw({
                spins: places.map(p => ({ ...arrowAt(-p.phase, e2, offsetColor(p.ramp + p.f, range)), width: 2.5 })),
                M: [0, sig, 0], Mlabel: '', sum: say`Sum = ${pct(sig)}`, axes: 'rot'
            });
            t2Circle(views.spin, e2);
            colorBar(views.spin, range);
            drawRow(l.canvas.row, places, { edge, range, e2 });

            const upto = Math.max(t, 1e-6), a = TE * (0.5 - HALF_EVENT);
            Plot.draw(l.canvas.echo, {
                x: { min: 0, max: end, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' },
                y: { min: 0, max: 1.05, label: 'Signal', ticks: [0, 0.5, 1] },
                bands: [{ x0: a, x1: TE - a, color: C.muted, label: 'gradient reverses' }],
                series: [
                    { name: 'Spin echo (step 5)', color: '#ffffff', width: 1.5, alpha: 0.45, ...curve(x => spinEchoSignal(x, TE), 0, end, 400) },
                    { name: 'T2* decay', color: C.yellow, dash: [3, 4], ...curve(x => Math.exp(-x / t2star()), 0, end) },
                    { name: 'Gradient echo', color: '#ffffff', width: 3, end: true, ...curve(x => gradientEchoSignal(x, TE), 0, upto, 400) }
                ],
                vlines: [{ x: TE, label: 'TE', dash: [6, 4] }],
                points: t >= TE ? [
                    { x: TE, y: Math.exp(-TE / S.T2), color: C.muted, label: pct(Math.exp(-TE / S.T2)) },
                    { x: TE, y: Math.exp(-TE / t2star()), label: pct(Math.exp(-TE / t2star())) }
                ] : []
            });
            const time = ms(t);
            if (u === 0) return ['<strong>Right after the 90° pulse</strong> all places are in step: full signal.', time];
            if (u < FLIP_A) return ['<strong>Gradient on.</strong> Protons on the right precess faster, those on the left slower. The arrows wind up along the row and their sum vanishes.', time];
            if (u < FLIP_B) return ['<strong>The gradient is reversed.</strong> The reversal itself turns no arrow, but the fast side becomes the slow side. The field inhomogeneity stays as it is.', time];
            if (t < TE * 0.97) return ['<strong>Coming back.</strong> Those who ran ahead are now slower, and the others catch up. The winding along the row undoes itself.', time];
            if (t < TE * 1.1) return [S.df === 0 ? '<strong>Echo.</strong> In a perfect field the gradient echo is as high as the spin echo: only T2 is lost.' : say`<strong>Echo.</strong> The winding is gone, but field inhomogeneity was not undone: the arrows still point different ways. ${pct(Math.exp(-TE / t2star()))} (T2*) instead of ${pct(Math.exp(-TE / S.T2))} with a spin echo.`, time];
            return ['<strong>After TE</strong> the gradient stays on and winds the arrows up the other way. The scanner reads the signal around TE.', time];
        }
    },
    {
        id: 'steady', nav: 'Steady state',
        question: 'What if the next pulse comes before M has recovered?',
        lead: 'A gradient echo needs no 180° pulse, so the next pulse can follow after a few milliseconds. This interval is TR. It leaves M hardly any time to grow back along B₀ (T1, step 1). After many pulses, recovery and tipping balance out.',
        predict: {
            q: 'With a TR of 10 ms, which flip angle gives a spoiled gradient echo the most signal?',
            options: ['90°', 'A small one, well below 30°', 'It makes no difference'],
            answer: 1,
            feedback: 'A large flip angle uses up M faster than T1 can restore it. The best angle is the Ernst angle: cos α = e^(−TR/T1), about 9° here.'
        },
        run: 'Play the pulse train', duration: 12000,
        controls: [
            { type: 'select', key: 'seq', label: 'Sequence', options: [['spoiled', 'Spoiled GRE (FLASH, SPGR, T1-FFE)'], ['bssfp', 'Balanced SSFP (TrueFISP, FIESTA, bFFE)']] },
            { type: 'range', key: 'faSS', label: 'Flip angle α', min: 2, max: 90, step: 1, fmt: v => `${v}°` },
            { type: 'readout', html: s => say`Steady-state signal <strong>${steadySignal(s.seq, s.faSS, s.trSS, s.T1ss, s.T2ss).toFixed(3)}</strong> · Ernst angle <strong>${(Math.acos(Math.exp(-s.trSS / s.T1ss)) / DEG).toFixed(0)}°</strong>` }
        ],
        advanced: [
            { type: 'range', key: 'trSS', label: 'TR', min: 3, max: 200, step: 1, fmt: v => `${v} ms` },
            { type: 'range', key: 'T1ss', label: 'T1', min: 200, max: 3000, step: 50, fmt: v => `${v} ms` },
            { type: 'range', key: 'T2ss', label: 'T2', min: 20, max: 500, step: 10, fmt: v => `${v} ms` }
        ],
        explain: `
            <p><b>Spoiled GRE</b> destroys leftover transverse magnetization before each pulse. Signal right after the pulse: sin α (1 − E₁)/(1 − E₁ cos α) with E₁ = e<sup>−TR/T1</sup>. It is T1-weighted (Part 2) when α is larger than the Ernst angle.</p>
            <p><b>Balanced SSFP</b> keeps it and reuses it. Its signal depends on T2/T1, so fluid and blood are bright (cardiac cine). An α/2 pulse half a TR before the train avoids large oscillations. Shown on resonance; off resonance, dark bands appear.</p>
            <p>The number of pulses shown adjusts to how long the steady state takes to build up.</p>`,
        views: [{ id: 'spin', title: 'M from pulse to pulse', sub: 'drag to rotate' }],
        plots: [{ id: 'train', title: 'Signal after each pulse' }, { id: 'angles', title: 'Steady state for each flip angle' }],
        link: { label: 'Continue: Part 2, Contrast →', href: '../part2/index.html' },
        setup: l => makeViews(l, { spin: '3d' }),
        draw(u, l) {
            const n = pulsesNeeded(), { seq, faSS, trSS, T1ss, T2ss } = S;
            const pulses = steadyState(seq, faSS, trSS, T1ss, T2ss, n);
            // The first pulses play slowly, later ones ever faster; the last three play in slow motion, with M enlarged
            const pos = u >= 1 ? n - 1e-6 : u < 0.75 ? (n - 3) * (Math.exp(4 * u / 0.75) - 1) / (Math.exp(4) - 1) : n - 3 + 3 * (u - 0.75) / 0.25;
            const rest = Math.max(...pulses.slice(-2).map(q => Math.hypot(q.before.y, q.before.z)));
            const zoom = lerp(1, clamp(Math.floor(0.8 / rest), 1, 50), phase(u, 0.7, 0.75));
            const i = Math.min(n - 1, Math.floor(pos)), f = pos - i, p = pulses[i], sign = seq === 'bssfp' && i % 2 ? -1 : 1;
            let y, z;
            if (u === 0) { y = 0; z = 1; }
            else if (f < 0.4) {
                const a = faSS * DEG * f / 0.4;
                y = p.before.y * Math.cos(a) + p.before.z * Math.sin(a); z = p.before.z * Math.cos(a) - p.before.y * Math.sin(a);
            } else {
                const q = (f - 0.4) / 0.6;
                y = p.y * Math.exp(-q * trSS / T2ss) * (seq === 'spoiled' ? 1 - phase(q, 0.6, 1) : 1);
                z = 1 + (p.z - 1) * Math.exp(-q * trSS / T1ss);
            }
            views.spin.draw({
                M: [0, zoom * sign * y, zoom * z], sum: zoom > 1 ? say`M enlarged ×${Math.round(zoom)}` : '',
                B0: true, axes: 'rot', B1: u > 0 && f < 0.4 && (i < 12 || u >= 0.75) ? [0.6 * sign, 0, 0] : null
            });
            const shown = u === 0 ? 0 : i + 1;
            const max = 1.15 * Math.max(...pulses.map(q => q.y), steadySignal(seq, faSS, trSS, T1ss, T2ss));
            Plot.draw(l.canvas.train, {
                x: { min: 1, max: n, label: 'Pulse number', short: 'Pulse', ticks: n < 30 ? [1, 5, 10, 15, 20, 25].filter(k => k <= n) : undefined }, y: { min: 0, max, label: 'Signal' },
                series: [{ name: 'Signal', color: '#ffffff', width: 2.5, end: true, xs: pulses.slice(0, shown).map((_, k) => k + 1), ys: pulses.slice(0, shown).map(q => q.y) }],
                hlines: [{ y: steadySignal(seq, faSS, trSS, T1ss, T2ss), label: 'Steady state' }]
            });
            const look = name => name === seq ? { color: '#ffffff', width: 3 } : { color: C.muted, width: 1.5, dash: [6, 4] };       // white = the sequence that is playing
            const ernst = Math.acos(Math.exp(-trSS / T1ss)) / DEG;
            const spoiled = curve(a => steadySignal('spoiled', a, trSS, T1ss, T2ss), 0, 90), bssfp = curve(a => steadySignal('bssfp', a, trSS, T1ss, T2ss), 0, 90);
            Plot.draw(l.canvas.angles, {
                x: { min: 0, max: 90, label: 'Flip angle (°)', short: 'α (°)' }, y: { min: 0, max: 1.2 * Math.max(...spoiled.ys, ...bssfp.ys), label: 'Signal' },
                series: [{ name: 'Spoiled GRE', ...look('spoiled'), ...spoiled }, { name: 'Balanced SSFP', ...look('bssfp'), ...bssfp }],
                vlines: [{ x: ernst, label: say`Ernst ${ernst.toFixed(0)}°`, dash: [2, 3] }],
                points: [{ x: faSS, y: steadySignal(seq, faSS, trSS, T1ss, T2ss), color: '#ffffff', label: 'now' }]
            });
            const time = u ? say`pulse ${i + 1} of ${n}` : '';
            if (u === 0) return ['<strong>Full magnetization</strong> before the first pulse.', time];
            if (Math.abs(p.y / steadySignal(seq, faSS, trSS, T1ss, T2ss) - 1) > 0.05) return ['<strong>Approach.</strong> Each pulse uses up part of M and T1 restores only a little before the next one.', time];
            return [say`<strong>Steady state.</strong> What each pulse removes, relaxation now restores: signal ${steadySignal(seq, faSS, trSS, T1ss, T2ss).toFixed(3)}.`, time];
        }
    },
    {
        id: 'off', nav: 'Off resonance', extra: true,
        question: 'Why must the RF match the Larmor frequency?',
        lead: 'In the rotating frame a pulse is simple as long as M and the RF turn at the same speed. Now make the protons faster or slower than the RF and send the same 1 ms pulse.',
        predict: {
            q: 'The protons are 1000 Hz faster than the RF. What does the "90°" pulse do to M?',
            options: ['It still tips M by 90°', 'It barely tips M', 'It tips M by 180°'],
            answer: 1,
            feedback: 'Off resonance M circles around the tilted effective field and ends up close to where it started. Slice selection uses exactly this effect.'
        },
        run: 'Send the RF pulse', duration: 7000,
        controls: [
            { type: 'range', key: 'off', label: 'Protons minus RF', min: -1000, max: 1000, step: 50, fmt: v => `${v > 0 ? '+' : ''}${v} Hz` },
            { type: 'readout', html: s => { const m = rfRotation(PULSE_MS, s.off); return say`Signal after the pulse: <strong>${pct(Math.hypot(m[0], m[1]))}</strong> of the maximum`; } }
        ],
        explain: `
            <p><b>On resonance</b> B₀ drops out completely in the rotating frame, and M simply turns around B₁.</p>
            <p><b>Off resonance</b> part of B₀ remains, so M turns around the tilted field B_eff instead. The further off resonance, the less M leaves the direction of B₀.</p>
            <p><b>Why it matters.</b> With a gradient switched on, the Larmor frequency differs from place to place, so one RF pulse excites only the slice whose frequency it matches (Part 3).</p>
            <p>The pulse is a 1 ms rectangular pulse with B₁ = 5.9 µT (250 Hz), a 90° pulse on resonance.</p>`,
        views: [{ id: 'lab', title: 'Standing in the room', sub: 'laboratory frame, drag turns both' }, { id: 'rot', title: 'Riding on the turntable', sub: 'rotating frame' }],
        plots: [{ id: 'profile', title: 'Signal for each frequency difference' }],
        setup: l => makeViews(l, { lab: '3d', rot: '3d' }),
        draw(u, l) {
            const t = u * PULSE_MS, spin = v => -2 * Math.PI * (9 - S.off / 1000) * v;      // the RF; the protons make 9 turns per ms
            const trailR = [], trailL = [];
            for (let v = 0; v <= u; v += 0.004) { const m = rfRotation(v * PULSE_MS, S.off); trailR.push(m); trailL.push(rotZ(m, spin(v))); }
            const time = `${t.toFixed(2)} ms`;
            const m = rfRotation(t, S.off), we = Math.hypot(B1_HZ, S.off), on = u > 0 && u < 1;
            views.lab.draw({ time, M: rotZ(m, spin(u)), trail: trailL, B0: true, axes: 'lab', turn: spin(u), B1label: 'B₁', B1: on ? rotZ([0.6, 0, 0], spin(u)) : null });
            views.rot.draw({
                time, M: m, trail: trailR, axes: 'rot', turn: 0, B1label: 'B₁', B1: S.off === 0 && on ? [0.6, 0, 0] : null,
                field: S.off !== 0 && u < 1 ? [0.8 * B1_HZ / we, 0, 0.8 * S.off / we] : null
            });
            const after = df => { const e = rfRotation(PULSE_MS, df); return Math.hypot(e[0], e[1]); };
            Plot.draw(l.canvas.profile, {
                x: { min: -1500, max: 1500, label: 'Protons minus RF (Hz)' }, y: { min: 0, max: 1.05, label: 'Signal', ticks: [0, 0.5, 1] },
                series: [{ name: 'Signal after the pulse', color: '#ffffff', width: 2.5, ...curve(after, -1500, 1500, 300) }],
                points: [{ x: S.off, y: after(S.off), color: C.orange, label: say`this pulse: ${pct(after(S.off))}` }]
            });
            if (u === 0) return ['<strong>Before the pulse</strong> M lies along B₀ in both frames.', time];
            if (S.off === 0) return [u < 1 ? '<strong>On resonance.</strong> In the room M spirals down; riding along it simply tips around B₁.' : '<strong>On resonance:</strong> M ends in the transverse plane. Full signal.', time];
            return [u < 1 ? '<strong>Off resonance.</strong> Part of B₀ is left over, so M turns around the tilted field B_eff instead of B₁.' : say`<strong>Off resonance by ${S.off} Hz:</strong> ${pct(after(S.off))} of the maximum signal.`, time];
        }
    }
];

new Lesson({ steps, state: S });
