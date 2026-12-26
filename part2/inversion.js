/**
 * Part 2.2: Inversion Recovery
 *
 * A 180° pulse turns M over, T1 brings it back through zero, and a 90° pulse after the time TI reads what is there.
 * Closed formulas for perfect pulses: M(TI) = 1 − 2e^(−TI/T1) + e^(−TR/T1) in units of M₀. Every picture is a
 * function of the progress u and the settings S. Tissue values and signal formulas from contrast.js (1.5 T),
 * the head from head.js, the heart from heart_data.js.
 *
 * Colours: fat, white matter, grey matter, CSF as in contrast.js; magenta = disease (lesion, infarct); orange = RF pulses;
 * violet = blood in the heart; white = the signal.
 */

const { C, curve } = Plot;
const { ORDER, inverted, inversion, spinEcho, nullTime, lesion: LESION, metastasis: METASTASIS } = Tissue;

const S = {
    stop: '',                                       // step 1: the tissue that is at zero now
    tiFlair: 1500, trFlair: 9000,                   // step 2, ms
    tiStir: 170,                                    // step 3
    obj: 'brain', tiBrain: 1000, tiHeart: 300,      // step 4
    tiSecond: 800                                   // extra step: second 180° pulse to readout
};

const NOISE = 0.012;                // of every picture, as in 2.1
const MZ_AXIS = { min: -1.05, max: 1.05, label: 'M / M₀', ticks: [-1, 0, 1] };
const ms = v => `${Math.round(v)} ms`;
const sign = v => v < 0 ? '−' : '+';
const percent = v => `${sign(v)}${Math.round(Math.abs(v) * 100)}%`;
const decimal = v => `${sign(v)}${Math.abs(v).toFixed(2)}`;

/** M along B₀ when the next 180° pulse comes: the 90° pulse at TI has used it up, since then it grows again */
const beforePulse = ({ T1 }, TI, TR) => 1 - Math.exp(-(TR - TI) / T1);
/** … and its course t ms after that pulse */
const afterPulse = (tissue, t, TI, TR) => 1 - (1 + beforePulse(tissue, TI, TR)) * Math.exp(-t / tissue.T1);

// ===================== Brain slices =====================

const plainSlice = new HeadSlice();
/** Step 2: A = in the white matter beside the frontal horn, B = below the cortex, C = a fluid-filled cavity with a rim of scar */
const flairSlice = new HeadSlice({
    lesion: [{ x: 327, y: 150, rx: 17, ry: 12, angle: -0.7, wobble: 0.08, on: ['gm', 'wm'] }, { x: 164, y: 158, rx: 15, ry: 9, angle: 0.3, wobble: 0.08, on: ['gm', 'wm'] }, { x: 320, y: 222, rx: 13, ry: 12 }],
    fluid: [{ x: 320, y: 222, rx: 8, ry: 7 }]
});
const FLAIR_ARROWS = [{ x: 327, y: 150, dx: 0.6, dy: -1, gap: 18, text: 'A' }, { x: 164, y: 158, dx: 0.5, dy: 1, gap: 14, text: 'B' }, { x: 320, y: 222, dx: 0.35, dy: 1, gap: 16, text: 'C' }];
/** Extra step: two lesions inside the cortex */
const cortexSlice = new HeadSlice({ lesion: [{ x: 150, y: 172, rx: 16, ry: 14, on: ['gm'] }, { x: 372, y: 325, rx: 18, ry: 14, on: ['gm'] }] });
const CORTEX_ARROWS = [{ x: 150, y: 172, dx: 0.3, dy: 1, gap: 16, text: 'A' }, { x: 372, y: 325, dx: -1, dy: 0.3, gap: 20, text: 'B' }];

// ===================== One arrow per tissue (step 1, extra step) =====================

/**
 * M of each tissue as an arrow along B₀. items: [{ name, color, T1, m (−1 … 1), past? = time of the zero crossing }]
 * turn = 0 … 1: a 180° pulse is turning M over, seen at an angle; otherwise M stays on its axis.
 */
function columns(canvas, items, { turn = null, pulse = '' }) {
    const { ctx, w, h } = Plot.prepare(canvas), col = w / items.length, px = w < 380 ? 11 : 13, lines = col < 80 ? 2 : 1;       // narrow: "White / matter"
    const past = items.some(it => 'past' in it), low = past ? 40 : 24, top = 27 + 13 * lines, mid = (top + h - low) / 2, R = (h - low - top) / 2 - 4;
    const text = (t, x, y, color = C.muted, size = px, weight = 600) => Plot.label(ctx, t, x, y, { align: 'center', color, px: size, weight });
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, mid + 0.5); ctx.lineTo(w, mid + 0.5); ctx.stroke();
    items.forEach((it, i) => {
        const x = (i + 0.5) * col, zero = turn === null && Math.abs(it.m) < 0.03;
        if (zero) { ctx.fillStyle = 'rgba(255, 255, 255, 0.08)'; ctx.fillRect(i * col + 3, 1, col - 6, h - 2); }
        ctx.setLineDash([4, 3]); ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5;
        [mid - R, mid + R].forEach(y => { ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x + 20, y); ctx.stroke(); });
        ctx.setLineDash([]);
        const words = lines > 1 ? say(it.name).split(' ') : [say(it.name)];
        words.forEach((word, j) => text(word, x, top - 30 - 13 * (words.length - 1 - j), it.color));
        text(say`T1 ${it.T1} ms`, x, top - 14, C.muted, col < 64 ? 10 : Math.max(11, px - 1), 500);
        if (zero) { ctx.fillStyle = it.color; ctx.beginPath(); ctx.arc(x, mid, 6, 0, 2 * Math.PI); ctx.fill(); }
        else {
            const a = (turn || 0) * Math.PI, side = Math.min(0.6, 0.42 * col / R);
            Plot.arrow(ctx, x, mid, x + Math.sin(a) * it.m * R * side, mid - Math.cos(a) * it.m * R, it.color, 6);
        }
        if (!pulse) text(zero ? 'M = 0' : percent(it.m), x, h - low + 14, zero ? C.ink : C.muted);
        if (it.past) text(say`zero at ${Math.round(it.past)} ms`, x, h - 9, C.muted, 11, 500);
    });
    Plot.label(ctx, '0', 3, mid - 9, { color: C.muted, px: 11, weight: 500 });
    if (pulse) text(pulse, w / 2, h - low / 2 + 2, C.orange, 13);
}

