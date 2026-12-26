/**
 * Part 6: MR Spectroscopy
 *
 * Each metabolite is a decaying oscillation; the spectrum is the FFT of their sum.
 * Concentrations and T2 are typical adult brain values at 3 T, rounded for teaching.
 * Glx and mI are strongly coupled multiplets; here they are single broadened lines
 * with a short effective T2, which is how they behave on routine short/long-TE scans.
 */

const { C, curve } = Plot;
const GAMMA_BAR = 42.577;                 // MHz/T, so 1 ppm = 42.577·B0 Hz
const WATER = 4.7;                        // ppm at body temperature
const J_LAC = 6.93;                       // Hz

const S = {
    B0: 3,                                // step 1
    lw: 4, wsup: true, vox: 20, nsa: 64,  // step 3 (Hz, -, mm, averages)
    te: 144,                              // step 4
    kase: 'a', answer: false, ref: true, teRead: 144   // step 5
};

// amp = concentration (mM) × number of protons; extra = additional multiplet width (Hz)
const PEAKS = {
    NAA: { ppm: 2.01, amp: 10 * 3, T2: 250, name: 'N-acetylaspartate', role: 'healthy neurons' },
    Cr: { ppm: 3.03, amp: 8 * 3, T2: 150, name: 'Creatine', role: 'energy store, rough reference' },
    Cr2: { ppm: 3.91, amp: 8 * 2, T2: 130, partOf: 'Cr' },
    Cho: { ppm: 3.2, amp: 1.7 * 9, T2: 220, name: 'Choline', role: 'membrane turnover' },
    mI: { ppm: 3.56, amp: 6 * 3, T2: 60, extra: 6, name: 'Myo-inositol', role: 'glial cells' },
    Glx: { ppm: 2.35, amp: 10 * 2, T2: 60, extra: 18, name: 'Glutamate + glutamine', role: 'neurotransmission' },
    Lac: { ppm: 1.33, amp: 3, T2: 240, J: J_LAC, mM: 0, name: 'Lactate', role: 'anaerobic metabolism' },
    Lip: { ppm: 1.28, amp: 40, T2: 50, extra: 25, mM: 0, name: 'Lipids', role: 'necrosis' },
    Lip2: { ppm: 0.9, amp: 22, T2: 50, extra: 25, mM: 0, partOf: 'Lip' },
    Ace: { ppm: 1.92, amp: 3, T2: 200, mM: 0 },
    Suc: { ppm: 2.4, amp: 4, T2: 200, mM: 0 },
    Ala: { ppm: 1.47, amp: 3, T2: 200, J: 7.2, mM: 0 },
    AA: { ppm: 0.9, amp: 6, T2: 200, J: 7, extra: 5, mM: 0 }
};
/** Step 3: the voxel lies in the white matter beside the right atrium, far from scalp fat; units of common/head.js */
const head = new HeadSlice(), VOXEL = { x: 172, y: 308 };

/** Multipliers on normal levels (NAA…Glx) or concentrations in mM (Lac, Ace, Suc, Ala, AA); Lip relative */
const NORMAL = {};
const TUMOUR = { NAA: 0.3, Cr: 0.6, Cho: 2.2, mI: 0.9, Glx: 0.8, Lac: 5, Lip: 0.6 };
const CASES = {
    a: { label: 'Case A', levels: TUMOUR, dx: 'High-grade glioma', why: 'Choline is up (membrane turnover) and NAA is down (neurons lost). Lactate points to hypoxia; lipid, visible at short TE, points to necrosis.' },
    b: { label: 'Case B', levels: { NAA: 0.35, Cr: 0.65, Cho: 0.8, mI: 0.7, Glx: 0.6, Lac: 14 }, dx: 'Recent infarct', why: 'A large lactate doublet from anaerobic metabolism and low NAA, while choline is not raised.' },
    c: { label: 'Case C', levels: { NAA: 2, Cr: 0.75, Cho: 0.65 }, dx: 'Canavan disease', why: 'The enzyme that breaks down NAA is missing, so NAA accumulates. A markedly raised NAA is almost specific for it.' },
    d: { label: 'Case D', levels: { NAA: 0.03, Cr: 0.05, Cho: 0.1, mI: 0.05, Glx: 0.05, Lac: 10, Ace: 8, Suc: 5, Ala: 4, AA: 8 }, dx: 'Pyogenic abscess', why: 'No normal brain metabolites. Amino acids (0.9 ppm), acetate and succinate come from bacteria and pus, together with lactate.' }
};

