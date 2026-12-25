/**
 * Part 3.1: Fourier Transform
 * Signals are complex (the receiver's two quadrature channels), so a frequency can
 * be positive or negative. Spectra follow S(f) = Σ s(t)·e^(−i2πft).
 */

const { C, curve } = Plot;

const S = {
    a1: 1, a2: 0.6, a3: 0.3,         // step 1: loudness of the three tones
    t2s: 60, tone: 25,               // step 3
    fs: 100, sig: 60, dur: 200,      // step 4: sampling rate, true frequency (Hz), duration (ms)
    waves: 1                         // step 5
};

const TONES = [[2, 'a1', C.blue], [5, 'a2', C.orange], [9, 'a3', C.aqua]];   // cycles per second
const mix = t => TONES.reduce((sum, [f, key]) => sum + S[key] * Math.cos(2 * Math.PI * f * t), 0);

/** ∫ of the 1 s chord × e^(−i2πft): what is left after comparing with a test tone */
function compare(f) {
    let re = 0, im = 0;
    const n = 400;
    for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, s = mix(t), p = 2 * Math.PI * f * t;
        re += s * Math.cos(p) / n; im -= s * Math.sin(p) / n;
    }
    return { re, im, mag: Math.hypot(re, im) };
}

const hz = v => `${v} Hz`.replace('-', '−');
const linewidth = () => 1000 / (Math.PI * S.t2s);

/** Frequency at which a tone shows up when sampled at fs (complex samples) */
const alias = (f, fs) => f - fs * Math.round(f / fs);

// ===================== 2D waves =====================

const N = 128;
let wave = null;     // { re, im: k-space, order: indices by weight class, sums, checkpoints }

/** k-space of the brain and an order for adding its waves: coarse first */
function prepareWaves() {
    const re = Brain.spinEcho(N, 5000, 100), im = new Float64Array(N * N);
    const max = Math.max(...re);
    for (let i = 0; i < re.length; i++) re[i] /= max;
    const target = Float64Array.from(re);
    FFT.fft2c(re, im, N);
    const order = [];
    for (let ky = -N / 2; ky < N / 2; ky++) for (let kx = -N / 2; kx < N / 2; kx++) {
        // One of each ± pair is enough: the two partners form one real wave
        if (ky > 0 || (ky === 0 && kx >= 0)) order.push([kx, ky]);
    }
    order.sort((a, b) => Math.hypot(...a) - Math.hypot(...b) || a[0] - b[0]);
    wave = { re, im, order, sum: new Float64Array(N * N), count: 0, target };
}

const at = (kx, ky) => (ky + N / 2) * N + kx + N / 2;

/** Real wave made of the k-space samples at ±(kx, ky), written as add(value) per pixel */
function addWave([kx, ky], out) {
    const i = at(kx, ky), self = kx === 0 && ky === 0, w = (self ? 1 : 2) / (N * N);
    const a = wave.re[i] * w, b = wave.im[i] * w;
    for (let y = 0; y < N; y++) {
        const py = 2 * Math.PI * ky * (y - N / 2) / N;
        const cy = Math.cos(py), sy = Math.sin(py);
        for (let x = 0; x < N; x++) {
            const px = 2 * Math.PI * kx * (x - N / 2) / N, cx = Math.cos(px), sx = Math.sin(px);
            out[y * N + x] += a * (cx * cy - sx * sy) - b * (sx * cy + cx * sy);
        }
    }
}

/** Bring the running sum to `count` waves (large jumps use an inverse FFT) */
function sumWaves(count) {
    if (count === wave.count) return;
    if (count > wave.count && count - wave.count < 12) {
        for (let i = wave.count; i < count; i++) addWave(wave.order[i], wave.sum);
    } else {
        const re = new Float64Array(N * N), im = new Float64Array(N * N);
        for (let i = 0; i < count; i++) {
            const [kx, ky] = wave.order[i];
            for (const [a, b] of [[kx, ky], [-kx, -ky]]) {
                if (a >= N / 2 || b >= N / 2 || a < -N / 2 || b < -N / 2) continue;
                re[at(a, b)] = wave.re[at(a, b)]; im[at(a, b)] = wave.im[at(a, b)];
            }
        }
        FFT.fft2c(re, im, N, true);
        wave.sum = re;
    }
    wave.count = count;
}