// ===================== Step 1: timeline =====================

const T_END = 3500;                 // ms shown
const PULSE_A = 0.02, PULSE_B = 0.10;
const NULLS = perTissue(t => nullTime(t));
/** The time after the pulse stands still for a moment at every null point: [u, ms] */
const KEYS = [[PULSE_B, 0], [0.19, NULLS.fat], [0.27, NULLS.fat], [0.36, NULLS.wm], [0.44, NULLS.wm], [0.53, NULLS.gm], [0.61, NULLS.gm], [0.85, NULLS.csf], [0.94, NULLS.csf], [1, T_END]];
const STOP_U = { fat: 0.23, wm: 0.40, gm: 0.57, csf: 0.895 };
function recoveryTime(u) {
    const i = KEYS.findIndex(([at]) => u <= at);
    return i < 1 ? 0 : lerp(KEYS[i - 1][1], KEYS[i][1], phase(u, KEYS[i - 1][0], KEYS[i][0]));
}
const AT_ZERO = {
    fat: '<strong>Fat is at zero.</strong> A 90° pulse sent now finds nothing to tip: fat gives no signal and is black.',
    wm: '<strong>White matter is at zero.</strong> A 90° pulse sent now finds nothing to tip: white matter gives no signal and is black.',
    gm: '<strong>Grey matter is at zero.</strong> A 90° pulse sent now finds nothing to tip: grey matter gives no signal and is black.',
    csf: '<strong>CSF is at zero.</strong> A 90° pulse sent now finds nothing to tip: CSF gives no signal and is black.'
};
/** Caption by the number of tissues that still point down */
const STILL_DOWN = [
    '<strong>All point up again.</strong> Every tissue had its own moment at zero. The later you read, the more alike the arrows become.',
    '<strong>Only CSF still points down.</strong> Its T1 is so long that it needs about 3 seconds to reach zero.',
    '<strong>One after the other.</strong> White matter has passed zero and grows upward. Next comes grey matter, which has a longer T1.',
    '<strong>One after the other.</strong> Fat has passed zero and grows upward. Next comes white matter, which has a longer T1.',
    '<strong>Shrinking.</strong> T1 works along B₀ only. M does not swing back. It gets shorter, fastest where T1 is short.'
];

// ===================== Step 3: a drawn sagittal lumbar spine =====================

const STIR = Tissue.SEQ.stir, SPINE_WHITE = 0.65;       // signal shown white in both pictures
const T1_LESION = [1000, 250];                          // ms, before and after the run
const DISC_Y = [-55.5, -18.5, 18.5, 55.5], VERTEBRA_Y = [-74, -37, 0, 37, 74], PROCESS_Y = [-55, -18, 19, 56];

/** Signals → picture. Coordinates in mm, (0, 0) is the middle of the panel, 116 mm high; black = cortical bone, ligament, air */
function spine(canvas, v) {
    const { ctx, w, h } = Plot.prepare(canvas), s = h / 116, X = x => w / 2 + x * s, Y = y => h / 2 + y * s;
    const grey = value => { const k = Math.round(255 * clamp(Math.abs(value) / SPINE_WHITE)); return `rgb(${k},${k},${k})`; };
    const box = (x0, y0, x1, y1, r, value, turn = 0) => {
        ctx.save();
        ctx.translate(X((x0 + x1) / 2), Y((y0 + y1) / 2)); ctx.rotate(turn);
        ctx.fillStyle = grey(value); ctx.beginPath(); ctx.roundRect((x0 - x1) / 2 * s, (y0 - y1) / 2 * s, (x1 - x0) * s, (y1 - y0) * s, r * s); ctx.fill();
        ctx.restore();
    };
    ctx.fillStyle = grey(v.fat); ctx.fillRect(0, 0, w, h);                              // fat in front of the spine and under the skin
    box(24, -70, 60, 70, 0, v.muscle);
    DISC_Y.forEach(y => { box(-33, y - 5.6, 3, y + 5.6, 3, 0); box(-28, y - 3.6, -2, y + 3.6, 3, v.muscle); });
    VERTEBRA_Y.forEach(y => { box(-34, y - 14.4, 4, y + 14.4, 3, 0); box(-32.8, y - 13.2, 2.8, y + 13.2, 2.5, v.fat); });      // cortical bone, fatty marrow
    box(4, -70, 6, 70, 0, 0); box(6, -70, 20, 70, 0, v.csf); box(20, -70, 21, 70, 0, 0);                                      // spinal canal
    ctx.strokeStyle = grey(v.wm); ctx.lineWidth = 1.1 * s;                              // nerve roots
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(X(11 + i * 2.3), 0); ctx.quadraticCurveTo(X(12.5 + i * 1.8), h / 2, X(13.5 + i * 1.7), h); ctx.stroke(); }
    PROCESS_Y.forEach(y => { box(24, y - 9.4, 52, y + 9.4, 4, 0, 0.22); box(25.2, y - 8.2, 50.8, y + 8.2, 3.5, v.fat, 0.22); });
    ctx.fillStyle = '#000'; ctx.fillRect(X(76), 0, w, h);                               // air behind the skin
    ctx.fillStyle = grey(v.lesion); ctx.beginPath();
    [[-14, -2, 9.5, 7], [-7, 3, 7, 6.5], [-18, 4, 6, 5]].forEach(([x, y, a, b]) => { ctx.moveTo(X(x) + a * s, Y(y)); ctx.ellipse(X(x), Y(y), a * s, b * s, 0, 0, 2 * Math.PI); });
    ctx.fill();
    Plot.arrow(ctx, X(-46), Y(1), X(-26), Y(1), C.magenta, 2.5);
    Plot.label(ctx, 'Lesion', X(-48), Y(1), { align: 'right', px: 13 });
}

// ===================== Step 4: short axis of the heart =====================

/** Ten minutes after a contrast agent, 1.5 T: typical T1 values, equal proton density */
const HEART = {
    infarct: { name: 'Infarct', T1: 270, pd: 1, T2: Infinity, color: C.magenta },
    blood: { name: 'Blood', T1: 320, pd: 1, T2: Infinity, color: C.violet },
    myo: { name: 'Normal myocardium', T1: 450, pd: 1, T2: Infinity, color: '#e2e8f0' }
};

