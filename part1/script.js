/**
 * Part 1: NMR Signal
 *
 * Every picture is a pure function of the animation progress u (0..1) and the
 * settings S, using closed-form Bloch solutions. Precession is clockwise seen
 * from +z (γ > 0), and an RF field along +x′ tips M from +z toward +y′.
 */

const { C, curve } = Plot;
const GAMMA_BAR = 42.577;            // MHz/T
const SURPLUS_PER_T = 3.296;         // γħ/2kT at 310 K, in ppm per tesla

const S = {
    B0: 1.5, T1: 900,                // step 1
    fa: 90,                          // step 2
    T2: 100, df: 5,                  // steps 3-4; df = half-width of the field spread (Hz)
    TE: 40,                          // step 4
    tr: 500, te: 15,                 // step 5
    seq: 'spoiled', faSS: 20, trSS: 10, T1ss: 900, T2ss: 80,
    off: 0                           // RF offset (Hz)
};

// ===================== Physics =====================

const t2prime = () => S.df > 0 ? 1000 / (2 * Math.PI * S.df) : Infinity;       // ms
const t2star = () => 1 / (1 / S.T2 + 1 / t2prime());                          // ms

/** Offsets (Hz) of n spin groups with a Lorentzian spread: gives exponential T2′ decay */
const offsets = n => Array.from({ length: n }, (_, i) => S.df * Math.tan(Math.PI * ((i + 0.5) / n - 0.5)));

/** Net signal of an object spread along the readout gradient; m = 1 at full dephasing */
function gradientDephasing(m) {
    let sum = 0, weight = 0;
    for (let i = -40; i <= 40; i++) {
        const x = i / 40, w = 1 + Math.cos(Math.PI * x);
        sum += w * Math.cos(2 * Math.PI * GRAD_TURNS * x * m);
        weight += w;
    }
    return Math.abs(sum / weight);
}
const GRAD_TURNS = 1.5;
/** Gradient moment: -G until TE/2, then +G, so it crosses zero at TE */
const gradMoment = (t, TE) => (t < TE / 2 ? t : TE - t) / (TE / 2);

const spinEchoSignal = (t, TE) => Math.exp(-t / S.T2 - (t < TE / 2 ? t : Math.abs(t - TE)) / t2prime());
const gradientEchoSignal = (t, TE) => Math.exp(-t / t2star()) * gradientDephasing(gradMoment(t, TE));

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
/** Pulses needed until less than 1% of the initial deviation from the steady state is left */
function pulsesNeeded() {
    const a = S.faSS * DEG;
    const rate = S.seq === 'bssfp'
        ? S.trSS * (Math.cos(a / 2) ** 2 / S.T1ss + Math.sin(a / 2) ** 2 / S.T2ss)
        : S.trSS / S.T1ss - Math.log(Math.max(0.05, Math.cos(a)));
    return clamp(Math.ceil(5 / rate), 12, 400);
}

const PULSE_MS = 1, B1_HZ = 250;     // 1 ms hard pulse, 250 Hz = 5.9 µT → 90° on resonance
/** M in the frame rotating with the RF, t ms into a pulse that is off by df Hz */
function rfRotation(t, df) {
    const w1 = B1_HZ, we = Math.hypot(w1, df);
    const nx = w1 / we, nz = -df / we;                             // RF too fast: the field left over points down
    const th = -2 * Math.PI * we * t / 1000;                        // left-handed about B_eff
    const c = Math.cos(th), s = Math.sin(th);
    return [nx * nz * (1 - c), -nx * s, c + nz * nz * (1 - c)];     // Rodrigues on (0,0,1)
}
const rotZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];

// ===================== Drawing helpers =====================

const pct = v => `${Math.round(v * 100)}%`;
const ms = v => `${v < 10 ? v.toFixed(1) : Math.round(v)} ms`;

/** Slow (blue) → average (grey) → fast (orange) */
function speedColor(f) {
    const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
    const slow = [51, 140, 237], mid = [163, 177, 198], fast = [231, 102, 36];
    return f < 0.5 ? mix(slow, mid, f * 2) : mix(mid, fast, f * 2 - 1);
}