// ===================== Steps =====================

const steps = [
    {
        id: 'mix', nav: 'Waves add up',
        question: 'What is hidden in a messy signal?',
        lead: 'Any signal is a sum of pure waves. The spectrum is the recipe: which frequencies are in it, and how much of each. Change the recipe and watch the sum.',
        predict: {
            q: 'You record a chord. What does its Fourier transform tell you?',
            options: ['How loud it is from moment to moment', 'Which notes are in it and how loud each one is', 'Which note comes next'],
            answer: 1,
            feedback: 'The transform does not add information. It sorts the same signal by frequency instead of by time.'
        },
        controls: TONES.map(([f, key]) => ({ type: 'range', key, label: say`Tone of ${f} Hz`, min: 0, max: 1, step: 0.05, fmt: v => v.toFixed(2) })),
        explain: `
            <p><b>Why this matters for MRI.</b> The coil receives one mixed signal from the whole slice. If each position is made to ring at its own frequency, the recipe of the mixture is a map of positions.</p>
            <p><b>Two views of one signal.</b> Time domain: what the coil records. Frequency domain: what it is made of. The Fourier transform converts one into the other, and its inverse converts it back without loss.</p>`,
        views: [{ id: 'parts', title: 'The pure waves' }, { id: 'spec', title: 'Spectrum', sub: 'the recipe', cls: 'narrow' }],
        plots: [{ id: 'sum', title: 'Their sum: the signal you record' }],
        draw(u, l) {
            Plot.draw(l.canvas.parts, {
                x: { min: 0, max: 1, label: 'Time (s)' }, y: { min: -4.2, max: 1.3, hideTicks: true, ticks: [0, -1.6, -3.2] },
                hover: false,
                series: TONES.map(([f, key, color], i) => ({ name: `${f} Hz`, color, ...curve(t => S[key] * Math.cos(2 * Math.PI * f * t) - 1.6 * i, 0, 1, 400) }))
            });
            Plot.draw(l.canvas.spec, {
                x: { min: 0, max: 12, label: 'Frequency (Hz)', ticks: [0, 2, 5, 9, 12] }, y: { min: 0, max: 1.1, label: 'Amount', ticks: [0, 0.5, 1] },
                series: TONES.map(([f, key, color]) => ({ name: `${f} Hz`, legend: false, color, width: 5, dotR: 6, stems: true, xs: [f], ys: [S[key]] }))
            });
            Plot.draw(l.canvas.sum, {
                x: { min: 0, max: 1, label: 'Time (s)' }, y: { min: -3, max: 3, label: 'Signal' },
                series: [{ name: 'Signal', color: C.ink, width: 2.5, ...curve(mix, 0, 1, 500) }]
            });
            const on = TONES.filter(([, k]) => S[k] > 0);
            if (!on.length) return '<strong>Silence.</strong> An empty recipe gives a flat signal.';
            if (on.length === 1) return say`<strong>A pure tone.</strong> One wave in time, one line in the spectrum at ${on[0][0]} Hz.`;
            return say`<strong>${on.length} waves, one signal.</strong> The sum looks complicated, but its spectrum is just ${on.length} lines.`;
        }
    },
    {
        id: 'compare', nav: 'Find a frequency',
        question: 'How does the transform find the frequencies?',
        lead: 'It compares the signal with one test tone at a time. Wind the signal around a circle at the test frequency and take the average of all points.',
        predict: {
            q: 'What happens to the average when the test tone matches a tone in the signal?',
            options: ['The points spread evenly, so the average is zero', 'The points pile up on one side, so the average is large', 'Nothing changes'],
            answer: 1,
            feedback: 'At a match every peak of the signal lands on the same side. At any other frequency the peaks land all around and cancel.'
        },
        run: 'Sweep the test tone', duration: 14000,
        controls: TONES.map(([f, key]) => ({ type: 'range', key, label: say`Tone of ${f} Hz in the signal`, min: 0, max: 1, step: 0.05, fmt: v => v.toFixed(2) })),
        explain: `
            <p><b>In a formula.</b> S(f) = ∫ s(t) · e<sup>−i2πft</sup> dt. The factor e<sup>−i2πft</sup> is the winding; the integral is the average.</p>
            <p><b>The coil does the same thing.</b> When a gradient is on, the tissue at each position is wound at its own rate and the coil adds everything up. So a k-space sample <i>is</i> one point of a Fourier transform, computed by physics (Part 4).</p>
            <p>The peaks have some width because the signal lasts only one second. See the next step.</p>`,
        views: [{ id: 'time', title: 'Signal and test tone', cls: 'wide' }, { id: 'wind', title: 'Signal wound around a circle', sub: 'dot = average' }],
        plots: [{ id: 'spec', title: 'Size of the average for each test tone', sub: '= the spectrum' }],
        setup(l) { this.curveCache = null; },
        change() { this.curveCache = null; },
        draw(u, l) {
            const f = 12 * u, r = compare(f);
            this.curveCache = this.curveCache || curve(x => 2 * compare(x).mag, 0, 12, 360);
            const full = this.curveCache, cut = Math.max(1, Math.ceil(u * 360) + 1);
            Plot.draw(l.canvas.time, {
                x: { min: 0, max: 1, label: 'Time (s)' }, y: { min: -2.5, max: 2.5, label: 'Signal' },
                series: [
                    { name: 'Signal', color: C.ink, width: 2.5, ...curve(mix, 0, 1, 500) },
                    { name: say`Test tone ${f.toFixed(1)} Hz`, color: C.yellow, width: 1.5, ...curve(t => Math.cos(2 * Math.PI * f * t), 0, 1, 500) }
                ]
            });
            drawWinding(l.canvas.wind, f, r);
            Plot.draw(l.canvas.spec, {
                x: { min: 0, max: 12, label: 'Test frequency (Hz)', ticks: [0, 2, 5, 9, 12] }, y: { min: 0, max: 1.15, label: 'Match', ticks: [0, 0.5, 1] },
                series: [{ name: 'Match', color: C.yellow, width: 2.5, fill: true, end: true, xs: full.xs.slice(0, cut), ys: full.ys.slice(0, cut) }]
            });
            const hit = TONES.find(([tf, key]) => Math.abs(tf - f) < 0.35 && S[key] > 0.05 && 2 * r.mag > 0.75 * S[key]);
            const time = `${f.toFixed(1)} Hz`;
            if (u === 0) return ['<strong>Test tone 0 Hz.</strong> No winding yet. The average of the signal itself is close to zero.', time];
            if (hit) return [say`<strong>Match at ${hit[0]} Hz.</strong> The wound signal leans to one side, so its average moves away from the centre.`, time];
            if (u >= 1) return ['<strong>Done.</strong> The peaks list every tone in the signal, and their heights are its amounts.', time];
            if (2 * r.mag > 0.2) return ['<strong>Not quite a match.</strong> The wound signal is lopsided, so the average sits off the centre.', time];
            return ['<strong>No match.</strong> The wound signal is spread all around, so the average stays near the centre.', time];
        }
    },
    {
        id: 'width', nav: 'Short means broad',
        question: 'Why does a short signal give a broad line?',
        lead: 'A signal that fades quickly has little time to show its exact frequency. The faster it decays, the wider its line in the spectrum.',
        predict: {
            q: 'T2* drops to half. What happens to the line in the spectrum?',
            options: ['It becomes half as wide', 'It becomes twice as wide and lower', 'It moves to another frequency'],
            answer: 1,
            feedback: 'Linewidth = 1/(π·T2*). Halving T2* doubles the width; the area stays the same, so the peak is lower.'
        },
        controls: [
            { type: 'range', key: 't2s', label: 'Decay time T2*', min: 5, max: 200, step: 5, fmt: v => `${v} ms` },
            { type: 'readout', html: () => say`Linewidth 1/(π·T2*) = <strong>${linewidth().toFixed(1)} Hz</strong>` }
        ],
        advanced: [{ type: 'range', key: 'tone', label: 'Frequency', min: -80, max: 80, step: 5, fmt: hz }],
        explain: `
            <p>Short in one domain always means broad in the other. In MRI this rule returns again and again:</p>
            <ul>
                <li><b>Spectroscopy:</b> an uneven field shortens T2*, so peaks broaden and merge (Part 6).</li>
                <li><b>Slice selection:</b> a shorter RF pulse contains a wider band of frequencies and excites a thicker slice.</li>
                <li><b>Resolution:</b> a longer readout covers more of k-space and separates finer detail.</li>
            </ul>`,
        views: [{ id: 'time', title: 'Signal in time' }, { id: 'spec', title: 'Its spectrum' }],
        plots: [],
        draw(u, l) {
            const T = 300, dw = linewidth();
            const env = t => Math.exp(-t / S.t2s);
            Plot.draw(l.canvas.time, {
                x: { min: 0, max: T, label: 'Time (ms)' }, y: { min: -1.05, max: 1.05, label: 'Signal', ticks: [-1, 0, 1] },
                series: [
                    { name: 'Signal', color: C.yellow, width: 1.8, ...curve(t => env(t) * Math.cos(2 * Math.PI * S.tone * t / 1000), 0, T, 700) },
                    { name: 'Envelope e^(−t/T2*)', color: C.blue, width: 2.5, ...curve(env, 0, T) }
                ],
                vlines: [{ x: S.t2s, label: `T2* = ${S.t2s} ms`, dash: [6, 4] }]
            });
            // Lorentzian absorption line; height relative to a T2* of 200 ms
            const line = f => (S.t2s / 200) / (1 + (2 * Math.PI * (f - S.tone) * S.t2s / 1000) ** 2), peak = S.t2s / 200;
            Plot.draw(l.canvas.spec, {
                x: { min: -100, max: 100, label: 'Frequency (Hz)' }, y: { min: 0, max: 1.05, label: 'Amount', ticks: [0, 0.5, 1] },
                series: [{ name: 'Spectrum', color: C.yellow, width: 2.5, fill: true, ...curve(line, -100, 100, 800) }],
                bands: [{ x0: S.tone - dw / 2, x1: S.tone + dw / 2, label: say`width at half height: ${dw.toFixed(1)} Hz`, color: C.blue }],
                hlines: [{ y: peak / 2 }]
            });
            return S.t2s < 25
                ? '<strong>Fast decay, broad line.</strong> The signal is gone too soon to tell nearby frequencies apart, so its frequency is poorly defined.'
                : S.t2s > 100
                    ? '<strong>Slow decay, sharp line.</strong> The signal lasts long enough to tell even close frequencies apart.'
                    : say`<strong>T2* = ${S.t2s} ms gives a line ${dw.toFixed(1)} Hz wide.</strong> Move the slider and watch both sides change together.`;
        }
    },
    {
        id: 'sample', nav: 'Sampling',
        question: 'How fast and how long must we sample?',
        lead: 'The scanner stores separate samples, not a smooth curve. The sampling rate limits which frequencies can be told apart. The duration limits how finely.',
        predict: {
            q: 'A 60 Hz tone is sampled 100 times per second. Which frequency will you see?',
            options: ['60 Hz', '−40 Hz: it wraps to the other side', 'Nothing at all'],
            answer: 1,
            feedback: 'A rate of 100 per second only covers −50 to +50 Hz. Beyond +50 Hz a tone re-enters from the other side. In an image this is wrap-around (aliasing).'
        },
        controls: [
            { type: 'range', key: 'sig', label: 'True frequency', min: -90, max: 90, step: 5, fmt: hz },
            { type: 'range', key: 'fs', label: 'Samples per second', min: 40, max: 300, step: 20, fmt: v => `${v}` },
            { type: 'readout', html: s => say`Covered band: <strong>±${s.fs / 2} Hz</strong> · finest step: <strong>${(1000 / s.dur).toFixed(1)} Hz</strong>` }
        ],
        advanced: [{ type: 'range', key: 'dur', label: 'Sampling time', min: 50, max: 500, step: 25, fmt: v => `${v} ms` }],
        explain: `
            <p><b>Rate sets the range.</b> Samples Δt apart cover a band of 1/Δt (the receiver bandwidth). Anything outside folds back in.</p>
            <p><b>Duration sets the detail.</b> Sampling for T seconds separates frequencies 1/T apart.</p>
            <p><b>In an image,</b> frequency stands for position, so range becomes <b>field of view</b> and detail becomes <b>pixel size</b>. Those two rules are the geometry of k-space (Part 4).</p>`,
        views: [{ id: 'time', title: 'True signal and its samples' }],
        plots: [{ id: 'spec', title: 'Spectrum computed from the samples' }],
        draw(u, l) {
            const { fs, sig, dur } = S, T = dur / 1000, seen = alias(sig, fs), wraps = Math.abs(sig) > fs / 2;
            const show = Math.min(100, dur);      // ms shown in the time plot
            const n = Math.max(2, Math.round(T * fs)), xs = [], ys = [];
            for (let i = 0; i < n && i / fs * 1000 <= show + 1e-6; i++) { xs.push(i / fs * 1000); ys.push(Math.cos(2 * Math.PI * sig * i / fs)); }
            Plot.draw(l.canvas.time, {
                x: { min: 0, max: show, label: 'Time (ms)' }, y: { min: -1.15, max: 1.15, label: 'Signal', ticks: [-1, 0, 1] },
                series: [
                    { name: say`True signal, ${hz(sig)}`, color: C.blue, width: 2, ...curve(t => Math.cos(2 * Math.PI * sig * t / 1000), 0, show, 600) },
                    ...(wraps ? [{ name: say`Also fits the samples: ${hz(seen)}`, color: C.orange, width: 2, dash: [6, 4], ...curve(t => Math.cos(2 * Math.PI * seen * t / 1000), 0, show, 600) }] : []),
                    { name: 'Samples', color: C.yellow, dots: true, dotR: 5, xs, ys }
                ]
            });
            const dtft = f => {
                const a = Math.PI * (f - sig) / fs;       // |Σ e^(i2π(sig−f)k/fs)| / n
                return Math.abs(Math.sin(a)) < 1e-9 ? 1 : Math.abs(Math.sin(n * a) / (n * Math.sin(a)));
            };
            Plot.draw(l.canvas.spec, {
                x: { min: -160, max: 160, label: 'Frequency (Hz)', ticks: [-150, -100, -50, 0, 50, 100, 150] }, y: { min: 0, max: 1.1, label: 'Amount', ticks: [0, 0.5, 1] },
                series: [{ name: 'Spectrum', color: C.yellow, width: 2.5, fill: true, ...curve(dtft, -fs / 2, fs / 2, 600) }],
                bands: [{ x0: Math.max(-160, -fs / 2), x1: Math.min(160, fs / 2), color: C.muted, label: say`covered band ±${fs / 2} Hz` }],
                vlines: [{ x: sig, color: C.blue, dash: [6, 4] }],
                points: [{ x: sig, y: 0.93, color: C.blue, label: 'true' }, ...(wraps ? [{ x: seen, y: 1, color: C.orange, dy: 4, label: say`seen at ${hz(seen)}` }] : [])]
            });
            if (Math.abs(sig) === fs / 2) return say`<strong>Exactly at the limit.</strong> +${fs / 2} Hz and −${fs / 2} Hz give the same samples, so the tone appears at both ends of the band.`;
            return wraps
                ? say`<strong>Aliasing.</strong> ${hz(sig)} lies outside ±${fs / 2} Hz, so it appears at ${hz(seen)}. The samples alone cannot tell the two apart.`
                : say`<strong>Sampled well.</strong> ${hz(sig)} lies inside ±${fs / 2} Hz, so it appears where it should.`;
        }
    },
    {
        id: 'image', nav: 'Images are waves',
        question: 'Can an image be made of waves?',
        lead: 'In two dimensions the waves are stripes: some coarse, some fine, in every direction. Add enough of them with the right strength and an image appears.',
        predict: {
            q: 'You add the coarse stripes first. What do you see after the first 1% of the waves?',
            options: ['One corner of the brain, already sharp', 'The whole brain, but blurred', 'Random dots'],
            answer: 1,
            feedback: 'Every stripe covers the whole image. Coarse stripes give the overall shape and contrast; the fine ones only add edges and detail.'
        },
        run: 'Add the waves', duration: 16000,
        controls: [{ type: 'readout', html: () => wave ? say`<strong>${wave.count.toLocaleString('en-US')}</strong> of ${wave.order.length.toLocaleString('en-US')} waves added` : 'Loading…' }],
        explain: `
            <p><b>k-space is the recipe of the image.</b> Each point stands for one stripe pattern: its direction and distance from the centre give the angle and the fineness, its brightness gives the strength, its phase gives the offset.</p>
            <p><b>What the scanner does.</b> Gradients impose one stripe pattern after another on the patient, and the coil measures how strongly the anatomy contains each. An inverse Fourier transform adds them up again.</p>
            <p>This image is 128 × 128. The two k-space points on opposite sides of the centre belong to the same stripe pattern, so they are added as one wave.</p>`,
        views: [{ id: 'k', title: 'The recipe: k-space', sub: 'used so far' }, { id: 'stripe', title: 'The wave being added' }, { id: 'img', title: 'Sum so far' }],
        plots: [],
        link: { label: 'Continue: Gradient encoding →', href: 'index.html' },
        setup: l => Brain.load().then(() => { if (!wave) prepareWaves(); if (l.step.id === 'image') l.redraw(); }),
        draw(u, l) {
            if (!wave) return 'Loading the image…';
            const total = wave.order.length;
            // First waves one by one, then faster and faster
            const count = u >= 1 ? total : Math.max(1, Math.round((Math.exp(9 * u) - 1) / (Math.exp(9) - 1) * total + 24 * u));
            sumWaves(Math.min(total, count));
            const current = wave.order[wave.count - 1], radius = Math.hypot(...current);
            drawRecipe(l.canvas.k, current, radius);
            const stripe = new Float64Array(N * N);
            for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
                stripe[y * N + x] = Math.cos(2 * Math.PI * (current[0] * (x - N / 2) + current[1] * (y - N / 2)) / N + Math.atan2(wave.im[at(...current)], wave.re[at(...current)]));
            }
            Plot.image(l.canvas.stripe, stripe, N, { min: -1, max: 1 });
            Plot.image(l.canvas.img, wave.sum, N, { max: 1, smooth: true });
            const time = `${(100 * wave.count / total).toFixed(wave.count < total / 10 ? 1 : 0)}%`;
            if (wave.count === 1) return ['<strong>The first "wave"</strong> has no stripes at all: it is the average brightness of the image.', time];
            if (wave.count < 25) return ['<strong>Coarse stripes.</strong> Only a rough bright patch where the head is.', time];
            if (wave.count < total * 0.06) return ['<strong>Shape and contrast first.</strong> A tiny fraction of the waves already shows bright CSF and darker white matter.', time];
            if (u < 1) return ['<strong>Finer and finer stripes.</strong> They hardly change the contrast but sharpen the edges.', time];
            return ['<strong>All waves added.</strong> The image is complete. MRI measures exactly this recipe, k-space.', time];
        }
    }
];

