/**
 * Part 2.1: Image Weighting
 * From relaxation to the brightness of a pixel (TR, TE), and what happens when
 * the next pulse comes before M has recovered (steady state).
 */

const { C, curve } = Plot;

const S = {
    tr: 500, te: 15,                                            // step 1
    seq: 'spoiled', faSS: 20, trSS: 10, T1ss: 900, T2ss: 80     // step 2
};

const pct = v => `${Math.round(v * 100)}%`;
let view = null;

// ===================== Steady state =====================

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

// ===================== Steps =====================

const steps = [
    {
        id: 'image', nav: 'Brightness',
        question: 'What decides how bright a tissue is?',
        lead: 'A 90° pulse uses up the M along B₀, and it grows back with T1. TR is the time it gets before the next pulse. TE is the time from the pulse until the signal is read; meanwhile the signal fades with T2. Tissues differ in T1 and T2.',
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
            <p>The brain is computed from S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup> with PD, T1 and T2 of 0.7, 600 ms and 80 ms for white matter and 1.0, 4500 ms and 2200 ms for CSF (1.5 T). Because of its lower PD, the recovery curve of white matter levels off at 0.7.</p>
            <p><b>About the picture.</b> The image is always scaled so that the brightest tissue is white. Compare the tissues within one image; the numbers and curves show the true signal.</p>`,
        views: [{ id: 'brain', title: 'Spin-echo image', sub: 'scaled to the brightest tissue', cls: 'wide' }, { id: 'rec', title: '1. Between pulses: T1 recovery' }, { id: 'dec', title: '2. After the pulse: T2 decay' }],
        plots: [],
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
            if (a > b * 1.15) return say`<strong>White matter is brighter than CSF.</strong> Within TR white matter has recovered to ${got(wm)} of its own maximum, but CSF only to ${got(csf)}.`;
            if (tr >= 4000) return say`<strong>Mostly proton density.</strong> A long TR and a short TE leave little T1 or T2 contrast, so the tissues look alike. CSF has the most protons but has recovered only to ${got(csf)}, so it does not stand out.`;
            return '<strong>Little contrast between CSF and white matter</strong> at this TR and TE: the T1 and T2 effects roughly cancel.';
        }
    },
    {
        id: 'steady', nav: 'Steady state',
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
        link: { label: 'Continue: Tissue contrast →', href: 'index.html' },
        setup: l => { view = new SpinView(l.canvas.spin); },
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
            view.draw({
                M: [0, zoom * sign * y, zoom * z], sum: zoom > 1 ? say`M enlarged ×${Math.round(zoom)}` : '',
                B0: true, axes: 'rot', B1: u > 0 && f < 0.4 && (i < 12 || u >= 0.75) ? [0.6 * sign, 0, 0] : null
            });
            const shown = u === 0 ? 0 : i + 1;
            const max = 1.15 * Math.max(...pulses.map(q => q.y), steadySignal(seq, faSS, trSS, T1ss, T2ss));
            Plot.draw(l.canvas.train, {
                x: { min: 1, max: n, label: 'Pulse number', short: 'Pulse', ticks: n < 30 ? [1, 5, 10, 15, 20, 25].filter(k => k <= n) : undefined }, y: { min: 0, max, label: 'Signal' },
                series: [{ name: 'Signal', color: seq === 'spoiled' ? C.orange : C.aqua, width: 2.5, end: true, xs: pulses.slice(0, shown).map((_, k) => k + 1), ys: pulses.slice(0, shown).map(q => q.y) }],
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
            if (Math.abs(p.y / steadySignal(seq, faSS, trSS, T1ss, T2ss) - 1) > 0.05) return ['<strong>Approach.</strong> Each pulse uses up part of M and T1 restores only a little before the next one.', time];
            return [say`<strong>Steady state.</strong> What each pulse removes, relaxation now restores: signal ${steadySignal(seq, faSS, trSS, T1ss, T2ss).toFixed(3)}.`, time];
        }
    }
];

new Lesson({ steps, state: S });