function cornerNote(view, lines) {
    const ctx = view.ctx;
    ctx.font = `12px ${Plot.FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    lines.forEach(([color, text], i) => {
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(14, 16 + i * 19, 5, 0, 2 * Math.PI); ctx.fill();
        ctx.fillStyle = C.muted; ctx.fillText(say(text), 26, 16 + i * 19);
    });
}
const speedLegend = view => cornerNote(view, [[speedColor(1), 'precesses faster'], [speedColor(0.5), 'average'], [speedColor(0), 'precesses slower']]);

const N_SPINS = 110;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
/** Spin directions with density 1 + a·cosθ (a exaggerated so the tilt is visible) */
function spinCloud(a, angle) {
    return Array.from({ length: N_SPINS }, (_, i) => {
        const q = (i + 0.5) / N_SPINS;
        const u = a < 1e-6 ? 2 * q - 1 : (-1 + Math.sqrt(1 - 4 * a * (0.5 - a / 4 - q))) / a;
        const s = Math.sqrt(Math.max(0, 1 - u * u)), p = i * GOLDEN - angle;
        return { v: [s * Math.cos(p), s * Math.sin(p), u], color: C.blue, alpha: 0.42 };
    });
}

let views = {};
const makeViews = (lesson, spec) => { views = {}; for (const id in spec) views[id] = new SpinView(lesson.canvas[id], spec[id]); };

// ===================== Steps =====================

const steps = [
    {
        id: 'magnet', nav: 'Magnet',
        question: 'Why put the patient in a magnet?',
        lead: 'Each hydrogen proton is a tiny magnet. Without a field they point every way and cancel out. Switch the field on and watch the sum, M.',
        predict: {
            q: 'Once B₀ is on, what do the protons do?',
            options: ['They all line up along B₀', 'They stay spread out, with a tiny surplus toward B₀', 'They stop moving'],
            answer: 1,
            feedback: 'Heat keeps them spread out. The surplus at 1.5 T is only about 5 per million, but there are so many protons that it adds up to a measurable M.'
        },
        run: 'Switch B₀ on', duration: 9000,
        controls: [
            { type: 'range', key: 'B0', label: 'Field strength B₀', min: 0.5, max: 3, step: 0.5, fmt: v => `${v} T` },
            { type: 'readout', html: s => say`Surplus pointing along B₀: <strong>${(SURPLUS_PER_T * s.B0).toFixed(1)} per million</strong>` }
        ],
        advanced: [{ type: 'range', key: 'T1', label: 'Tissue T1', min: 200, max: 3000, step: 50, fmt: v => `${v} ms` }],
        explain: `
            <p><b>Why M grows slowly.</b> The balance shifts as protons exchange energy with their surroundings (T1 relaxation): M<sub>z</sub> = M₀(1 − e<sup>−t/T1</sup>). After one T1 it reaches 63%, after five T1 it is complete.</p>
            <p><b>Why a stronger magnet helps.</b> M₀ is proportional to B₀, so 3 T starts with twice the magnetization of 1.5 T.</p>
            <p><b>A common misconception.</b> Textbook drawings show protons locked either "up" or "down". In tissue they point in all directions and only their average leans toward B₀. That average, M, is all that MRI ever measures.</p>
            <p><b>About the picture.</b> The lean and the M arrow are enlarged about 100,000 times, and precession (64 million turns per second at 1.5 T) is slowed.</p>`,
        views: [{ id: 'spin', title: 'Protons and their sum M', sub: 'drag to rotate' }],
        plots: [{ id: 'mz', title: 'Net magnetization along B₀' }],
        setup: l => makeViews(l, { spin: '3d' }),
        draw(u, l) {
            const T = 5 * S.T1, t = u * T, grown = 1 - Math.exp(-t / S.T1), M0 = SURPLUS_PER_T * S.B0;
            const on = u > 0;
            views.spin.draw({
                spins: spinCloud(0.75 * grown * S.B0 / 3, 2 * Math.PI * 7 * S.B0 / 1.5 * u),
                M: [0, 0, 1.05 * grown * S.B0 / 3], Mlabel: grown > 0.05 ? 'M' : 'M = 0', B0: on, axes: 'lab'
            });
            const theory = curve(x => M0 * (1 - Math.exp(-x / S.T1)), 0, T);
            const done = curve(x => M0 * (1 - Math.exp(-x / S.T1)), 0, Math.max(t, 1e-6), 120);
            Plot.draw(l.canvas.mz, {
                x: { min: 0, max: T, label: 'Time in the magnet (ms)', short: 'Time (ms)' },
                y: { min: 0, max: 12, label: 'Mz (ppm)', ticks: [0, 5, 10] },
                series: [
                    { name: 'Mz', color: C.blue, ...(on ? done : { xs: [], ys: [] }), end: true, width: 3 },
                    { name: 'M₀(1 − e^(−t/T1))', color: C.muted, dash: [6, 4], width: 1.5, ...theory }
                ],
                vlines: [{ x: S.T1, label: `T1 = ${S.T1} ms: 63%`, dash: [6, 4] }],
                hlines: [{ y: M0, label: say`M₀ = ${M0.toFixed(1)} ppm` }]
            });
            const time = on ? ms(t) : '';
            if (!on) return ['<strong>No field.</strong> The protons point every way, so they cancel: M = 0.', time];
            if (u < 0.08) return ['<strong>Field on.</strong> Every proton starts to precess around B₀. The sum is still almost zero.', time];
            if (u < 0.7) return ['<strong>T1 relaxation.</strong> Slightly more protons lean toward B₀, so M grows along it.', time];
            return [say`<strong>Equilibrium.</strong> The surplus is only ${M0.toFixed(0)} per million, yet 1 mL of water holds about 7 × 10²² protons. M is now big enough to use.`, time];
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
            <p><b>Resonance.</b> The RF pulse must match the precession (Larmor) frequency, f = 42.58 MHz/T × B₀: 63.9 MHz at 1.5 T. See the Resonance step for what happens otherwise.</p>
            <p><b>Induction.</b> A magnet that swings past a coil induces a voltage in it (Faraday's law). M tipped into the transverse plane does this 64 million times a second. That voltage is the MR signal.</p>
            <p><b>Flip angle.</b> α = γB₁τ: a stronger or longer pulse tips M further. A 90° pulse of 1 ms needs only about 5.9 µT.</p>
            <p><b>About the picture.</b> A real 1 ms pulse holds about 64,000 turns; here there are four. The few turns drawn after it last under 0.2 µs, far too short for any decay to show. Decay is the next step.</p>`,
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
                series: [{ name: 'Coil voltage', color: C.yellow, ...curve(x => volt(x / TURNS), 0, Math.max(1e-6, u * TURNS), 500), end: u > 0, width: 2.5 }],
                hlines: u >= PULSE ? [{ y: Math.sin(a), label: `sin α = ${Math.sin(a).toFixed(2)}` }] : []
            });
            if (u === 0) return '<strong>M is still.</strong> A steady magnet induces no voltage, so there is no signal.';
            if (inPulse) return say`<strong>RF on.</strong> B₁ turns at the same speed as M and tips it a little further each turn: now ${Math.round(S.fa * phase(u, 0, PULSE))}°.`;
            if (Math.sin(a) < 0.03) return '<strong>180°: no signal.</strong> M points against B₀, so nothing sweeps past the coil.';
            return say`<strong>RF off: this is the MR signal.</strong> The transverse part of M (${pct(Math.sin(a))}) sweeps past the coil and induces a voltage.`;
        }
    },
    {
        id: 'fid', nav: 'Decay',
        question: 'Why does the signal fade so fast?',
        lead: 'Look down along B₀ and turn along with the average proton. Each arrow is a group of protons that shares one local field, so one speed.',
        predict: {
            q: 'After a 90° pulse the protons keep precessing. Why is the signal gone within tens of milliseconds?',
            options: ['M has already returned along B₀ (T1)', 'The groups fall out of step and cancel', 'The coil is switched off'],
            answer: 1,
            feedback: 'The arrows are nearly as long as before, but they point in different directions, so their sum shrinks. T1 recovery is far slower.'
        },
        run: 'Tip M by 90°', duration: 9000,
        controls: [
            { type: 'range', key: 'df', label: 'Field unevenness', min: 0, max: 20, step: 1, fmt: v => `±${v} Hz` },
            { type: 'readout', html: s => say`T2 = <strong>${s.T2} ms</strong>, the signal fades with T2* = <strong>${ms(t2star())}</strong>` }
        ],
        advanced: [{ type: 'range', key: 'T2', label: 'Tissue T2', min: 30, max: 300, step: 10, fmt: v => `${v} ms` }],
        explain: `
            <p><b>Two causes of dephasing.</b></p>
            <ul>
                <li><b>T2:</b> random jostling between molecules. It cannot be undone; here it shortens every arrow.</li>
                <li><b>T2′:</b> fixed field differences from the magnet, air, iron or calcium. The groups run at steady but different speeds; here they fan out.</li>
            </ul>
            <p>Together they give T2*: 1/T2* = 1/T2 + 1/T2′. The decaying signal is the <b>free induction decay (FID)</b>.</p>
            <p><b>Turning frame.</b> The view turns with the average Larmor frequency, so an average group stands still. The thin curve is the received signal as an oscillation, drawn at a far lower frequency than the real one.</p>
            <p>The spread is a Lorentzian line with half-width Δf, so 1/T2′ = 2πΔf.</p>`,
        views: [{ id: 'spin', title: 'Looking down along B₀', sub: 'turning with the average proton' }],
        plots: [{ id: 'fid', title: 'Free induction decay (FID)' }],
        setup: l => makeViews(l, { spin: 'top' }),
        draw(u, l) {
            const T = clamp(5 * t2star(), 30, 300), t = u * T, n = 13;
            const e2 = Math.exp(-t / S.T2), sig = Math.exp(-t / t2star());
            const spins = offsets(n).map((f, i) => {
                const p = Math.PI / 2 - 2 * Math.PI * f * t / 1000;
                return { v: [e2 * Math.cos(p), e2 * Math.sin(p), 0], color: speedColor(i / (n - 1)), arrow: true, alpha: 0.85 };
            });
            views.spin.draw({ spins, M: [0, sig, 0], Mlabel: '', sum: say`Sum = ${pct(sig)}`, axes: 'rot' });
            speedLegend(views.spin);
            const upto = Math.max(t, 1e-6), env = x => Math.exp(-x / t2star());
            Plot.draw(l.canvas.fid, {
                x: { min: 0, max: T, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' },
                y: { min: -1.05, max: 1.05, label: 'Signal', ticks: [-1, 0, 1] },
                series: [
                    { name: 'Received signal', color: C.yellow, width: 1.2, alpha: 0.75, ...curve(x => env(x) * Math.cos(2 * Math.PI * 14 * x / T), 0, upto, 500) },
                    { name: 'Size of the sum (T2*)', color: C.blue, width: 3, end: true, ...curve(env, 0, upto) },
                    { name: 'T2 alone (perfect field)', color: C.muted, dash: [6, 4], width: 1.5, ...curve(x => Math.exp(-x / S.T2), 0, T) }
                ],
                vlines: [{ x: t2star(), label: `T2* = ${ms(t2star())}: 37%`, dash: [6, 4] }]
            });
            if (u === 0) return ['<strong>Right after the pulse</strong> all groups point the same way: full signal.', '0 ms'];
            if (S.df === 0) return ['<strong>Perfect field.</strong> No fanning out; only T2 shrinks the arrows.', ms(t)];
            if (u < 0.35) return ['<strong>Fanning out.</strong> Faster groups pull ahead, slower ones fall behind. The arrows start to cancel.', ms(t)];
            return [say`<strong>Out of step.</strong> The arrows still have ${pct(e2)} of their length, but their sum is down to ${pct(sig)}.`, ms(t)];
        }
    },
    {
        id: 'echo', nav: 'Echo',
        question: 'Can we get the lost signal back?',
        lead: 'Fixed field differences dephase the groups in an orderly way, so that part can be reversed. Compare two ways to make an echo.',
        predict: {
            q: 'Some groups run ahead, others lag. How do you bring them back in step?',
            options: ['Wait until they meet again', 'Flip the fan over with a 180° pulse, so the leaders are now behind', 'Send a stronger 90° pulse'],
            answer: 1,
            feedback: 'After the flip the fast groups start from behind and catch up exactly at TE. Without a 180° pulse (gradient echo) the field differences are never undone.'
        },
        run: 'Make the echoes', duration: 11000,
        controls: [
            { type: 'range', key: 'TE', label: 'Echo time TE', min: 10, max: 120, step: 2, fmt: v => `${v} ms` },
            { type: 'readout', html: s => say`At TE: spin echo <strong>${pct(Math.exp(-s.TE / s.T2))}</strong>, gradient echo <strong>${pct(Math.exp(-s.TE / t2star()))}</strong>` }
        ],
        advanced: [
            { type: 'range', key: 'df', label: 'Field unevenness', min: 0, max: 20, step: 1, fmt: v => `±${v} Hz` },
            { type: 'range', key: 'T2', label: 'Tissue T2', min: 30, max: 300, step: 10, fmt: v => `${v} ms` }
        ],
        explain: `
            <p><b>Spin echo.</b> The 180° pulse mirrors the fan at TE/2. Whatever a group gained in the first half it loses in the second, so the echo height depends on T2 only: e<sup>−TE/T2</sup>.</p>
            <p><b>Gradient echo.</b> There is no 180° pulse. A gradient dephases the groups on purpose and is then reversed. It undoes its own effect, but not the field differences, so the echo height follows T2*: e<sup>−TE/T2*</sup>.</p>
            <p><b>In the clinic.</b> That is why blood products, calcium and tissue next to air are dark on gradient echo, T2* and SWI images, but much less so on spin echo.</p>
            <p>For clarity the spin-echo side leaves out its readout gradient, so only the field differences are visible.</p>`,
        views: [
            { id: 'se', title: 'Spin echo', sub: '90° then 180°' },
            { id: 'gre', title: 'Gradient echo', sub: 'gradient reversed, no 180°' }
        ],
        plots: [{ id: 'echo', title: 'Signal of both sequences' }],
        setup: l => makeViews(l, { se: 'top', gre: 'top' }),
        draw(u, l) {
            const { TE } = S, n = 13, flipA = 0.36, flipB = 0.46;
            const flip = phase(u, flipA, flipB);
            const t = u < flipA ? TE / 2 * u / flipA : lerp(TE / 2, 1.5 * TE, phase(u, flipB, 1));
            const e2 = Math.exp(-t / S.T2), off = offsets(n);

            const se = off.map((f, i) => {
                const first = -2 * Math.PI * f * Math.min(t, TE / 2) / 1000;
                const second = -2 * Math.PI * f * Math.max(0, t - TE / 2) / 1000;
                const color = speedColor(i / (n - 1));
                // 180° about y′: the fan turns over, x → −x (phase about +y′ is mirrored)
                const x1 = -Math.sin(first) * Math.cos(Math.PI * flip), y1 = Math.cos(first);
                const v = [x1 * Math.cos(second) - y1 * Math.sin(second), x1 * Math.sin(second) + y1 * Math.cos(second), 0];
                return { v: v.map(c => c * e2), color, arrow: true, alpha: 0.85 };
            });
            const m = gradMoment(t, TE);
            const gre = off.map((f, i) => {
                const x = 2 * ((i * 5) % n) / (n - 1) - 1;      // position along the gradient, unrelated to f
                const p = Math.PI / 2 - 2 * Math.PI * (f * t / 1000 + GRAD_TURNS * x * m);
                return { v: [e2 * Math.cos(p), e2 * Math.sin(p), 0], color: speedColor(i / (n - 1)), arrow: true, alpha: 0.85 };
            });
            const sSE = spinEchoSignal(t, TE), sGRE = gradientEchoSignal(t, TE);
            views.se.draw({ spins: se, M: [0, sSE, 0], Mlabel: '', sum: say`Sum = ${pct(sSE)}`, axes: 'rot' });
            views.gre.draw({ spins: gre, M: [0, sGRE, 0], Mlabel: '', sum: say`Sum = ${pct(sGRE)}`, axes: 'rot' });
            speedLegend(views.se);

            const upto = Math.max(t, 1e-6);
            Plot.draw(l.canvas.echo, {
                x: { min: 0, max: 1.5 * TE, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' },
                y: { min: 0, max: 1.05, label: 'Signal', ticks: [0, 0.5, 1] },
                series: [
                    { name: 'Spin echo', color: C.blue, width: 3, end: true, ...curve(x => spinEchoSignal(x, TE), 0, upto, 400) },
                    { name: 'Gradient echo', color: C.orange, width: 3, end: true, ...curve(x => gradientEchoSignal(x, TE), 0, upto, 400) },
                    { name: 'T2 decay', color: C.aqua, dash: [6, 4], width: 1.5, ...curve(x => Math.exp(-x / S.T2), 0, 1.5 * TE) },
                    { name: 'T2* decay', color: C.yellow, dash: [3, 4], width: 1.5, ...curve(x => Math.exp(-x / t2star()), 0, 1.5 * TE) }
                ],
                vlines: [
                    { x: TE / 2, label: 'TE/2: 180° | gradient flips', dash: [6, 4] },
                    { x: TE, label: 'TE', dash: [6, 4] }
                ],
                points: t >= TE ? [
                    { x: TE, y: Math.exp(-TE / S.T2), color: C.blue, label: pct(Math.exp(-TE / S.T2)) },
                    { x: TE, y: Math.exp(-TE / t2star()), color: C.orange, label: pct(Math.exp(-TE / t2star())) }
                ] : []
            });
            const time = ms(t);
            if (u === 0) return ['<strong>Right after the 90° pulse</strong> both have full signal.', time];
            if (S.df === 0 && t < TE * 0.97) return ['<strong>Perfect field.</strong> Spin echo: there is nothing to refocus. Gradient echo: the gradient spreads the arrows and then brings them all back.', time];
            if (u < flipA) return ['<strong>Both fan out.</strong> Spin echo: field differences alone. Gradient echo: a gradient adds extra spread on purpose.', time];
            if (u < flipB) return ['<strong>TE/2.</strong> Spin echo: the 180° pulse turns the fan over, so the leaders are now behind. Gradient echo: the gradient is reversed instead.', time];
            if (t < TE * 0.97) return ['<strong>Coming back.</strong> Spin echo: the fast groups catch up. Gradient echo: only the gradient spread is undone.', time];
            if (S.df === 0) return [t < TE * 1.1 ? '<strong>Echo.</strong> Without field differences both echoes reach the T2 curve.' : '<strong>After TE</strong> only the gradient echo dephases again; the spin echo just keeps fading with T2.', time];
            if (t < TE * 1.1) return [say`<strong>Echo.</strong> The spin echo recovers to the T2 curve (${pct(Math.exp(-TE / S.T2))}); the gradient echo only reaches the T2* curve (${pct(Math.exp(-TE / t2star()))}).`, time];
            return ['<strong>After TE</strong> both dephase again. The scanner reads the signal in a window centred on TE.', time];
        }
    },
    {
        id: 'image', nav: 'Brightness',
        question: 'So what does this mean for the image?',
        lead: 'Tissues differ in T1 and T2. The time between pulses (TR) and the echo time (TE) decide which difference you see.',
        predict: {
            q: 'CSF recovers slowly (long T1) and fades slowly (long T2). How does it look with a long TR and a long TE?',
            options: ['Dark', 'Bright', 'The same as white matter'],
            answer: 1,
            feedback: 'The long TR gives CSF time to recover, and at a long TE it is the tissue that has faded least. This is a T2-weighted image.'
        },
        controls: [
            {
                type: 'presets', label: 'Weighting', items: [
                    { label: 'T1-weighted', set: { tr: 500, te: 15 } },
                    { label: 'T2-weighted', set: { tr: 5000, te: 100 } },
                    { label: 'Proton density', set: { tr: 5000, te: 15 } }
                ]
            },
            { type: 'range', key: 'tr', label: 'TR', min: 100, max: 6000, step: 100, fmt: v => `${v} ms` },
            { type: 'range', key: 'te', label: 'TE', min: 5, max: 200, step: 5, fmt: v => `${v} ms` },
            {
                type: 'readout', html: s => {
                    const wm = Brain.signal(Brain.tissues.wm, s.tr, s.te), csf = Brain.signal(Brain.tissues.csf, s.tr, s.te);
                    return say`White matter <strong>${wm.toFixed(2)}</strong>, CSF <strong>${csf.toFixed(2)}</strong>`;
                }
            }
        ],
        explain: `
            <p><b>Short TR</b> keeps slow tissues from recovering, so T1 differences show: CSF is dark. <b>Long TE</b> lets fast-decaying tissues fade, so T2 differences show: CSF is bright.</p>
            <p><b>Long TR with short TE</b> removes most of both, leaving proton density.</p>
            <p>The brain is computed from S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup> with T1/T2 of 600/80 ms for white matter and 4500/2200 ms for CSF (1.5 T).</p>`,
        views: [{ id: 'brain', title: 'Spin-echo image' }, { id: 'rec', title: '1. Between pulses: T1 recovery' }, { id: 'dec', title: '2. After the pulse: T2 decay' }],
        plots: [],
        link: { label: 'Continue: Part 2, Contrast →', href: '../part2/index.html' },
        setup: l => Brain.load().then(() => { if (l.step.id === 'image') l.redraw(); }),
        draw(u, l) {
            const { wm, csf } = Brain.tissues, { tr, te } = S;
            const img = Brain.spinEcho(256, tr, te);
            if (img) Plot.image(l.canvas.brain, img, 256, { max: Math.max(...Object.values(Brain.tissues).map(t => Brain.signal(t, tr, te))), smooth: true });
            const mz = t => x => t.pd * (1 - Math.exp(-x / t.T1)), sig = t => x => mz(t)(tr) * Math.exp(-x / t.T2);
            const two = (f, max) => [
                { name: 'White matter', color: C.orange, width: 3, ...curve(f(wm), 0, max) },
                { name: 'CSF', color: C.blue, width: 3, ...curve(f(csf), 0, max) }
            ];
            Plot.draw(l.canvas.rec, {
                x: { min: 0, max: 6000, label: 'Time since the last pulse (ms)', short: 'Time (ms)' },
                y: { min: 0, max: 1, label: 'Recovered Mz' }, series: two(mz, 6000),
                vlines: [{ x: tr, label: `TR = ${tr}` }],
                points: [wm, csf].map((t, i) => ({ x: tr, y: mz(t)(tr), color: [C.orange, C.blue][i], label: mz(t)(tr).toFixed(2) }))
            });
            Plot.draw(l.canvas.dec, {
                x: { min: 0, max: 200, label: 'Time after the 90° pulse (ms)', short: 'Time (ms)' },
                y: { min: 0, max: 1, label: 'Signal' }, series: two(sig, 200),
                vlines: [{ x: te, label: `TE = ${te}` }],
                points: [wm, csf].map((t, i) => ({ x: te, y: sig(t)(te), color: [C.orange, C.blue][i], label: sig(t)(te).toFixed(2) }))
            });
            const a = sig(wm)(te), b = sig(csf)(te);
            const got = tissue => pct(1 - Math.exp(-tr / tissue.T1));
            if (b > a * 1.15) return say`<strong>CSF is brighter than white matter.</strong> CSF has recovered to ${got(csf)} within TR and hardly fades until TE, while white matter fades fast.`;
            if (a > b * 1.15) return say`<strong>White matter is brighter than CSF.</strong> Within TR white matter has recovered to ${got(wm)}, but CSF only to ${got(csf)}.`;
            return '<strong>Little contrast between CSF and white matter</strong> at this TR and TE: the T1 and T2 effects roughly cancel.';
        }
    },
    {
        id: 'steady', nav: 'Steady state', extra: true,
        question: 'What if the next pulse comes before M has recovered?',
        lead: 'Fast sequences repeat small pulses every few milliseconds. The first pulses give changing signal, then recovery and tipping balance out.',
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
            <p><b>Spoiled GRE</b> destroys leftover transverse magnetization before each pulse. Signal: sin α (1 − E₁)/(1 − E₁ cos α) with E₁ = e<sup>−TR/T1</sup>. It is T1-weighted when α is larger than the Ernst angle.</p>
            <p><b>Balanced SSFP</b> keeps it and reuses it. Its signal depends on T2/T1, so fluid and blood are bright (cardiac cine). An α/2 pulse half a TR before the train avoids large oscillations. Shown on resonance; off resonance, dark bands appear.</p>
            <p>The number of pulses shown adjusts to how long the steady state takes to build up.</p>`,
        views: [{ id: 'spin', title: 'M from pulse to pulse', sub: 'drag to rotate' }],
        plots: [{ id: 'train', title: 'Signal after each pulse' }, { id: 'curve', title: 'Steady state for each flip angle' }],
        setup: l => makeViews(l, { spin: '3d' }),
        draw(u, l) {
            const n = pulsesNeeded(), { seq, faSS, trSS, T1ss, T2ss } = S;
            const pulses = steadyState(seq, faSS, trSS, T1ss, T2ss, n);
            // The first pulses play slowly, later ones ever faster
            const pos = u >= 1 ? n - 1e-6 : n * (Math.exp(4 * u) - 1) / (Math.exp(4) - 1);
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
            views.spin.draw({ M: [0, sign * y, z], B0: true, axes: 'rot', B1: u > 0 && f < 0.4 && i < 12 ? [0.6 * sign, 0, 0] : null });
            const shown = u === 0 ? 0 : i + 1;
            const max = 1.15 * Math.max(...pulses.map(q => q.y), steadySignal(seq, faSS, trSS, T1ss, T2ss));
            Plot.draw(l.canvas.train, {
                x: { min: 1, max: n, label: 'Pulse number', short: 'Pulse', ticks: n < 30 ? [1, 5, 10, 15, 20, 25].filter(k => k <= n) : undefined }, y: { min: 0, max, label: 'Signal' },
                series: [{ name: 'Signal', color: C.blue, width: 2.5, end: true, xs: pulses.slice(0, shown).map((_, k) => k + 1), ys: pulses.slice(0, shown).map(q => q.y) }],
                hlines: [{ y: steadySignal(seq, faSS, trSS, T1ss, T2ss), label: 'Steady state' }]
            });
            const ernst = Math.acos(Math.exp(-trSS / T1ss)) / DEG;
            const spoiled = curve(a => steadySignal('spoiled', a, trSS, T1ss, T2ss), 0, 90), bssfp = curve(a => steadySignal('bssfp', a, trSS, T1ss, T2ss), 0, 90);
            Plot.draw(l.canvas.curve, {
                x: { min: 0, max: 90, label: 'Flip angle (°)', short: 'α (°)' }, y: { min: 0, max: 1.2 * Math.max(...spoiled.ys, ...bssfp.ys), label: 'Signal' },
                series: [{ name: 'Spoiled GRE', color: C.orange, ...spoiled }, { name: 'Balanced SSFP', color: C.aqua, ...bssfp }],
                vlines: [{ x: ernst, label: say`Ernst ${ernst.toFixed(0)}°`, dash: [6, 4] }],
                points: [{ x: faSS, y: steadySignal(seq, faSS, trSS, T1ss, T2ss), color: seq === 'spoiled' ? C.orange : C.aqua, label: 'now' }]
            });
            const time = u ? say`pulse ${i + 1} of ${n}` : '';
            if (u === 0) return ['<strong>Full magnetization</strong> before the first pulse.', time];
            if (Math.abs(p.y / steadySignal(seq, faSS, trSS, T1ss, T2ss) - 1) > 0.15) return ['<strong>Approach.</strong> Each pulse uses up part of M and T1 restores only a little before the next one.', time];
            return [say`<strong>Steady state.</strong> What each pulse removes, relaxation now restores: signal ${steadySignal(seq, faSS, trSS, T1ss, T2ss).toFixed(3)}.`, time];
        }
    },
    {
        id: 'resonance', nav: 'Resonance', extra: true,
        question: 'Why must the RF match the Larmor frequency?',
        lead: 'The same 1 ms pulse, seen twice: standing in the room, and riding along with the RF. Riding along, precession disappears and the pulse becomes simple.',
        predict: {
            q: 'The RF is 1000 Hz off. What does the "90°" pulse do to M?',
            options: ['It still tips M by 90°', 'It barely tips M', 'It tips M by 180°'],
            answer: 1,
            feedback: 'Off resonance M circles around the tilted effective field and ends up close to where it started. Slice selection uses exactly this effect.'
        },
        run: 'Send the RF pulse', duration: 7000,
        controls: [
            { type: 'range', key: 'off', label: 'RF error (off resonance)', min: -1000, max: 1000, step: 50, fmt: v => `${v > 0 ? '+' : ''}${v} Hz` },
            { type: 'readout', html: s => { const m = rfRotation(PULSE_MS, s.off); return say`Signal after the pulse: <strong>${pct(Math.hypot(m[0], m[1]))}</strong> of the maximum`; } }
        ],
        explain: `
            <p><b>Rotating frame.</b> Seen from a frame that turns with the RF, B₁ stands still. On resonance B₀ drops out completely and M simply turns around B₁.</p>
            <p><b>Off resonance</b> part of B₀ remains, so M turns around the tilted field B_eff instead. The further off resonance, the less M leaves the direction of B₀.</p>
            <p><b>Why it matters.</b> With a gradient switched on, the Larmor frequency differs from place to place, so one RF pulse excites only the slice whose frequency it matches (Part 3).</p>
            <p>The pulse is a 1 ms rectangular pulse with B₁ = 5.9 µT (250 Hz), a 90° pulse on resonance.</p>`,
        views: [{ id: 'lab', title: 'Standing in the room', sub: 'laboratory frame' }, { id: 'rot', title: 'Riding along with the RF', sub: 'rotating frame' }],
        plots: [{ id: 'profile', title: 'Signal for each RF error' }],
        setup: l => makeViews(l, { lab: '3d', rot: '3d' }),
        draw(u, l) {
            const t = u * PULSE_MS, spin = v => -2 * Math.PI * 9 * v;
            const trailR = [], trailL = [];
            for (let v = 0; v <= u; v += 0.004) { const m = rfRotation(v * PULSE_MS, S.off); trailR.push(m); trailL.push(rotZ(m, spin(v))); }
            const m = rfRotation(t, S.off), we = Math.hypot(B1_HZ, S.off), on = u > 0 && u < 1;
            views.lab.draw({ M: rotZ(m, spin(u)), trail: trailL, B0: true, axes: 'lab', B1: on ? rotZ([0.6, 0, 0], spin(u)) : null });
            views.rot.draw({
                M: m, trail: trailR, axes: 'rot', B1: S.off === 0 && on ? [0.6, 0, 0] : null,
                field: S.off !== 0 ? [0.8 * B1_HZ / we, 0, -0.8 * S.off / we] : null
            });
            const after = df => { const e = rfRotation(PULSE_MS, df); return Math.hypot(e[0], e[1]); };
            Plot.draw(l.canvas.profile, {
                x: { min: -1500, max: 1500, label: 'RF error (Hz)' }, y: { min: 0, max: 1.05, label: 'Signal', ticks: [0, 0.5, 1] },
                series: [{ name: 'Signal after the pulse', color: C.blue, width: 2.5, ...curve(after, -1500, 1500, 300) }],
                points: [{ x: S.off, y: after(S.off), color: C.orange, label: say`this pulse: ${pct(after(S.off))}` }]
            });
            const time = `${t.toFixed(2)} ms`;
            if (u === 0) return ['<strong>Before the pulse</strong> M lies along B₀ in both frames.', time];
            if (S.off === 0) return [u < 1 ? '<strong>On resonance.</strong> In the room M spirals down; riding along it simply tips around B₁.' : '<strong>On resonance:</strong> M ends in the transverse plane. Full signal.', time];
            return [u < 1 ? '<strong>Off resonance.</strong> M turns around the tilted field B_eff instead of B₁.' : say`<strong>Off resonance by ${S.off} Hz:</strong> ${pct(after(S.off))} of the maximum signal.`, time];
        }
    }
];

new Lesson({ steps, state: S });