const amplitude = (key, levels) => {
    const p = PEAKS[key], own = levels[p.partOf || key];
    return p.amp * (own ?? p.mM ?? 1);
};
const hzPerPpm = B0 => GAMMA_BAR * B0;

// ===================== FID and spectrum =====================

const SW = 4000, NP = 4096;               // spectral width (Hz), points: about 1 Hz per point

/** Fixed noise, so that moving a slider does not make the baseline flicker */
const noise = (() => {
    let seed = 20240611;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed + 0.5) / 4294967296; };
    const g = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
    return { re: Float64Array.from({ length: NP }, g), im: Float64Array.from({ length: NP }, g) };
})();

/**
 * Complex FID. water: residual fraction of the water signal; lw: field-related linewidth (Hz);
 * tMax: recording time in ms (the rest is zero-filled)
 */
function fid({ B0 = 3, te = 144, lw = 4, levels = NORMAL, water = 0, sigma = 0, tMax = Infinity }) {
    const re = new Float64Array(NP), im = new Float64Array(NP), n = Math.min(NP, Math.round(tMax / 1000 * SW));
    const add = (f, a, decay, ph) => {
        for (let i = 0; i < n; i++) {
            const t = i / SW, e = a * Math.exp(-decay * t);
            if (e < 1e-7 * a) break;
            const p = 2 * Math.PI * f * t + ph;
            re[i] += e * Math.cos(p); im[i] += e * Math.sin(p);
        }
    };
    for (const key in PEAKS) {
        const p = PEAKS[key], a = amplitude(key, levels) * Math.exp(-te / p.T2);
        if (!a) continue;
        const f = (p.ppm - WATER) * hzPerPpm(B0), d = Math.PI * (lw + (p.extra || 0)) + 1000 / p.T2;
        if (p.J) {                        // doublet: the two lines gain opposite phase during TE
            const ph = Math.PI * p.J * te / 1000;
            add(f + p.J / 2, a / 2, d, ph); add(f - p.J / 2, a / 2, d, -ph);
        } else add(f, a, d, 0);
    }
    if (water) add(0, 80000 * water * Math.exp(-te / 80), Math.PI * lw + 1000 / 80, 0);
    if (sigma) for (let i = 0; i < n; i++) { re[i] += sigma * noise.re[i]; im[i] += sigma * noise.im[i]; }
    return { re, im };
}

/** Real part of the spectrum between two ppm values, ascending ppm */
function spectrum(options, lo = 0.5, hi = 4.2) {
    const { re, im } = fid(options);
    re[0] /= 2; im[0] /= 2;
    FFT.spectrum(re, im);
    const xs = [], ys = [], scale = hzPerPpm(options.B0 || 3);
    for (let i = 0; i < NP; i++) {
        const ppm = WATER + (i - NP / 2) * SW / NP / scale;
        if (ppm >= lo && ppm <= hi) { xs.push(ppm); ys.push(re[i] / SW * 1000); }
    }
    return { xs, ys };
}

const peakLabels = (levels = NORMAL, te = 144, extra = []) => {
    const out = [];
    const put = (ppm, label, row = 0) => out.push({ x: ppm, label, row, color: 'rgba(163,177,198,0.35)' });
    if ((levels.NAA ?? 1) > 0.1) put(2.01, 'NAA');
    if ((levels.Cr ?? 1) > 0.1) put(3.03, 'Cr');
    if ((levels.Cho ?? 1) > 0.2) put(3.2, 'Cho', 1);
    if (te < 100 && (levels.mI ?? 1) > 0.1) { put(3.56, 'mI'); put(2.35, 'Glx', 1); }
    if (levels.Lac) put(1.33, levels.Lip && te < 100 ? 'Lac + lipid' : 'Lac');
    extra.forEach(e => put(...e));
    return out;
};
const drawSpectrum = (canvas, series, { lo = 0.5, hi = 4.2, vlines = [], floor, top } = {}) => {
    const max = top || 1.1 * Math.max(...series.flatMap(s => s.ys)), min = floor ?? Math.min(-0.06 * max, 1.15 * Math.min(...series.flatMap(s => s.ys)));
    Plot.draw(canvas, {
        x: { min: lo, max: hi, reverse: true, label: 'Chemical shift (ppm)', short: 'ppm' },
        y: { min, max, label: 'Signal', hideTicks: true, ticks: [0] }, series, vlines
    });
};
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')} min`;