/** The real heart of heart_data.js with a simulated infarct */
class HeartSlice extends Slice {
    constructor() { super(); this.names = Object.keys(HEART); }
    load() { return this._loading || (this._loading = tissueMaps(HEART_DATA, 1.2).then(maps => { this._parts = this.names.map(k => maps[k]); })); }
    parts() { return this._parts; }
}
const heartSlice = new HeartSlice();
const HEART_VIEW = {
    crop: { x: 14, y: 40, w: 484, h: 472 },
    arrows: [{ x: 440, y: 205, dx: 0.7, dy: -1, gap: 26, text: 'Infarct' }], names: [{ text: 'Normal myocardium', at: [190, 488], to: [290, 392] }]
};

/** What step 4 shows: tissues, timing, key of TI, range of the TI slider, end of the curves, room for the names beside them (px), signal shown white at every TI */
const BLACK = -0.3;                 // signal shown black on PSIR
const OBJECTS = {
    brain: { tissues: { wm: Tissue.wm, gm: Tissue.gm, csf: Tissue.csf }, TR: 2400, key: 'tiBrain', min: 350, max: 1200, end: 1320, pad: 88, white: 0.5 },
    heart: { tissues: HEART, TR: 1800, key: 'tiHeart', min: 180, max: 380, end: 430, pad: 124, white: 0.42 }
};

const SCALE = 32;                   // px below the picture
/** Grey scale of step 4 below the picture, with the place of zero */
function greyScale({ ctx, x: left, y: top, w, h }, [min, max]) {
    const wide = Math.min(170, w * 0.6), x = left + (w - wide) / 2, y = top + h + 9, X = v => x + (v - min) / (max - min) * wide;
    const fill = ctx.createLinearGradient(x, 0, x + wide, 0);
    fill.addColorStop(0, '#000'); fill.addColorStop(1, '#fff');
    ctx.fillStyle = fill; ctx.fillRect(x, y, wide, 9);
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, wide, 9);
    const text = (t, v, align, side) => Plot.label(ctx, t, X(v) + side, y + 5, { align, color: C.muted, px: 11, weight: 500 });
    text(min < 0 ? decimal(min) : '0', min, 'right', -6); text(min < 0 ? decimal(max) : max.toFixed(2), max, 'left', 7);
    if (min < 0) {
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), y - 3); ctx.lineTo(X(0), y + 12); ctx.stroke();
        Plot.label(ctx, '0', X(0), y + 18, { align: 'center', px: 11, weight: 500 });
    }
}

/** The signals at this TI in words: w, g, c of the brain, i, m of the heart */
function brainCaption({ wm: w, gm: g, csf: c }) {
    if (g >= 0 && Math.abs(c) < 0.05) return '<strong>Nothing is lost here.</strong> White and grey matter point up, CSF is close to zero: both images show the same order. Now shorten TI and compare them.';
    if (g >= 0 && c > 0) return '<strong>All point up.</strong> Both images show the same order. The sign makes no difference.';
    if (g >= 0) return -c > g
        ? say`<strong>Only CSF still points down</strong> (${decimal(c)}). On the magnitude image it is brighter than grey matter, on PSIR it is darkest.`
        : say`<strong>Only CSF still points down</strong> (${decimal(c)}). It is so close to zero that both images show the same order. Shorten TI further.`;
    if (w > 0 && Math.abs(w + g) < 0.025) return say`<strong>White and grey matter look alike</strong> on the magnitude image: ${decimal(w)} and ${decimal(g)}. A dark line runs between them, where the two signs share a voxel and cancel.`;
    if (w > -g) return '<strong>Grey matter is close to zero</strong> and darkest on the magnitude image. CSF still points down: it gives signal there but is darkest on PSIR.';
    return '<strong>Upside-down contrast.</strong> Inside the skull CSF is now brightest on the magnitude image and white matter darkest. PSIR shows the right order: white matter brightest, CSF darkest.';
}
function heartCaption({ infarct: i, myo: m }) {
    if (Math.abs(m) < 0.035) return '<strong>The right TI.</strong> Normal myocardium is at zero: black on the magnitude image, as grey as the background on PSIR. The infarct is brightest on both. Now shorten TI.';
    if (m > 0) return '<strong>TI is longer than needed.</strong> All three point up, so both images show the same order. Normal myocardium is grey on the magnitude image.';
    if (i < 0) return '<strong>All three point down.</strong> Normal myocardium is furthest below zero: brightest on the magnitude image, and the infarct is darkest. PSIR keeps the right order.';
    if (Math.abs(i + m) < 0.07) return say`<strong>The infarct almost hides.</strong> It is at ${decimal(i)}, normal myocardium at ${decimal(m)}: nearly the same brightness. Only a dark line, where the two signs cancel, marks its edge.`;
    if (i < -m) return say`<strong>Reversed contrast.</strong> Normal myocardium (${decimal(m)}) is brighter than the infarct (${decimal(i)}) on the magnitude image. PSIR keeps the right order.`;
    return say`<strong>TI is a little short.</strong> Normal myocardium (${decimal(m)}) is grey instead of black on the magnitude image. On PSIR it is the darkest tissue.`;
}

// ===================== Extra step: two 180° pulses =====================

const DIR_TR = 9000, DIR_TE = 100;
/** M along B₀, t ms after the first 180° pulse; A, B = first and second 180° pulse to readout. t < 0: since the last readout */
function doubleM(t, T1, A, B) {
    const grow = (m, time) => 1 - (1 - m) * Math.exp(-time / T1), start = grow(0, DIR_TR - A);
    if (t < 0) return grow(0, DIR_TR - A + t);
    return t < A - B ? grow(-start, t) : grow(-grow(-start, A - B), t - A + B);
}
/** The first pulse is timed so that CSF is at zero at the readout */
function firstPulse(B) {
    const T1 = Tissue.csf.T1;
    return Math.round(-T1 * Math.log(Math.exp(-B / T1) - (1 - Math.exp(-DIR_TR / T1)) / 2));
}
/** Pulses and waits in the animation: rest, first pulse, long wait, rest, second pulse, short wait, readout */
const DIR_U = { first: 0.04, wait: 0.12, stop: 0.55, second: 0.57, short: 0.65, read: 0.95 };

// ===================== Steps =====================

const loadHead = lesson => Head.load().then(() => lesson.redraw());