function drawWinding(canvas, f, avg) {
    const { ctx, w, h } = Plot.prepare(canvas);
    const r = Math.min(w, h) * 0.45, cx = w / 2, cy = h / 2, scale = r / 2.2;
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.globalAlpha = 0.75; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i = 0; i <= 600; i++) {
        const t = i / 600, s = mix(t) * scale, p = -2 * Math.PI * f * t;
        const x = cx + s * Math.cos(p), y = cy - s * Math.sin(p);
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.stroke(); ctx.globalAlpha = 1;
    // The average is enlarged so that a full match reaches well outside the clutter
    const x = cx + avg.re * scale * 3, y = cy - avg.im * scale * 3;
    Plot.arrow(ctx, cx, cy, x, y, C.yellow, 4);
    ctx.fillStyle = C.yellow; ctx.strokeStyle = C.surface; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 7, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
}

function drawRecipe(canvas, [kx, ky], radius) {
    if (!wave.log) {
        wave.log = new Float64Array(N * N);
        const max = Math.log(1 + Math.hypot(wave.re[at(0, 0)], wave.im[at(0, 0)]));
        for (let i = 0; i < N * N; i++) wave.log[i] = Math.log(1 + Math.hypot(wave.re[i], wave.im[i])) / max;
    }
    const shown = new Float64Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        shown[y * N + x] = wave.log[y * N + x] * (Math.hypot(x - N / 2, y - N / 2) <= radius + 0.01 ? 1 : 0.28);
    }
    const { ctx, x, y, size } = Plot.image(canvas, shown, N, { max: 0.8 });
    const px = k => (k + N / 2 + 0.5) * size / N;
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 2;
    for (const s of [1, -1]) { ctx.beginPath(); ctx.arc(x + px(s * kx), y + px(s * ky), 6, 0, 2 * Math.PI); ctx.stroke(); }
}

new Lesson({ steps, state: S });