// ===================== Step 1 picture =====================

const GROUPS = [
    { name: 'Water', group: 'H₂O', ppm: 4.7, cloud: 0.45, color: C.blue },
    { name: 'Choline', group: 'N(CH₃)₃', ppm: 3.2, cloud: 0.68, color: C.orange },
    { name: 'NAA', group: 'CH₃', ppm: 2.01, cloud: 0.88, color: C.aqua }
];

function drawShielding(canvas, tMs) {
    const { ctx, w, h } = Plot.prepare(canvas);
    const r = Math.min(h * 0.26, w * 0.13), cy = h * 0.46;
    GROUPS.forEach((g, i) => {
        const cx = w * (i + 0.5) / 3, f = (g.ppm - WATER) * hzPerPpm(S.B0), a = Math.PI / 2 - 2 * Math.PI * f * tMs / 1000;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.15, cx, cy, r * 1.25);
        grad.addColorStop(0, `rgba(152,135,239,${0.55 * g.cloud})`); grad.addColorStop(1, 'rgba(152,135,239,0)');
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r * 1.25, 0, 2 * Math.PI); ctx.fill();
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, r * 0.8, 0, 2 * Math.PI); ctx.stroke();
        Plot.arrow(ctx, cx, cy, cx + Math.cos(a) * r * 0.8, cy - Math.sin(a) * r * 0.8, g.color, 4);
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 2 * Math.PI); ctx.fill();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = C.ink; ctx.font = `600 14px ${Plot.FONT}`; ctx.fillText(`${say(g.name)}, ${g.group}`, cx, cy - r * 1.25 - 12);
        ctx.fillStyle = C.muted; ctx.font = `12px ${Plot.FONT}`;
        ctx.fillText(say(['least shielded', 'more shielded', 'most shielded'][i]), cx, cy + r * 1.25 + 8);
        ctx.fillText(i ? say`${Math.abs(Math.round(f))} Hz slower` : say('reference'), cx, cy + r * 1.25 + 25);
    });
}

// ===================== Steps =====================