const steps = [
    {
        id: 'null', nav: 'Null point', tall: true,
        question: 'Can we make one tissue disappear?',
        lead: 'A 180° pulse turns M upside down. T1 then brings it back, in each tissue at its own speed. After the time <b>TI</b> (inversion time) a 90° pulse makes the signal and it is read (<b>readout</b>).',
        predict: {
            q: 'Right after the 180° pulse, M points down. How does it get back up?',
            options: ['It swings around to the side and then up', 'It gets shorter, is zero for a moment, then grows upward', 'It stays down until the next pulse'],
            answer: 1,
            feedback: 'Only a pulse can turn M. T1 changes its length along B₀, so M passes through zero. This moment is the null point: a 90° pulse has nothing to tip.'
        },
        run: 'Turn M over', duration: 16000,
        controls: [{ type: 'presets', id: 'stop', label: 'Stop at the null point of', items: ORDER.map(k => ({ label: Tissue[k].name, set: { stop: k } })) }],
        explain: `
            <p><b>Null point.</b> M starts at −M₀, so after the time TI it is M₀ (1 − 2e<sup>−TI/T1</sup>). This is zero at TI = T1 × ln 2, about 0.69 × T1. Fat has the shortest T1 and gets there first, CSF last.</p>
            <p><b>Only a preparation.</b> The 180° pulse is put in front of an ordinary sequence. A spin echo, a fast spin echo or a gradient echo can follow the waiting time. TR and TE of that sequence still act on the image as in 2.1.</p>
            <p><b>Why is a tissue bright although M points down?</b> The 90° pulse tips an M of −60% just as well as one of +60%. An ordinary image shows only the size of the signal. Step 4 is about this lost sign.</p>
            <p><b>Higher field.</b> T1 of fat, white and grey matter is longer at 3 T than at 1.5 T, so their null points come later. STIR (step 3) therefore needs a longer TI at 3 T: with the values used here about 200 ms instead of 170 ms. T1 of CSF hardly changes, so the TI of FLAIR (step 2) stays about the same if TR is the same.</p>
            <p><b>About the picture.</b> Typical T1 values at 1.5 T. M of every tissue is drawn as a percentage of its own full length. The image also contains proton density and a short TE of 10 ms, always with the same grey scale. TR is taken as very long, so M is complete before the 180° pulse. The slice is that of a real head: a 7 T MRI, split into the four tissues. The scalp counts as fat.</p>`,
        views: [{ id: 'm', title: 'M of four tissues', sub: 'along B₀, 100% = full length', cls: 'wide' }, { id: 'img', title: 'The image now', sub: 'brightness = length of the arrow' }],
        plots: [{ id: 'mz', title: 'M along B₀ after the 180° pulse' }],
        setup: loadHead,
        change(key, lesson) { if (key === 'stop') { lesson.u = STOP_U[S.stop]; lesson.setRunState('paused'); } },
        draw(u, lesson) {
            const t = recoveryTime(u), pulse = u > PULSE_A && u < PULSE_B, before = u < PULSE_B, turn = before ? phase(u, PULSE_A, PULSE_B) : null;
            const m = perTissue(tissue => before ? 1 : inverted(tissue, t));
            const passed = k => !before && t > NULLS[k] - 0.5;
            S.stop = ORDER.find(k => Math.abs(m[k]) < 0.03) || '';

            columns(lesson.canvas.m, ORDER.map(k => ({ ...Tissue[k], m: m[k], past: passed(k) && NULLS[k] })), { turn, pulse: pulse ? '180° pulse' : '' });
            const signals = perTissue((tissue, k) => pulse ? 0 : tissue.pd * m[k] * Math.exp(-10 / tissue.T2));
            const picture = plainSlice.draw(lesson.canvas.img, signals, { noise: NOISE });
            if (pulse) Plot.label(picture.ctx, 'no readout during the pulse', picture.x + picture.w / 2, picture.y + picture.h / 2, { align: 'center', color: C.muted, px: 13 });

            Plot.draw(lesson.canvas.mz, {
                x: { min: 0, max: T_END, label: 'Time after the 180° pulse = TI (ms)', short: 'TI (ms)' }, y: MZ_AXIS, legend: false,
                series: ORDER.flatMap(k => [
                    ...before ? [] : [{ color: Tissue[k].color, width: 1.5, alpha: 0.4, ...curve(x => inverted(Tissue[k], x), 0, T_END) }],      // how M gets back up is the question
                    { name: Tissue[k].name, color: Tissue[k].color, width: 3, end: !before, ...curve(x => inverted(Tissue[k], x), 0, Math.max(t, 1e-6)) }
                ]),
                points: ORDER.filter(passed).map(k => ({ x: NULLS[k], y: 0, color: Tissue[k].color })),
                vlines: [{ x: t, label: say`TI = ${Math.round(t)} ms`, dash: [4, 4] }]
            });

            if (u <= PULSE_A) return '<strong>At rest.</strong> M of every tissue points up, along B₀, with its full length.';
            if (before) return '<strong>180° pulse.</strong> The pulse turns M over. It is drawn at an angle here, its real length stays the same.';
            return [AT_ZERO[S.stop] || STILL_DOWN[ORDER.filter(k => m[k] < 0).length], ms(t)];
        }
    },

    {
        id: 'flair', nav: 'FLAIR', upright: true,
        question: 'Which lesions does bright CSF hide?',
        lead: 'On a T2-weighted image CSF and many lesions are both bright. <b>FLAIR</b> (fluid-attenuated inversion recovery) reads the signal when M of CSF is zero. A: a lesion in the white matter, as in 2.1, step 4. B: a lesion just below the cortex. C: an old lacune, a small cavity filled with fluid, with a scar (gliosis) around it.',
        predict: {
            q: 'C is bright on the T2-weighted image too. How does it look on FLAIR?',
            options: ['Bright, like A and B', 'Black with a bright rim', 'Completely black'],
            answer: 1,
            feedback: 'The fluid has the T1 of CSF and reaches zero together with it. The scar around it has a shorter T1 and stays bright.'
        },
        controls: [
            { type: 'range', key: 'tiFlair', label: 'TI', min: 1000, max: 3500, step: 10, fmt: ms },
            { type: 'button', id: 'setnull', label: 'Set TI to the null point of CSF', action: s => { s.tiFlair = Math.round(nullTime(Tissue.csf, s.trFlair) / 10) * 10; } }
        ],
        advanced: [{ type: 'range', key: 'trFlair', label: 'TR', min: 5000, max: 10000, step: 500, fmt: ms }],
        explain: `
            <p><b>Why is CSF at zero earlier than in step 1?</b> There M was complete before the 180° pulse. Here the 90° pulse uses up M, and CSF grows back only until the next 180° pulse. With TR 9000 and TI 2550 ms it reaches 76%. It is turned over to −76%, not −100%, and needs less time to zero: 2550 instead of 3120 ms. The shorter TR, the shorter the right TI (try TR in More controls). The null point is T1 × ln[2/(1 + e<sup>−TR/T1</sup>)].</p>
            <p><b>Why are lesions bright?</b> TE is long, so the image is T2-weighted. The T1 of the lesion (1200 ms here) is much shorter than that of CSF, so its M is already back at 76% when CSF is at zero.</p>
            <p><b>When CSF is not black.</b> Blood or much protein in the CSF shortens its T1, and it stays bright: subarachnoid haemorrhage, meningitis. Breathing a high concentration of oxygen under anaesthesia, and contrast agent that has leaked into the CSF, do the same. CSF that flows into the slice after the 180° pulse was never inverted and is bright too, often around the brain stem.</p>
            <p><b>Where FLAIR is weaker.</b> In the posterior fossa and the spinal cord it can miss lesions that a T2-weighted image shows. Read both.</p>
            <p><b>About the picture.</b> Lesions: T1 1200, T2 160 ms, proton density 0.85. All lesion values in this lesson are typical values, not measurements of one patient. The fluid in C has the values of CSF, its rim those of a lesion. Both images have the same TR and a TE of 100 ms. Each has its own grey scale, which stays the same at every TI. The thin dark lines at a short TI: CSF still points down, the tissue beside it up, and inside a shared voxel the two cancel (step 4). On a real fast spin echo the fat of the scalp is brighter than here. The plot shows M at the readout for every possible TI. All other settings stay the same.</p>`,
        views: [{ id: 't2', title: 'T2-weighted', sub: 'no inversion' }, { id: 'fl', title: 'FLAIR', sub: '180° pulse first' }],
        plots: [{ id: 'mz', title: 'M along B₀ at the readout', sub: 'for every TI' }],
        setup: loadHead,
        draw(u, lesson) {
            const TR = S.trFlair, TI = S.tiFlair, TE = Tissue.SEQ.flair.TE, tissues = { ...perTissue(t => t), lesion: LESION, fluid: Tissue.csf };
            const signals = f => Object.fromEntries(Object.entries(tissues).map(([k, t]) => [k, f(t)])), look = { noise: NOISE, arrows: FLAIR_ARROWS };
            flairSlice.draw(lesson.canvas.t2, signals(t => spinEcho(t, { TR, TE }).S), { ...look, max: 0.62 });
            const g = flairSlice.draw(lesson.canvas.fl, signals(t => inversion(t, { TR, TI, TE })), { ...look, max: 0.42 });
            Plot.label(g.ctx, say`TI ${TI} ms`, g.x + 6, g.y + 12, { rim: '#000', px: lesson.canvas.fl.clientWidth < 220 ? 11 : 13 });

            const lines = [{ ...Tissue.wm, width: 2.5 }, { ...LESION, color: C.magenta, width: 2.5 }, { ...Tissue.csf, width: 3 }];
            const roomy = lesson.canvas.mz.clientWidth > 380, end = 4000;               // names at the curves, else a legend
            Plot.draw(lesson.canvas.mz, {
                x: { min: 0, max: end, label: 'TI (ms)', ticks: [0, 1000, 2000, 3000, 4000] }, y: MZ_AXIS, legend: !roomy,
                ...(roomy && { rightPad: 92, endLabels: lines.map(t => ({ y: inverted(t, end, TR), text: t.name, color: t.color })) }),
                series: lines.flatMap(t => [
                    { color: t.color, width: 1.5, alpha: 0.4, ...curve(x => inverted(t, x, TR), 0, end) },
                    { name: t.name, color: t.color, width: t.width, ...curve(x => inverted(t, x, TR), 0, TI) }
                ]),
                points: lines.map(t => ({ x: TI, y: inverted(t, TI, TR), color: t.color })),
                vlines: [{ x: TI, label: say`TI ${TI} ms`, dash: [6, 4] }]
            });

            const m = inverted(Tissue.csf, TI, TR);
            if (Math.abs(m) < 0.05) return '<strong>CSF is black.</strong> A and B stand out now. C has turned black except for its rim: its fluid has the T1 of CSF.';
            const size = t => Math.abs(inversion(t, { TR, TI, TE })), r = size(LESION) / size(Tissue.wm);       // the lesion beside white matter
            if (r < 0.87) return say`<strong>TI is too short.</strong> M of CSF is at ${percent(m)}, so CSF is bright. A and B are darker than white matter, because their M grows back more slowly.`;
            if (r < 1.25) return say`<strong>TI is too short.</strong> M of CSF is still at ${percent(m)}, so CSF gives signal, and A and B hardly stand out. Make TI longer.`;
            return m < 0
                ? say`<strong>TI is still too short.</strong> M of CSF is at ${percent(m)}, so CSF is grey, not black. Make TI longer.`
                : say`<strong>TI is too long.</strong> M of CSF has already grown to ${percent(m)}, so CSF gives signal again.`;
        }
    },

    {
        id: 'stir', nav: 'STIR',
        question: 'STIR makes fat black. Can it make a lesion black too?',
        lead: 'Fatty bone marrow is bright and can mask a lesion. <b>STIR</b> (short TI inversion recovery) reads the signal when M of fat is zero. Now shorten the T1 of the lesion, as subacute blood or a contrast agent does.',
        predict: {
            q: 'The T1 of the lesion falls from 1000 to 250 ms, like that of fat. How does it look on STIR then?',
            options: ['Even brighter', 'It disappears', 'The same as before'],
            answer: 1,
            feedback: 'STIR removes a T1, not a substance. Everything with a T1 near that of fat is at zero at the same moment.'
        },
        run: 'Shorten T1', duration: 9000,
        controls: [{ type: 'range', key: 'tiStir', label: 'TI', min: 100, max: 800, step: 10, fmt: ms }],
        explain: `
            <p><b>Why are oedema and tumours so bright on STIR?</b> At a TI of 170 ms most tissues are still below zero. A lesion with a long T1 is further below than normal tissue, so it gives more signal, and a long T2 adds to it. Most lesions have both.</p>
            <p><b>Dark on STIR is no proof of fat.</b> Blood that is a few weeks old (methaemoglobin) and fluid rich in protein have a short T1 too and can be dark.</p>
            <p><b>After gadolinium.</b> How much signal is lost depends on the uptake. With a usual dose many lesions get darker on STIR, with a strong uptake they can disappear. Use a method that finds fat by its frequency instead.</p>
            <p><b>Three ways to suppress fat.</b> Fat precesses about 3.5 ppm more slowly than water, 220 Hz at 1.5 T (Part 6, step 1). <b>Fat saturation</b> sends a pulse at the frequency of fat just before the sequence, so fat has no M left to tip. <b>Dixon</b> takes images in which water and fat point the same way and opposite ways, and calculates an image of water alone. Neither removes a lesion with a short T1. But fat saturation needs an even field, while Dixon copes better with an uneven one. <b>STIR</b> does not depend on the frequency, so it also works near metal, at the neck and in a large field of view. The price is signal: all other tissues are read before M is complete.</p>
            <p><b>About the picture.</b> A drawn sagittal lumbar spine with typical values at 1.5 T. The marrow is taken as pure fat. Real marrow also contains water, so it is dark grey rather than black on STIR. On a real fast spin echo fat is brighter still. The lesion keeps its T2 of 100 ms. Discs have the values of muscle, nerve roots those of white matter. Both images have the same grey scale.</p>`,
        views: [{ id: 'plain', title: 'Without inversion', sub: `TR ${STIR.TR}, TE ${STIR.TE} ms` }, { id: 'stir', title: 'STIR', sub: 'the same with a 180° pulse before it' }],
        plots: [{ id: 'mz', title: 'M along B₀ after the 180° pulse', cls: 'wide' }, { id: 'sig', title: 'Signal of the lesion' }],
        draw(u, lesson) {
            const { TR, TE } = STIR, TI = S.tiStir, T1 = lerp(...T1_LESION, phase(u, 0.05, 0.95)), withT1 = x => ({ ...METASTASIS, T1: x }), lesion = withT1(T1);
            const tissues = { fat: Tissue.fat, wm: Tissue.wm, csf: Tissue.csf, muscle: Tissue.muscle, lesion };
            const signals = f => Object.fromEntries(Object.entries(tissues).map(([k, t]) => [k, f(t)]));
            const plain = t => spinEcho(t, { TR, TE }).S, stir = t => Math.abs(inversion(t, { TR, TI, TE }));
            spine(lesson.canvas.plain, signals(plain));
            spine(lesson.canvas.stir, signals(stir));

            const course = t => curve(x => afterPulse(t, x, TI, TR), 0, 1000);
            Plot.draw(lesson.canvas.mz, {
                x: { min: 0, max: 1000, label: 'Time after the 180° pulse (ms)', short: 'Time (ms)' }, y: MZ_AXIS,
                series: [
                    ...(T1 < METASTASIS.T1 ? [{ name: 'Lesion before', color: C.magenta, width: 1.5, dash: [3, 4], ...course(METASTASIS) }] : []),
                    { name: 'Lesion', color: C.magenta, width: 5, ...course(lesion) }, { name: 'Fat, marrow', color: Tissue.fat.color, width: 2, ...course(Tissue.fat) }
                ],
                points: [{ x: TI, y: inverted(lesion, TI, TR), color: C.magenta }, { x: TI, y: inverted(Tissue.fat, TI, TR), color: Tissue.fat.color }],
                vlines: [{ x: TI, label: say`TI ${TI} ms`, dash: [6, 4] }]
            });
            const [from, to] = T1_LESION, soFar = f => curve(x => f(withT1(x)), Math.min(T1, from - 1e-6), from);
            Plot.draw(lesson.canvas.sig, {
                x: { min: to, max: from, reverse: true, label: 'T1 of the lesion (ms)', ticks: [1000, 750, 500, 250] }, y: { min: 0, max: 0.7, label: 'Signal', ticks: [0, 0.2, 0.4, 0.6] },
                series: [{ name: 'Without inversion', color: C.muted, width: 2, ...soFar(plain) }, { name: 'STIR', color: '#ffffff', width: 3, ...soFar(stir) }],
                points: [{ x: T1, y: plain(lesion), color: C.muted }, { x: T1, y: stir(lesion), color: '#ffffff' }]
            });

            const m = inverted(Tissue.fat, TI, TR), time = say`T1 ${Math.round(T1)} ms`;
            if (m < -0.07) return [say`<strong>TI is too short.</strong> M of fat is still at ${percent(m)}, so fat and marrow give signal.`, time];
            if (m > 0.07) return [say`<strong>TI is too long for fat.</strong> M of fat has already grown to ${percent(m)}, so fat and marrow give signal again.`, time];
            if (T1 === from) return ['<strong>Before.</strong> Without inversion both marrow and lesion are bright. On STIR the marrow is black, and the lesion is the brightest thing in the bone.', time];
            if (T1 > 1.1 * to) return [say`<strong>T1 gets shorter.</strong> It has fallen to ${Math.round(T1)} ms. The curve of the lesion moves toward that of fat, and the lesion fades on STIR.`, time];
            return ['<strong>The lesion is gone on STIR.</strong> It has the T1 of fat, so both are at zero together. That is why STIR is not used after gadolinium (2.3).', time];
        }
    },

    {
        id: 'sign', nav: 'PSIR', upright: true, link: { label: 'Continue: 2.3 Contrast agents →', href: 'agent.html' },
        question: 'Does this tissue point up or down?',
        lead: 'After a 180° pulse some tissues may still point down when the signal is read. An ordinary image (<b>magnitude</b>) shows only how long M is, not where it points. An image that keeps the sign is called <b>PSIR</b> (phase-sensitive inversion recovery).',
        predict: {
            q: 'In the brain you shorten TI from 1000 to 400 ms. How does the magnitude image look then?',
            options: ['Still T1-weighted: white matter brightest, CSF dark', 'Like a T2-weighted image: CSF brightest, white matter dark', 'Everything is black'],
            answer: 1,
            feedback: 'At 400 ms white matter is at zero, while grey matter and CSF still point down. The magnitude image shows only how long M is, so CSF is brightest. Compare the PSIR image: it keeps the sign.'
        },
        controls: [
            { type: 'presets', id: 'obj', label: 'Object', items: [{ label: 'Brain', set: { obj: 'brain' } }, { label: 'Heart, infarct after contrast (2.3)', set: { obj: 'heart' } }] },
            ...Object.entries(OBJECTS).map(([k, o]) => ({ type: 'range', key: o.key, label: 'TI', min: o.min, max: o.max, step: 10, fmt: ms, when: s => s.obj === k }))
        ],
        explain: `
            <p><b>How does the scanner know the sign?</b> It acquires a second image with M upright as a reference. A signal from an M that points down has the opposite phase (180°).</p>
            <p><b>MPRAGE.</b> The usual 3D T1-weighted image of the brain is also an inversion recovery: a 180° pulse, a wait of about 1000 ms, then a train of fast gradient echoes with small flip angles (Part 1, step 7). At this TI white and grey matter are above zero and CSF is close to zero, so a magnitude image is enough.</p>
            <p><b>Late enhancement of the heart.</b> Ten minutes after the injection an infarct holds more contrast agent than normal myocardium. Its T1 is shorter, so it crosses zero first. The TI that makes normal myocardium black changes with dose and time, so it is usually looked for with a quick series of test images (TI scout). PSIR keeps the infarct brighter than normal myocardium even if TI is somewhat off.</p>
            <p><b>Dark lines.</b> Where one tissue points up and its neighbour down, the two cancel inside the voxels along the border. In the brain at a TI near 490 ms the magnitude image shows this line between white and grey matter.</p>
            <p><b>About the picture.</b> Heart: short axis, LV and RV are the left and right ventricle. T1 after contrast: infarct 270, blood 320, normal myocardium 450 ms (typical at 1.5 T). A 180° pulse every 1800 ms (heart, every second beat) or 2400 ms (brain). TE is left out. The readout counts as one 90° pulse that uses up M, as in step 2. The grey scale is the same at every TI. On PSIR the background is grey, because it is noise around zero. The heart comes from a real MRI (King’s College London, Medical Segmentation Decathlon, CC BY-SA 4.0). The infarct in it is simulated, and fat is suppressed.</p>`,
        views: [{ id: 'mag', title: 'Magnitude image', sub: 'size only' }, { id: 'ps', title: 'PSIR image', sub: 'size and sign, grey = 0' }],
        plots: [{ id: 'size', title: 'Size of the signal at each TI' }, { id: 'signed', title: 'The same signal with its sign' }],
        setup: lesson => { loadHead(lesson); heartSlice.load().then(() => lesson.redraw()); },
        draw(u, lesson) {
            const o = OBJECTS[S.obj], TI = S[o.key], heart = S.obj === 'heart', list = Object.entries(o.tissues), at = (t, x) => inversion(t, { TR: o.TR, TI: x });
            const v = Object.fromEntries(list.map(([k, t]) => [k, at(t, TI)]));
            const show = (canvas, [min, max], signed) => {
                const { ctx, w, h } = Plot.prepare(canvas), box = { x: 0, y: 0, w, h: h - SCALE }, look = { min, max, signed, noise: NOISE };
                const g = heart ? heartSlice.paint(ctx, box, v, { ...look, ...HEART_VIEW }) : plainSlice.paint(ctx, box, { ...v, fat: at(Tissue.fat, TI) }, look);
                if (heart) [['LV', 322, 245], ['RV', 128, 300]].forEach(([text, x, y]) => Plot.label(g.ctx, text, g.X(x), g.Y(y), { align: 'center', rim: '#000' }));
                greyScale(g, [min, max]);
            };
            show(lesson.canvas.mag, [0, o.white], false);
            show(lesson.canvas.ps, [BLACK, o.white], true);

            const roomy = lesson.canvas.size.clientWidth > 380;                         // names at the curves, else a legend
            const plot = (canvas, f, y) => Plot.draw(canvas, {
                x: { min: o.min, max: o.end, label: 'TI (ms)' }, y, legend: !roomy,
                ...(roomy && { rightPad: o.pad, endLabels: list.map(([, t]) => ({ y: f(at(t, o.end)), text: t.name, color: t.color })) }),
                series: list.flatMap(([, t]) => [
                    { color: t.color, width: 1.5, alpha: 0.4, ...curve(x => f(at(t, x)), o.min, o.end) },
                    { name: t.name, color: t.color, width: 2.5, ...curve(x => f(at(t, x)), o.min, TI) }
                ]),
                points: list.map(([k, t]) => ({ x: TI, y: f(v[k]), color: t.color })), vlines: [{ x: TI, label: say`TI ${TI} ms`, dash: [6, 4] }]
            });
            plot(lesson.canvas.size, Math.abs, { min: 0, max: 0.8, label: 'Size', ticks: [0, 0.4, 0.8] });
            plot(lesson.canvas.signed, x => x, { min: -0.5, max: 0.8, label: 'Signal', ticks: [-0.4, 0, 0.4, 0.8] });
            return heart ? heartCaption(v) : brainCaption(v);
        }
    },

    {
        id: 'dir', nav: 'Double inversion', upright: true, atEnd: true, extra: true,
        question: 'Can two tissues be black at once?',
        lead: 'One 180° pulse has one TI and nulls one T1. <b>Double inversion recovery (DIR)</b> uses two 180° pulses. The first one is timed here so that CSF is always at zero at the readout (90° pulse). You choose the second one. A and B are lesions inside the cortex.',
        predict: {
            q: 'When must the second 180° pulse come, so that white matter is black as well?',
            options: ['Right after the first one', 'About 400 ms before the readout', 'Right before the readout'],
            answer: 1,
            feedback: 'White matter needs about 0.69 × 600 ms, some 400 ms, from −100% to zero. The first pulse comes so early that CSF reaches zero at the same moment.'
        },
        run: 'Play both pulses', duration: 14000,
        controls: [{ type: 'range', key: 'tiSecond', label: 'Second 180° pulse before the readout', min: 200, max: 800, step: 10, fmt: ms }],
        explain: `
            <p><b>Two unknowns, two equations.</b> M of CSF and M of white matter must both be zero at the readout. For TR 9000 ms the two pulses then come 3300 and 410 ms before it. The second time is close to the null point of white matter alone (0.69 × 600 ms).</p>
            <p><b>What it is for.</b> Lesions in the cortex, for example in multiple sclerosis. On FLAIR such a lesion is only 1.4 times as bright as the cortex around it, on DIR (at 410 ms) 1.9 times, and white matter no longer distracts.</p>
            <p><b>The price.</b> Only a quarter to a third of M is left at the readout, so the images are noisy. Flow and an uneven B₁ field cause artifacts. In practice DIR is read together with FLAIR.</p>
            <p><b>About the picture.</b> Typical values at 1.5 T; lesion T1 1200, T2 160 ms, TE 100 ms. Fat is suppressed in both images. FLAIR: TR 9000, TI 2550 ms. DIR is averaged twice. Each image has its own grey scale.</p>`,
        views: [{ id: 'fl', title: 'FLAIR', sub: 'one inversion' }, { id: 'di', title: 'DIR', sub: 'two inversions' }],
        plots: [{ id: 'm', title: 'M of each tissue' }, { id: 'mz', title: 'M along B₀' }],
        setup: loadHead,
        draw(u, lesson) {
            const idle = lesson.runState === 'idle';                                    // before the run every panel shows the readout, so that the slider moves them all
            if (idle) u = 1;
            const B = S.tiSecond, A = firstPulse(B), wait = A - B, { first, wait: w0, stop, second, short, read } = DIR_U;
            const t = u < w0 ? 0 : u < short ? wait * phase(u, w0, stop) : wait + B * phase(u, short, read);
            const turn = u < w0 ? phase(u, first, w0) : u >= stop && u < short ? phase(u, second, short) : null;
            const now = T1 => doubleM(turn === null ? t : t - 1e-6, T1, A, B);         // while a pulse plays: M before it
            const list = [Tissue.wm, Tissue.gm, { ...LESION, color: C.magenta }, Tissue.csf];
            columns(lesson.canvas.m, list.map(x => ({ ...x, m: now(x.T1) })), { turn, pulse: !turn ? '' : u < w0 ? 'First 180° pulse' : 'Second 180° pulse' });

            const tissues = { wm: Tissue.wm, gm: Tissue.gm, csf: Tissue.csf, lesion: LESION };          // fat is suppressed
            const signals = f => Object.fromEntries(Object.entries(tissues).map(([k, x]) => [k, f(x)]));
            const look = { crop: HeadSlice.BRAIN, arrows: CORTEX_ARROWS };
            cortexSlice.draw(lesson.canvas.fl, signals(x => inversion(x, Tissue.SEQ.flair)), { ...look, max: 0.42, noise: NOISE });
            const shown = u >= read, picture = cortexSlice.draw(lesson.canvas.di, shown ? signals(x => x.pd * doubleM(A, x.T1, A, B) * Math.exp(-DIR_TE / x.T2)) : {}, { max: 0.18, ...look, noise: shown ? NOISE / Math.SQRT2 : 0, arrows: shown ? look.arrows : [] });
            if (!shown) Plot.label(picture.ctx, 'no readout yet', picture.x + picture.w / 2, picture.y + picture.h / 2, { align: 'center', color: C.muted, px: 13 });

            const from = -4400, pieces = [[from, -A], [-A, -B], [-B, 0]], seen = t - A;                 // on the axis 0 = readout
            const piece = (x, a, b) => curve(s => doubleM(clamp(s + A, a + A + (a > from ? 1e-6 : 0), b + A - 1e-6), x.T1, A, B), a, b, 120);
            Plot.draw(lesson.canvas.mz, {
                x: { min: from, max: 320, label: 'Time from the readout (ms)', short: 'Time (ms)', ticks: [-4000, -3000, -2000, -1000, 0] }, y: MZ_AXIS, legend: false,
                series: list.flatMap(x => [
                    ...pieces.map(([a, b]) => ({ color: x.color, width: 1.5, alpha: 0.35, ...piece(x, a, b) })),
                    ...pieces.filter(([a]) => a < seen || a === from).map(([a, b]) => ({ name: x.name, color: x.color, width: 2.5, ...piece(x, a, Math.min(b, seen)) }))
                ]),
                points: list.map(x => ({ x: seen, y: now(x.T1), color: x.color })),
                vlines: [{ x: -A, label: '180°', color: C.orange }, { x: -B, label: '180°', color: C.orange }, { x: 0, color: C.orange, dash: [6, 4] }],
                after: (ctx, { X, m }) => Plot.label(ctx, '90°', X(0) + 7, m.t - 9, { weight: 400 })        // beside its line: the second 180° pulse can be close
            });

            const time = u < w0 ? '' : `${seen ? '−' : ''}${Math.round(-seen)} ms`, wm = doubleM(A, Tissue.wm.T1, A, B), black = Math.abs(wm) < 0.035;
            const before = x => doubleM(wait - 1e-6, x.T1, A, B);
            if (idle) return black
                ? ['<strong>CSF and white matter are black on DIR.</strong> The cortex and its lesions remain. Play both pulses to see how.', '0 ms']
                : ['<strong>CSF is black on DIR, but white matter gives signal.</strong> Move the second pulse until both are black.', '0 ms'];
            if (u <= first) return ['<strong>At rest.</strong> M of every tissue points up. CSF is not complete yet, because its T1 is long.', time];
            if (u < w0) return ['<strong>First 180° pulse.</strong> M of every tissue is turned over.', time];
            if (u < stop) return [say`<strong>A long wait.</strong> Until the second pulse white matter gets to ${percent(before(Tissue.wm))}, CSF only to ${percent(before(Tissue.csf))}.`, time];
            if (u < short) return [say`<strong>Second 180° pulse.</strong> Everything is turned over again: white matter goes to ${percent(-before(Tissue.wm))}, CSF to ${percent(-before(Tissue.csf))}.`, time];
            if (u < read) return ['<strong>A short wait.</strong> White matter starts far from zero and moves fast, CSF starts close to zero and moves slowly.', time];
            return [black
                ? '<strong>Readout.</strong> CSF and white matter reach zero together. Grey matter and the lesion are still below zero, so only they give signal.'
                : say`<strong>Readout.</strong> CSF is at zero, but white matter is at ${percent(wm)}, so it gives signal on DIR.`, time];
        }
    }
];

const lesson = new Lesson({ steps, state: S, fresh: true });