const steps = [
    {
        id: 'shift', nav: 'Chemical shift',
        question: 'Why do molecules have their own frequencies?',
        lead: 'Electrons around a proton shield it slightly from B₀. Different chemical groups shield differently, so their protons precess at slightly different speeds.',
        predict: {
            q: 'You go from 1.5 T to 3 T. How far is NAA from water?',
            options: ['Twice as far in ppm', 'Twice as far in Hz, unchanged in ppm', 'Unchanged in both'],
            answer: 1,
            feedback: 'The frequency difference grows with B₀, and ppm divides that out. So every scanner shows NAA at 2.0 ppm, but at 3 T the peaks are better separated in Hz.'
        },
        run: 'Let them precess', duration: 9000,
        controls: [
            { type: 'presets', label: 'Field strength', items: [{ label: '1.5 T', set: { B0: 1.5 } }, { label: '3 T', set: { B0: 3 } }, { label: '7 T', set: { B0: 7 } }] },
            { type: 'readout', html: s => say`1 ppm = <strong>${hzPerPpm(s.B0).toFixed(0)} Hz</strong>. NAA lies <strong>${((WATER - 2.01) * hzPerPpm(s.B0)).toFixed(0)} Hz</strong> below water` }
        ],
        explain: `
            <p><b>ppm</b> = frequency difference ÷ scanner frequency × 10⁶. Water sits at 4.7 ppm. The axis runs from right to left by tradition: less shielded protons are on the left.</p>
            <p><b>Fat</b> lies about 3.5 ppm from water (1.2 ppm). That is the origin of fat saturation, in/opposed-phase imaging and the chemical-shift artifact (Part 4).</p>
            <p>The shading suggests how strongly electrons shield each proton; the differences are a few millionths of B₀.</p>`,
        views: [{ id: 'mol', title: 'Protons in three molecules', sub: 'turning with water, slowed' }],
        plots: [{ id: 'hz', title: 'Distance from water in Hz' }, { id: 'ppm', title: 'The same peaks in ppm' }],
        draw(u, l) {
            const T = 12 / (S.B0 / 1.5), t = u * T;            // ms
            drawShielding(l.canvas.mol, t);
            const lines = x => GROUPS.map(g => ({ name: g.name, color: g.color, stems: true, width: 4, dotR: 5, xs: [x(g)], ys: [1] }));
            Plot.draw(l.canvas.hz, {
                x: { min: -850, max: 60, reverse: true, label: 'Frequency relative to water (Hz)', short: 'Hz' }, y: { min: 0, max: 1.15, hideTicks: true, ticks: [0] },
                series: lines(g => (g.ppm - WATER) * hzPerPpm(S.B0)), hover: false
            });
            Plot.draw(l.canvas.ppm, {
                x: { min: 1, max: 5, reverse: true, label: 'Chemical shift (ppm)', short: 'ppm' }, y: { min: 0, max: 1.15, hideTicks: true, ticks: [0] },
                series: lines(g => g.ppm), hover: false
            });
            const time = u ? `${t.toFixed(1)} ms` : '';
            if (u === 0) return ['<strong>All start in step.</strong> The shading shows how strongly electrons shield each proton.', time];
            return [`<strong>They drift apart.</strong> Seen by someone turning with water, choline falls behind and NAA falls behind even faster.`, time];
        }
    },
    {
        id: 'fft', nav: 'FID to spectrum',
        question: 'How does one signal become a spectrum?',
        lead: 'All molecules in the voxel ring at once. In imaging, frequency tells us the position. In spectroscopy the readout gradient stays off, so frequency tells us the chemistry.',
        predict: {
            q: 'You record for only 20 ms instead of 500 ms. What happens to the spectrum?',
            options: ['The peaks merge into broad humps', 'The peaks move', 'Only the peak heights change'],
            answer: 0,
            feedback: 'Choline and creatine are only 22 Hz apart at 3 T. Telling them apart takes at least 1/22 s, about 45 ms. Short in time means broad in frequency.'
        },
        run: 'Record the signal', duration: 11000,
        controls: [{ type: 'readout', html: () => 'Normal white matter, 3 T, TE 144 ms, water suppressed' }],
        explain: `
            <p><b>Same tool as in Part 3.</b> The Fourier transform sorts the mixed signal into frequencies. Peak <b>position</b> tells which molecule, peak <b>area</b> tells how much, peak <b>width</b> tells how even the field is.</p>
            <p><b>Where does the voxel come from?</b> Gradients are used before the readout: three slice-selective pulses, one along each axis (PRESS or STEAM), leave signal only where the three slices cross.</p>
            <p>The plotted signal is the real part. The unrecorded part is filled with zeros before the transform.</p>`,
        views: [{ id: 'fid', title: 'Signal from the voxel' }],
        plots: [{ id: 'spec', title: 'Spectrum from what has been recorded so far' }],
        setup() { this.all = fid({}); this.final = spectrum({}); },
        draw(u, l) {
            const T = 500, t = u === 0 ? 0 : Math.max(2, T * u ** 1.8), a = this.all, max = Math.max(...a.re);
            const xs = [], ys = [], gx = [], gy = [];
            for (let i = 0; i < T / 1000 * SW; i += 2) {
                const ms = i / SW * 1000;
                if (ms <= t) { xs.push(ms); ys.push(a.re[i] / max); }
                gx.push(ms); gy.push(a.re[i] / max);
            }
            Plot.draw(l.canvas.fid, {
                x: { min: 0, max: T, label: 'Time (ms)' }, y: { min: -1.05, max: 1.05, label: 'Signal', ticks: [-1, 0, 1] },
                series: [{ name: 'Still to come', color: C.axis, width: 1, xs: gx, ys: gy, legend: false }, { name: 'Recorded', color: C.yellow, width: 1.6, xs, ys }]
            });
            const s = t ? spectrum({ tMax: t }) : { xs: [0.5, 4.2], ys: [0, 0] };
            drawSpectrum(l.canvas.spec, [{ name: 'Spectrum', color: C.aqua, width: 2.5, fill: true, ...s }], { vlines: peakLabels(), top: 1.1 * Math.max(...this.final.ys), floor: -0.12 * Math.max(...this.final.ys) });
            const time = `${Math.round(t)} ms`;
            if (u === 0) return ['<strong>Ready.</strong> Water is suppressed, the readout gradient is off.', time];
            if (t < 30) return ['<strong>Too short.</strong> The peaks are broad humps that run into each other.', time];
            if (t < 90) return ['<strong>Getting sharper.</strong> Creatine and choline start to separate.', time];
            if (u < 1) return ['<strong>Three clear peaks:</strong> choline, creatine and NAA. Longer recording adds little once the signal has decayed.', time];
            return ['<strong>The normal pattern at TE 144 ms.</strong> NAA is the tallest peak; choline and creatine are lower and close together.', time];
        }
    },
    {
        id: 'quality', nav: 'Good or bad?',
        question: 'What makes a spectrum readable?',
        lead: 'Metabolites are present in millimoles, water in tens of moles. Without water suppression, a good shim and enough signal, there is nothing to read.',
        predict: {
            q: 'How large is the water signal compared with NAA?',
            options: ['About the same', 'About ten times larger', 'Thousands of times larger'],
            answer: 2,
            feedback: 'Water protons reach about 80 mol/L, NAA methyl protons about 0.03 mol/L. Even a trace of unsuppressed water swamps the spectrum. Switch suppression off and see.'
        },
        controls: [
            { type: 'check', key: 'wsup', label: 'Water suppression' },
            { type: 'range', key: 'lw', label: 'Linewidth after shimming', min: 2, max: 30, step: 1, fmt: v => `${v} Hz` },
            { type: 'range', key: 'vox', label: 'Voxel side', min: 8, max: 25, step: 1, fmt: v => `${v} mm (${(v ** 3 / 1000).toFixed(1)} mL)` },
            { type: 'range', key: 'nsa', label: 'Averages', min: 8, max: 256, step: 8, fmt: v => `${v}` },
            { type: 'readout', html: s => say`Relative SNR <strong>${relSNR().toFixed(2)}×</strong> · scan time <strong>${mmss(s.nsa * 2)}</strong> (TR 2 s)` }
        ],
        explain: `
            <p><b>Water suppression.</b> Narrow-band pulses saturate water just before the measurement (CHESS and similar).</p>
            <p><b>Shimming</b> evens out the field in the voxel. Near bone, air, blood products or metal the field stays uneven and peaks merge: place the voxel elsewhere if you can.</p>
            <p><b>SNR</b> grows with voxel volume but only with the square root of the averages. Halving the side of the voxel costs a factor of 8 in signal, or 64 times the scan time.</p>
            <p><b>Also avoid scalp fat</b> inside or next to the voxel: its broad lipid peaks imitate necrosis.</p>`,
        views: [{ id: 'brain', title: 'Voxel position', cls: 'narrow' }, { id: 'spec', title: 'Spectrum' }],
        plots: [],
        setup: l => Head.load().then(() => { if (l.step.id === 'quality') l.redraw(); }),
        draw(u, l) {
            const g = head.draw(l.canvas.brain, perTissue(t => Tissue.spinEcho(t, { TR: 5000, TE: 100 }).S), { max: 0.7 }), v = S.vox / Head.SIZE * 512 * g.s;
            g.ctx.strokeStyle = C.yellow; g.ctx.lineWidth = 2.5; g.ctx.strokeRect(g.X(VOXEL.x) - v / 2, g.Y(VOXEL.y) - v / 2, v, v);
            const snr = relSNR(), s = spectrum({ lw: S.lw, water: S.wsup ? 0 : 1, sigma: 1.5 / snr }, 0.5, S.wsup ? 4.2 : 5.5);
            drawSpectrum(l.canvas.spec, [{ name: 'Spectrum', color: C.aqua, width: 2, ...s }], { hi: S.wsup ? 4.2 : 5.5, vlines: S.wsup ? peakLabels() : [{ x: 4.7, label: 'Water' }, { x: 2.01, label: 'NAA is here' }] });
            if (!S.wsup) return '<strong>Only water is visible.</strong> NAA, creatine and choline are still there, thousands of times smaller.';
            if (S.lw > 14) return '<strong>Poor shim.</strong> The peaks are broad: choline and creatine merge and their heights cannot be trusted.';
            if (snr < 0.45) return '<strong>Too little signal.</strong> Small peaks disappear in the noise. Enlarge the voxel or average longer.';
            return '<strong>A readable spectrum.</strong> Flat baseline, choline and creatine separated, peaks well above the noise.';
        }
    },
    {
        id: 'te', nav: 'Echo time',
        question: 'Short or long TE?',
        lead: 'A short TE shows more metabolites. A long TE gives a simpler spectrum and has a trick that tells lactate from lipid. The example is a tumour with both.',
        predict: {
            q: 'What does the lactate doublet do at TE 144 ms?',
            options: ['It disappears', 'It points downward', 'It moves to 2 ppm'],
            answer: 1,
            feedback: 'The neighbouring proton splits the lactate peak by J ≈ 7 Hz. After 1/J ≈ 144 ms both halves are upside down; at 288 ms they are upright again. Lipid does not do this.'
        },
        controls: [
            { type: 'presets', label: 'Usual choices', items: [{ label: '35 ms', set: { te: 35 } }, { label: '144 ms', set: { te: 144 } }, { label: '288 ms', set: { te: 288 } }] },
            { type: 'range', key: 'te', label: 'TE', min: 20, max: 300, step: 1, fmt: v => `${v} ms` }
        ],
        explain: `
            <ul>
                <li><b>Short TE (about 30 ms):</b> also shows myo-inositol, glutamate/glutamine and lipids. High signal, but a crowded baseline.</li>
                <li><b>Intermediate TE (about 144 ms):</b> with PRESS lactate is inverted, so it stands out from lipid. Clean baseline.</li>
                <li><b>Long TE (about 288 ms):</b> lactate upright, only long-T2 metabolites remain, lowest signal.</li>
            </ul>
            <p>At 3 T part of the inverted lactate signal can be lost with PRESS because its slices are shifted between the coupled protons, so a small or missing doublet does not exclude lactate.</p>`,
        views: [{ id: 'spec', title: 'Tumour spectrum at this TE' }],
        plots: [{ id: 'curves', title: 'Peak size against TE' }],
        draw(u, l) {
            const s = spectrum({ te: S.te, levels: TUMOUR });
            drawSpectrum(l.canvas.spec, [{ name: 'Spectrum', color: C.aqua, width: 2.5, fill: true, ...s }], { vlines: peakLabels(TUMOUR, S.te) });
            const size = key => te => amplitude(key, TUMOUR) * Math.exp(-te / PEAKS[key].T2) * (PEAKS[key].J ? Math.cos(Math.PI * PEAKS[key].J * te / 1000) : 1);
            const keys = [['Cho', C.blue, 'Choline'], ['Lac', C.orange, 'Lactate'], ['Lip', C.aqua, 'Lipid'], ['mI', C.yellow, 'Myo-inositol']];
            Plot.draw(l.canvas.curves, {
                x: { min: 20, max: 300, label: 'TE (ms)' }, y: { min: -12, max: 32, label: 'Signal (rel.)' },
                series: keys.map(([k, color, name]) => ({ name, color, width: 2.5, ...curve(size(k), 20, 300) })),
                vlines: [{ x: S.te, label: `TE = ${S.te} ms` }]
            });
            const lac = Math.cos(Math.PI * J_LAC * S.te / 1000);
            // In between, the doublet has parts of both signs (limits read off the drawn spectrum)
            if (S.te < 45) return '<strong>Short TE.</strong> Everything is visible, but lactate and lipid overlap at 1.3 ppm and cannot be told apart.';
            if (S.te < 85 || (S.te > 195 && S.te < 225)) return '<strong>Lactate is neither up nor down.</strong> The middle of its doublet points one way and the flanks point the other. That is why this TE is not used.';
            if (S.te <= 195) return lac < -0.7
                ? '<strong>Lactate is upside down.</strong> The downward doublet at 1.3 ppm identifies lactate; lipid has mostly decayed.'
                : '<strong>Lactate is only partly inverted,</strong> so its doublet is distorted. The inversion is complete at 144 ms.';
            return '<strong>Lactate is upright again.</strong> Only long-T2 metabolites are left and the signal is lower.';
        }
    },
    {
        id: 'read', nav: 'Read a spectrum',
        question: 'How do you read it?',
        lead: 'Go from right to left: lipid and lactate, NAA, creatine, choline. Ask of each peak: higher or lower than normal? Then combine it with the images.',
        predict: {
            q: 'Case A: what fits best?',
            options: ['Recent infarct', 'High-grade glioma', 'Canavan disease', 'Pyogenic abscess'],
            answer: 1,
            feedback: 'High choline, low NAA, and lactate. Tick "Show the diagnosis" to check the other cases.'
        },
        controls: [
            { type: 'presets', label: 'Patient', items: Object.entries(CASES).map(([k, c]) => ({ label: c.label, set: { kase: k, answer: false } })) },
            { type: 'check', key: 'ref', label: 'Show normal white matter for comparison' },
            { type: 'check', key: 'answer', label: 'Show the diagnosis' },
            {
                type: 'readout', html: s => {
                    const lv = CASES[s.kase].levels, a = k => amplitude(k, lv) * Math.exp(-s.teRead / PEAKS[k].T2), n = k => amplitude(k, NORMAL) * Math.exp(-s.teRead / PEAKS[k].T2);
                    if ((lv.Cr ?? 1) < 0.1) return 'Creatine is too low to form ratios';
                    return say`NAA/Cr <strong>${(a('NAA') / a('Cr')).toFixed(1)}</strong> (normal ${(n('NAA') / n('Cr')).toFixed(1)}) · Cho/Cr <strong>${(a('Cho') / a('Cr')).toFixed(1)}</strong> (normal ${(n('Cho') / n('Cr')).toFixed(1)})`;
                }
            }
        ],
        advanced: [{ type: 'select', key: 'teRead', label: 'TE', options: [[35, '35 ms'], [144, '144 ms'], [288, '288 ms']] }],
        explain: `
            <ul>${Object.values(PEAKS).filter(p => p.role).map(p => `<li><b>${say(p.name)}</b>, ${p.ppm} ppm: ${say(p.role)}</li>`).join('')}</ul>
            <p><b>Hunter's angle.</b> In normal adult white matter the peaks rise from choline and creatine to NAA. A slope that falls instead is a quick warning sign.</p>
            <p><b>Caution.</b> These are simulated textbook patterns. Real spectra vary with age, region, TE and field strength, and different diseases can look alike. Spectroscopy supports a diagnosis; it does not replace imaging or histology.</p>`,
        views: [{ id: 'spec', title: 'Patient spectrum' }],
        plots: [],
        link: { label: 'Finish: back to overview', href: '../index.html' },
        draw(u, l) {
            const c = CASES[S.kase], te = S.teRead;
            const s = spectrum({ te, levels: c.levels, sigma: 1 }), n = spectrum({ te });
            const extra = S.kase === 'd' ? [[1.92, 'Acetate'], [2.4, 'Succinate', 1], [0.9, 'Amino acids', 1], [1.47, 'Ala', 1]] : [];
            const series = [{ name: say`Patient (${say(c.label)})`, color: C.aqua, width: 2.5, ...s }];
            if (S.ref) series.unshift({ name: 'Normal white matter', color: C.muted, width: 1.5, dash: [5, 4], alpha: 0.8, ...n });
            drawSpectrum(l.canvas.spec, series, { vlines: peakLabels(c.levels, te, extra) });
            return S.answer ? `<strong>${say(c.dx)}.</strong> ${say(c.why)}` : say`<strong>${say(c.label)}.</strong> Which peaks are higher or lower than normal? Decide first, then show the diagnosis.`;
        }
    }
];

/** SNR relative to a 20 mm voxel with 64 averages */
function relSNR() { return (S.vox / 20) ** 3 * Math.sqrt(S.nsa / 64); }

new Lesson({ steps, state: S });
