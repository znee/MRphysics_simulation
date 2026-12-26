/**
 * Part 2.6: Perfusion
 *
 * Two tracers show how much blood reaches the tissue: an injected agent that stays in the vessels (step 1, DSC) and
 * blood that RF has inverted in the neck (steps 2 and 3, ASL). Every picture is a function of the progress u and the
 * settings S. Step 1: a population curve for the agent in the blood, static dephasing around the vessels, 1.5 T.
 * Steps 2 and 3: the one-compartment model of the ASL consensus. Tissue values from contrast.js.
 *
 * Colours: magenta = blood, vessels and labelled blood; green = agent; yellow = the lesion or region that is compared
 * with normal tissue; white = M, the signal of normal tissue; orange = RF; blue, grey, orange small arrows = slower,
 * average, faster precession (Part 1).
 */

const { C, curve } = Plot;

const S = {
    vb: 8,                                  // step 1: blood volume of the lesion, %
    flowA: 20, field: 3, tau: 1800,         // step 2: ml/100 g/min, tesla, ms
    pld: 3000, late: 2600, seen: 3000       // step 3: ms; seen = shortest delay tried so far
};

// ===================== The brain with its vessels and regions =====================

/** The label map calls the deep grey nuclei white matter; both have the blood flow of grey matter. Right side, left side, thalami */
const DEEP = [{ x: 190, y: 238, rx: 11, ry: 28, angle: 0.25 }, { x: 322, y: 236, rx: 11, ry: 28, angle: -0.25 },
    { x: 228, y: 266, rx: 16, ry: 22, angle: 0.3, on: ['wm'] }, { x: 290, y: 262, rx: 16, ry: 20, angle: -0.3, on: ['wm'] }];
const LESION = { x: 187, y: 170, rx: 19, wobble: 0.06 }, NORMAL = { x: 326, y: 172, rx: 13 };        // NORMAL: white matter of the other side
const REGION_A = { x: 395, y: 225, rx: 42 };
const TERRITORY = { x: 388, y: 232, rx: 80, ry: 96 };                                                // of the left middle cerebral artery
const inTerritory = ({ x, y }) => Math.hypot((x - TERRITORY.x) / TERRITORY.rx, (y - TERRITORY.y) / TERRITORY.ry) < 1;

const dscSlice = new Slice({ deep: DEEP, lesion: [LESION], artery: BRAIN_VESSELS.arteries, sinus: BRAIN_VESSELS.sinus });
const aslSlice = new Slice({ aGm: [{ ...REGION_A, on: ['gm'] }], aWm: [{ ...REGION_A, on: ['wm'] }], deep: DEEP, artery: BRAIN_VESSELS.arteries });
const lateSlice = new Slice({
    lateGm: [{ ...TERRITORY, on: ['gm'] }], lateWm: [{ ...TERRITORY, on: ['wm'] }], deep: DEEP.filter((_, i) => i !== 1), lateDeep: [DEEP[1]],
    artery: BRAIN_VESSELS.arteries.filter(a => !inTerritory(a)), lateArtery: BRAIN_VESSELS.arteries.filter(inTerritory)
});

// ===================== Step 1: the agent passes through the brain =====================

const DSC = { TR: 1500, TE: 40, fa: 60 };               // ms, ms, degrees
const PPM_PER_MM = 0.34, MHZ_PER_T = 42.577, B0 = 1.5;  // susceptibility of the agent
const BLOOD_SHARE = { gm: 0.04, wm: 0.02 };

/** Agent in arterial blood (mmol/L) after 0.1 mmol/kg: population curve of Parker et al. 2006, 9 s later for the way to the brain */
function arterial(sec) {
    const t = (sec - 9) / 60, wave = (area, mean, sd) => area / (sd * Math.sqrt(2 * Math.PI)) * Math.exp(-((t - mean) ** 2) / (2 * sd * sd));
    return t <= 0 ? 0 : wave(0.809, 0.17046, 0.0563) + wave(0.330, 0.365, 0.132) + 1.05 * Math.exp(-0.1685 * t) / (1 + Math.exp(-38.078 * (t - 0.483)));
}
/** The same after the capillaries, where the blood spends 4.5 s on average; a value every 0.05 s */
const CAPILLARY = (() => {
    const step = 0.05, keep = Math.exp(-step / 4.5), out = new Float32Array(1202);
    for (let i = 1; i < out.length; i++) out[i] = out[i - 1] * keep + arterial((i - 0.5) * step) * (1 - keep);
    return out;
})();
const inCapillaries = sec => { const p = sec / 0.05, i = Math.floor(p); return lerp(CAPILLARY[i], CAPILLARY[i + 1], p - i); };

/** Rise of 1/T2* (1/s) in tissue with this share of blood: vessels in all directions, static dephasing (Yablonskiy and Haacke 1994) */
const rise = (share, sec) => 2 * Math.PI * MHZ_PER_T * B0 * PPM_PER_MM / 3 * share * inCapillaries(sec);
const signalLeft = (share, sec) => Math.exp(-DSC.TE / 1000 * rise(share, sec));
/** Inside a large vessel (whole blood at 1.5 T) */
const riseInBlood = c => 7.62 * c + 0.74 * c * c;
const dscSignal = (tissue, more = 0) => Tissue.gradientEcho(tissue, { ...DSC, r2p: Tissue.R2P + more }).S;

/** Vessels in the enlarged tissue, each fills 1% of the square: centres and radius as parts of its side */
const VESSELS = [[0.5, 0.52], [0.2, 0.24], [0.78, 0.77], [0.8, 0.22], [0.2, 0.78], [0.5, 0.14], [0.14, 0.51], [0.86, 0.5], [0.5, 0.87], [0.34, 0.4]];
const RADIUS = Math.sqrt(0.01 / Math.PI);
const HZ_AT_WALL = PPM_PER_MM * MHZ_PER_T * B0 / 2;     // for 1 mmol/L, vessel at right angles to B₀
/** Change of the precession frequency (Hz) for 1 mmol/L of agent: faster above and below a vessel, slower beside it (B₀ up) */
const shift = (count, x, y) => VESSELS.slice(0, count).reduce((sum, [a, b]) => {
    const dx = x - a, dy = y - b, r2 = Math.max(dx * dx + dy * dy, RADIUS ** 2);
    return sum + HZ_AT_WALL * RADIUS ** 2 * (dy * dy - dx * dx) / (r2 * r2);
}, 0);

const GRID = 9, TINT = 48;                              // arrows per side, pixels of the coloured ground
const patterns = {};
/** Water arrows between the vessels and the ground colour, for 1 mmol/L */
function pattern(count) {
    const cells = n => Array.from({ length: n * n }, (_, i) => [(i % n + 0.5) / n, (Math.floor(i / n) + 0.5) / n]);
    return patterns[count] ??= {
        ground: cells(TINT).map(([x, y]) => shift(count, x, y)),
        water: cells(GRID).filter(([x, y]) => VESSELS.slice(0, count).every(([a, b]) => Math.hypot(x - a, y - b) > RADIUS + 0.035)).map(([x, y]) => ({ x, y, hz: shift(count, x, y) }))
    };
}
/** Places of the agent in a vessel, as parts of its radius */
const DOTS = (() => {
    let seed = 11;
    const next = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    return VESSELS.map(() => Array.from({ length: 24 }, () => { const r = Math.sqrt(next()), a = 2 * Math.PI * next(); return [r * Math.cos(a), r * Math.sin(a)]; }));
})();
const speedColor = hz => Plot.speed(clamp(0.5 + hz / 36));

function drawTissue(canvas, sec) {
    const { ctx, w, h } = Plot.prepare(canvas), gap = 14, top = 20, side = Math.min((w - gap - 4) / 2, h - top - 28), x0 = (w - 2 * side - gap) / 2;
    if (side < 20) return;                              // the canvas has no size yet
    const c = inCapillaries(sec);
    [['White matter', 100 * BLOOD_SHARE.wm, Tissue.wm.color], ['Lesion', S.vb, C.yellow]].forEach(([name, count, color], i) => {
        const left = x0 + i * (side + gap), { ground, water } = pattern(count);
        const off = Slice.buffer(TINT), octx = off.getContext('2d'), img = octx.createImageData(TINT, TINT);
        ground.forEach((hz, j) => img.data.set([...speedColor(hz * c).match(/\d+/g).map(v => 0.32 * v), 255], 4 * j));
        octx.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = true; ctx.drawImage(off, left, top, side, side);
        const long = 0.074 * side;
        water.forEach(({ x, y, hz }) => {
            const a = 2 * Math.PI * hz * c * DSC.TE / 1000, dx = Math.sin(a) * long / 2, dy = -Math.cos(a) * long / 2, px = left + x * side, py = top + y * side;
            Plot.arrow(ctx, px - dx, py - dy, px + dx, py + dy, speedColor(hz * c), 1.8);
        });
        VESSELS.slice(0, count).forEach(([x, y], k) => {
            const px = left + x * side, py = top + y * side, r = RADIUS * side;
            ctx.fillStyle = '#2b1020'; ctx.strokeStyle = C.magenta; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(px, py, r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
            ctx.fillStyle = C.green;
            DOTS[k].slice(0, Math.round(5 * c)).forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(px + dx * (r - 3), py + dy * (r - 3), 1.7, 0, 2 * Math.PI); ctx.fill(); });
        });
        ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.strokeRect(left, top, side, side);
        Plot.label(ctx, say`${say(name)}: ${count}% blood`, left + side / 2, 9, { align: 'center', color });
        if (!i) Plot.label(ctx, 'B₀ ↑', left + 5, top + side - 10, { px: 11 });
    });
    // What the arrows and dots mean
    const y = top + side + 16, style = { px: 11, weight: 500, color: C.muted };
    ctx.font = `500 11px ${Plot.FONT}`;
    const items = [['agent', C.green, null], ['arrow = phase at TE', C.muted, 0], ['slower', Plot.speed(0), -0.6], ['faster', Plot.speed(1), 0.6]];
    const wide = items.map(([text]) => ctx.measureText(say(text)).width + 15), space = Math.min(16, (w - 8 - wide.reduce((a, b) => a + b)) / 3);
    let x = (w - wide.reduce((a, b) => a + b) - 3 * space) / 2;
    items.forEach(([text, color, turn], i) => {
        if (turn === null) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x + 5, y, 3, 0, 2 * Math.PI); ctx.fill(); }
        else Plot.arrow(ctx, x + 5 - 6 * Math.sin(turn), y + 6 * Math.cos(turn), x + 5 + 6 * Math.sin(turn), y - 6 * Math.cos(turn), color, 1.8);
        Plot.label(ctx, text, x + 14, y, style);
        x += wide[i] + space;
    });
}

// ===================== Steps 2 and 3: labelled blood =====================

const INVERTED = 0.85, PARTITION = 0.9;                 // share of the inversion that succeeds; ml of blood per g of tissue
const ARRIVAL = { artery: 700, gm: 1200, wm: 1700 };    // ms from the neck
const FLOW = { gm: 60, wm: 22 };                        // ml/100 g/min

/** Control minus label, as a share of the signal: one compartment, the label fades with T1 of blood. flow in ml/100 g/min, times in ms, t from the start */
function labelInTissue(flow, arrival, t, { tau = S.tau, T1 = Tissue.T1_BLOOD[S.field] } = {}) {
    const arrived = Math.min(tau, t - arrival);
    return arrived <= 0 ? 0 : 2 * INVERTED / PARTITION * flow / 6000 * T1 / 1000 * (Math.exp(-(t - arrived) / T1) - Math.exp(-t / T1));
}
/** The same inside a large artery, while labelled blood passes */
const labelInArtery = (arrival, t, { tau = S.tau, T1 = Tissue.T1_BLOOD[S.field] } = {}) => t >= arrival && t - arrival <= tau ? 2 * INVERTED * Math.exp(-arrival / T1) : 0;

/** Image without label: proton density weighted */
const control = b0 => Object.fromEntries([...Tissue.ORDER, 'blood'].map(k => [k, Tissue.spinEcho({ ...Tissue[k], ...(k === 'blood' && { T1: Tissue.T1_BLOOD[b0] }) }, { TR: 4500, TE: 15, b0 }).S]));
const WINDOW = { image: 0.8, difference: 0.008 };       // signal shown white: the difference is 100 times brighter

/** On a wide plot the names stand beside the curves; on a phone the legend above has more room */
const roomy = canvas => canvas.clientWidth > 520;

const PLD = 2000, IMAGE_U = 0.92;                       // step 2: ms of delay; the run stops here and shows the image
const percent = (v, digits = 0) => `${(100 * v).toFixed(digits)}%`;

/** Two lanes: blood on its way from the neck to the grey matter, without and with labelling */
function drawLanes(canvas, { t, started, taken }) {
    const { ctx, w, h } = Plot.prepare(canvas), T1 = Tissue.T1_BLOOD[S.field], PORTION = 200;
    const block = 84, neck = 40, brain = w - block - 4, X = q => neck + q / ARRIVAL.gm * (brain - neck), cell = X(PORTION) - X(0);
    const high = Math.min(74, (h - 76) / 2), less = labelInTissue(FLOW.gm, ARRIVAL.gm, t);
    [['Control: the blood is not inverted', false], ['Label: RF inverts the blood in the neck', true]].forEach(([name, labelled], i) => {
        const y = 22 + i * (high + 32), mid = y + high / 2;
        Plot.label(ctx, name, 4, y - 12);
        ctx.fillStyle = '#0f1a2e'; ctx.fillRect(4, y, brain - 4, high);
        ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(brain, mid); ctx.stroke();         // M = 0
        ctx.save(); ctx.beginPath(); ctx.rect(4, y, brain - 4, high); ctx.clip();
        for (let k = Math.floor((t - ARRIVAL.gm) / PORTION) - 1; k <= Math.ceil((t + 300) / PORTION); k++) {
            const q = t - (k + 0.5) * PORTION, x = X(q), left = Math.exp(-Math.max(q, 0) / T1);              // q = time since its middle passed the neck
            const tagged = labelled && started && k >= 0 && k * PORTION < S.tau, m = tagged && q > 0 ? 1 - 2 * INVERTED * left : 1;
            const from = Math.max(neck, x - cell / 2 + 1), to = x + cell / 2 - 1;
            if (tagged && to > from) { ctx.globalAlpha = 0.75 * left; ctx.fillStyle = C.magenta; ctx.fillRect(from, y + 1, to - from, high - 2); ctx.globalAlpha = 1; }
            if (Math.abs(m) < 0.08) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, mid, 3, 0, 2 * Math.PI); ctx.fill(); }
            else Plot.arrow(ctx, x, mid, x, mid - m * (high / 2 - 5), '#ffffff', 3.5);
        }
        ctx.restore();
        ctx.strokeStyle = C.magenta; ctx.lineWidth = 2;
        ctx.beginPath(); [y, y + high].forEach(at => { ctx.moveTo(4, at); ctx.lineTo(brain, at); }); ctx.stroke();
        const rf = labelled && started && t < S.tau;
        ctx.strokeStyle = rf ? C.orange : C.muted; ctx.lineWidth = rf ? 6 : 1.5; ctx.setLineDash(rf ? [] : [4, 4]);
        ctx.beginPath(); ctx.moveTo(neck, y - 4); ctx.lineTo(neck, y + high + 4); ctx.stroke(); ctx.setLineDash([]);
        if (rf) Plot.label(ctx, 'RF', neck - 8, y + high - 10, { align: 'right', color: C.orange, weight: 700 });

        ctx.fillStyle = Tissue.gm.color; ctx.fillRect(brain, y - 4, block, high + 8);
        if (taken) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.strokeRect(brain + 1.5, y - 2.5, block - 3, high + 5); }
        const inBlock = { align: 'center', color: C.surface, rim: null };
        Plot.label(ctx, 'grey matter', brain + block / 2, y + 12, { ...inBlock, px: 11 });
        Plot.label(ctx, percent(labelled ? 1 - less : 1, started ? 1 : 0), brain + block / 2, mid + 6, { ...inBlock, px: 17, weight: 700 });
    });
    const bottom = Math.min(h - 9, 2 * high + 74), style = { align: 'center', color: C.muted, weight: 500 };
    Plot.label(ctx, 'neck', neck, bottom, style);
    if (less >= 0.0005) Plot.label(ctx, say`${percent(less, 1)} less`, brain + block / 2, bottom, { align: 'center', color: C.magenta });
    else Plot.label(ctx, 'brain', brain + block / 2, bottom, style);
    const from = Plot.label(ctx, 'blood flow', neck + 30, bottom, { ...style, align: 'left' }) + ctx.measureText(say('blood flow')).width + 8;
    Plot.arrow(ctx, from, bottom, brain - 22, bottom, C.magenta, 4);
}

/** Control and label image, and their difference 100 times brighter */
function drawSubtraction(canvas, t) {
    const { ctx, w, h } = Plot.prepare(canvas), { HEAD } = Slice, wide = Math.min(0.3 * w, (h - 40) / 2 * HEAD.w / HEAD.h), high = wide * HEAD.h / HEAD.w, plain = control(S.field);
    const gm = labelInTissue(FLOW.gm, ARRIVAL.gm, t), wm = labelInTissue(FLOW.wm, ARRIVAL.wm, t), artery = labelInArtery(ARRIVAL.artery, t), a = S.flowA / FLOW.gm;
    const still = { ...plain, deep: plain.gm, aGm: plain.gm, aWm: plain.wm, artery: plain.blood };
    const label = { gm, wm, deep: gm, aGm: a * gm, aWm: a * wm, artery };
    const difference = Object.fromEntries(Object.entries(label).map(([k, v]) => [k, v * still[k]]));
    const labelled = Object.fromEntries(Object.entries(still).map(([k, v]) => [k, v - (difference[k] || 0)]));
    aslSlice.paint(ctx, { x: 0, y: 18, w: wide, h: high }, still, { max: WINDOW.image, n: 64 });
    aslSlice.paint(ctx, { x: 0, y: 40 + high, w: wide, h: high }, labelled, { max: WINDOW.image, n: 64 });
    Plot.label(ctx, 'Control', wide / 2, 8, { align: 'center' });
    Plot.label(ctx, 'minus label', wide / 2, 30 + high, { align: 'center' });
    const x = wide + 24;
    const g = aslSlice.paint(ctx, { x, y: 18, w: w - x, h: h - 20 }, difference, { max: WINDOW.difference, n: 64, signed: true, noise: 0.0004, rings: [{ ...REGION_A, color: C.yellow, dash: [4, 3] }] });
    Plot.label(ctx, '=', wide + 12, h / 2 + 8, { align: 'center', px: 18, weight: 700 });
    Plot.label(ctx, t ? 'Difference, 100 times brighter' : 'Difference', g.x + g.w / 2, 8, { align: 'center' });
    Plot.label(ctx, 'A', g.X(REGION_A.x + 44), g.Y(REGION_A.y - 46), { align: 'center', color: C.yellow, px: 15, weight: 700 });
}

/** Step 3: what the usual labelling gives after the delay pld in grey matter that the blood reaches after `arrival` */
const LATE = { tau: 1800, T1: Tissue.T1_BLOOD[3] };
const afterDelay = (pld, arrival) => labelInTissue(FLOW.gm, arrival, LATE.tau + pld, LATE);

/** Names at the left end of the two curves of the plot, kept apart and above the axis */
function nameCurves(ctx, x, Y) {
    const normal = afterDelay(S.seen, ARRIVAL.gm), late = afterDelay(S.seen, S.late), one = normal - late < 1e-6;
    const low = Math.min(Y(100 * late), Y(0) - 8), high = Math.min(Y(100 * normal), low - 15);
    if (one) return Plot.label(ctx, 'both sides', x, low, { align: 'right' });
    Plot.label(ctx, 'normal side', x, high, { align: 'right' });
    Plot.label(ctx, 'narrowed side', x, low, { align: 'right', color: C.yellow });
}

function drawTerritory(canvas, values, options) {
    const { ctx, w, h } = Plot.prepare(canvas);
    const g = lateSlice.paint(ctx, { x: 0, y: 0, w, h }, values, { n: 64, signed: true, ...options, rings: [{ ...TERRITORY, color: C.yellow, dash: [5, 4] }] });
    [['R', 14], ['L', g.w - 14]].forEach(([side, x]) => Plot.label(ctx, side, g.x + x, g.y + 14, { align: 'center', px: 14, weight: 700 }));
    Plot.label(ctx, 'narrowed side', g.X(430), g.y + g.h - 12, { align: 'center', color: C.yellow });
}

// ===================== Steps =====================

const steps = [
    {
        id: 'firstpass', nav: 'First pass',
        question: 'How much blood does this lesion hold?',
        lead: 'A fast injection sends the agent through the brain as a bolus. For a few seconds the vessels are packed with it, and the intact barrier keeps it there (2.3, step 2). A gradient echo (Part 1, step 6) takes image after image.',
        predict: {
            q: 'The agent stays in the vessels. What does the brain do on a T2*-weighted image?',
            options: ['Nothing: no agent is in the tissue', 'It gets brighter, as after contrast on T1', 'It gets darker for some seconds'],
            answer: 2,
            feedback: 'The dense agent disturbs the field around each vessel, as a bleed does (2.1, step 5). The water there loses step. The cortex loses about a quarter of its signal, although only 4% of it is blood.'
        },
        run: 'Follow the bolus', duration: 14000,
        controls: [{ type: 'range', key: 'vb', label: 'Blood volume of the lesion', min: 1, max: 10, step: 1, fmt: v => `${v}%` }],
        explain: `
            <p><b>From signal to agent.</b> The more agent is in the tissue, the faster T2* takes the signal away: 1/T2* rises by −ln(S/S₀)/TE. This rise, written ΔR2*, is proportional to the amount of agent. Its area over time gives the cerebral blood volume (CBV). The method is called dynamic susceptibility contrast (DSC) perfusion. It uses a gradient echo. With a spin echo, whose 180° pulse undoes most of this signal loss, it needs more agent and shows mainly the smallest vessels.</p>
            <p><b>Timing.</b> The curve also shows when the blood comes and how long it stays. The mean transit time (MTT) is the average time that the blood spends in the tissue. It is the blood volume divided by the cerebral blood flow (CBF): MTT = CBV ÷ CBF. T<sub>max</sub> shows how late the bolus reaches the tissue compared with a large artery. In acute stroke, tissue with a T<sub>max</sub> above 6 s is usually taken as critically underperfused.</p>
            <p><b>What rCBV is used for.</b> A ratio to normal white matter is easier to compare than an absolute value. High-grade gliomas often have a raised rCBV. After radiotherapy a raised rCBV speaks for recurrent tumour, a low one for radiation necrosis. It also helps to choose the place for a biopsy.</p>
            <p><b>If the barrier leaks</b> during the first pass, agent enters the tissue. It shortens T1 there, the signal rises, and the rCBV comes out too low. If its T2* effect is stronger, the rCBV comes out too high. A small dose given beforehand (preload) or a low flip angle, together with a leakage correction in the software, reduces the error.</p>
            <p><b>About the model.</b> Gradient echo, TR 1500 ms, TE 40 ms, 60°, 1.5 T. Blood fills 4% of the cortex and 2% of white matter and spends 4.5 s in the capillaries. The curve in the blood is a published average for 0.1 mmol/kg. The signals hold for vessels in all directions without diffusion of the water. The squares show vessels at right angles to B₀, where the effect is strongest; each fills 1% of the square. T1, T2 and blood volume of the lesion are typical values, not measurements. Real images are read out with EPI (2.4, step 2): they are coarser and distorted near air and bone, and the fat of the scalp is suppressed.</p>`,
        views: [{ id: 'tissue', title: 'Vessels cut across', sub: 'enlarged, from the side, B₀ up' }, { id: 'img', title: 'T2*-weighted image', sub: 'same moment' }],
        plots: [{ id: 'sig', title: 'Signal' }, { id: 'rise', title: 'Agent in the tissue', sub: 'calculated from the signal' }],
        draw(u, l) {
            const sec = 60 * u, drawn = Math.max(sec, 0.01), { gm, wm, tumour, blood, csf, fat } = Tissue, cortex = dscSignal(gm, rise(BLOOD_SHARE.gm, sec));
            drawTissue(l.canvas.tissue, sec);
            dscSlice.draw(l.canvas.img, {
                csf: dscSignal(csf), fat: dscSignal(fat), gm: cortex, deep: cortex, wm: dscSignal(wm, rise(BLOOD_SHARE.wm, sec)), lesion: dscSignal(tumour, rise(S.vb / 100, sec)),
                artery: dscSignal(blood, riseInBlood(arterial(sec))), sinus: dscSignal(blood, riseInBlood(inCapillaries(sec)))
            }, {
                max: 0.45, rings: [{ ...LESION, rx: 25, color: C.yellow }, { ...NORMAL, color: Tissue.wm.color }],
                names: [{ text: 'Lesion', at: [52, 92], to: [168, 154], color: C.yellow }, { text: 'White matter', at: [462, 92], to: [335, 162], align: 'right', color: Tissue.wm.color }]
            });
            const x = { min: 0, max: 62, label: 'Time after the injection (s)', short: 'Time (s)', ticks: [0, 20, 40, 60] };
            const rows = [['Lesion', C.yellow, S.vb / 100, 3], ['Grey matter', gm.color, BLOOD_SHARE.gm, 2], ['White matter', wm.color, BLOOD_SHARE.wm, 2]];
            Plot.draw(l.canvas.sig, {
                x, y: { min: 0, max: 110, label: '% of the first image', ticks: [0, 50, 100] },
                series: rows.map(([name, color, share, width]) => ({ name, color, width, end: true, ...curve(t => 100 * signalLeft(share, t), 0, drawn, 300) }))
            });
            const over = sec >= 45;
            Plot.draw(l.canvas.rise, {
                x, y: { min: 0, max: 21, label: 'Rise of 1/T2* (1/s)', ticks: [0, 10, 20] },
                series: rows.filter((_, i) => i !== 1).map(([name, color, share, width]) => ({ name, color, width, fill: true, ...curve(t => rise(share, t), 0, drawn, 300) })),
                after: (ctx, { X, Y }) => { if (over) Plot.label(ctx, say`area ratio: ${(S.vb / 2).toFixed(1)}`, X(59), Y(13), { align: 'right' }); }
            });
            const time = `${sec.toFixed(0)} s`;
            if (!u) return ['<strong>Before the agent arrives.</strong> The field in the tissue is even. All water precesses at the same speed, and all arrows point the same way.', time];
            if (sec < 10) return ['<strong>On the way.</strong> The agent has not reached the brain yet.', time];
            if (sec < 20) return ['<strong>The bolus arrives.</strong> Next to each vessel the water precesses faster or slower. The arrows fan out within TE, and the signal drops.', time];
            if (sec < 25) return ['<strong>Darkest moment.</strong> The more blood in the tissue, the deeper the drop. An intact barrier does not prevent it: normal brain darkens too.', time];
            if (!over) return ['<strong>The bolus leaves.</strong> The signal recovers, but not completely: diluted agent comes round with the blood again.', time];
            return ['<strong>The area</strong> under each agent curve is proportional to blood volume. Its ratio to white matter is the relative blood volume (rCBV).', time];
        }
    },
    {
        id: 'asl', nav: 'Spin labelling',
        question: 'Can blood be its own contrast agent?',
        lead: 'RF in the neck inverts M of the blood that passes (2.2). This blood is the tracer, without an injection. Two seconds later it has reached the brain, and an image is taken. A second image is taken without labelling.',
        predict: {
            q: 'How large is the difference between the two images in grey matter?',
            options: ['About half of the signal', 'About 10%', 'Less than 1%'],
            answer: 2,
            feedback: 'During the labelling only about 2 ml of blood reach 100 g of tissue, and T1 removes part of the label on the way. The two images look the same. They must be subtracted, and averaged many times.'
        },
        run: 'Label the blood', duration: 13000, live: ['flowA'],
        controls: [{ type: 'range', key: 'flowA', label: 'Blood flow in region A', min: 0, max: 100, step: 5, fmt: v => say`${v} ml/100 g/min` }],
        advanced: [
            { type: 'select', key: 'field', label: 'Field strength', options: [1.5, 3, 7].map(b => [b, say`${b} T (T1 of blood ${Tissue.T1_BLOOD[b]} ms)`]) },
            { type: 'range', key: 'tau', label: 'Labelling duration', min: 1200, max: 2200, step: 200, fmt: v => `${v} ms` }
        ],
        explain: `
            <p><b>What is measured.</b> The method is called arterial spin labelling (ASL). The difference is proportional to the blood that has flowed into the tissue. With the T1 of blood and the labelling time known, it can be converted into blood flow in ml/100 g/min.</p>
            <p><b>The clock.</b> The label lasts only as long as the T1 of blood allows: half of it is gone after 1.1 s at 3 T. At a higher field T1 is longer and all signals are larger (Part 1, step 1). This is why ASL is better at 3 T than at 1.5 T.</p>
            <p><b>Typical protocol.</b> Pseudo-continuous labelling (PCASL), a long train of short RF pulses, for 1800 ms, then a delay of 1800 to 2000 ms, about 30 pairs of images in 4 to 5 minutes. For the control image the same train is played with alternating phase. It does not invert the blood, but affects the brain tissue in the same way, so that this effect cancels in the difference. The static tissue is usually suppressed by extra inversion pulses, because its fluctuations would hide the small difference.</p>
            <p><b>About the model.</b> The label is lost only through the T1 of blood. 85% of the inversion succeeds. Once all label has arrived, the difference is 2 × 0.85 × (flow ÷ 0.9) × T1 × e<sup>−delay/T1</sup> × (1 − e<sup>−labelling/T1</sup>) of the signal, with T1 of blood. Grey matter: 60 ml/100 g/min, reached after 1.2 s; white matter: 22 ml/100 g/min, reached after 1.7 s. The two images are shown at the same time; the scanner takes them one after the other. Voxels of about 3 mm, with noise in the difference.</p>`,
        views: [{ id: 'way', title: 'From the neck to the brain', sub: 'arrow = M, up = along B₀' }, { id: 'img', title: 'If the image were taken now' }],
        plots: [{ id: 'label', title: 'Control − label in grey matter' }],
        draw(u, l) {
            const end = S.tau + PLD, t = end * clamp(u / IMAGE_U), taken = u >= IMAGE_U;
            drawLanes(l.canvas.way, { t, started: u > 0, taken });
            drawSubtraction(l.canvas.img, t);

            const wide = roomy(l.canvas.label), gm = (flow, at) => 100 * labelInTissue(flow, ARRIVAL.gm, at), top = 1.15 * gm(Math.max(FLOW.gm, S.flowA), S.tau + ARRIVAL.gm);
            const rows = [['Region A', S.flowA, C.yellow], ['Normal', FLOW.gm, '#ffffff']].map(([name, flow, color]) => {
                const known = say`${say(name)}: ${flow} ml/100 g/min`, result = `${gm(flow, end).toFixed(2)}%`;
                return { flow, color, name: known, text: !taken ? wide ? known : '' : wide ? `${say(name)}: ${result}` : result };
            });
            Plot.draw(l.canvas.label, {
                x: { min: 0, max: end + 200, label: 'Time since labelling began (s)', ticks: [0, 1000, 2000, 3000, 4000, 5000].filter(v => v <= end + 200), fmt: v => String(+(v / 1000).toFixed(2)) },
                // Without a scale before the run: the size of the difference is the answer to the prediction
                y: { min: 0, max: top, label: u ? '% of the signal' : 'Difference', ticks: u ? [0, 0.5, 1, 2, 3, 4].filter(v => v <= top && (top < 1.5 || v !== 0.5)) : [] },
                bands: [{ x0: 0, x1: S.tau, label: 'labelling', color: C.orange }, { x0: S.tau, x1: end, label: 'post-labelling delay', color: C.muted }],
                series: rows.map(({ name, flow, color }, i) => ({ name, color, width: 3, dash: i ? [8, 5] : [], end: u > 0, ...curve(at => gm(flow, at), 0, Math.max(t, 1)) })),
                legend: !wide, rightPad: wide ? 190 : 50, endLabels: rows.map(({ flow, color, text }) => ({ y: gm(flow, t) + 1e-6 * flow, color, text }))
            });
            const time = `${(t / 1000).toFixed(1)} s`;
            if (!u) return ['<strong>Before labelling.</strong> M of all blood points along B₀. The two images are equal, so the difference is empty.', time];
            if (t < ARRIVAL.gm) return ['<strong>Labelling.</strong> Blood that passes the neck is inverted. On the way to the brain T1 turns M back, so the label (magenta) fades.', time];
            if (t < S.tau) return ['<strong>The label arrives.</strong> The large arteries are brightest, because they are full of labelled blood.', time];
            if (!taken) return ['<strong>Post-labelling delay.</strong> Labelling is over. The label leaves the arteries and collects in the tissue.', time];
            return [say`<strong>The image is taken.</strong> The labelled blood lowers the signal of normal grey matter by only ${percent(labelInTissue(FLOW.gm, ARRIVAL.gm, end), 1)}. The difference is a map of the blood flow.`, time];
        }
    },
    {
        id: 'late', nav: 'Late arrival',
        question: 'Does ASL always show the true blood flow?',
        lead: 'The left carotid artery is narrowed. Other vessels (collaterals) keep the blood flow of the tissue normal, but the blood arrives later. You choose how long to wait after labelling: the post-labelling delay (PLD).',
        predict: {
            q: 'Three seconds after labelling both sides look the same. What does ASL show after the usual 2 seconds?',
            options: ['The same signal on both sides', 'Less signal on the narrowed side', 'More signal on the narrowed side'],
            answer: 1,
            feedback: 'Only label that has reached the tissue counts as blood flow. The rest is still in the arteries, seen as bright vessels. Wait longer, and the two sides become equal.'
        },
        controls: [
            { type: 'range', key: 'pld', label: 'Post-labelling delay (PLD)', min: 500, max: 3500, step: 100, fmt: v => `${v} ms` },
            { type: 'range', key: 'late', label: 'Arrival time on the narrowed side', min: 1200, max: 3200, step: 100, fmt: v => `${v} ms` }
        ],
        explain: `
            <p><b>Bright vessels over dark tissue</b> are called an arterial transit artefact. They are a sign of blood that arrives late, often through collaterals. They are not high flow, and the dark tissue next to them does not prove low flow.</p>
            <p><b>Dark on ASL: too little blood, or blood that comes late?</b> True low flow is dark at every delay. To tell the two apart, use a longer delay, or measure several delays (multi-delay ASL). The second way also gives the arrival time and corrects the blood flow for it. In a real patient both can be present.</p>
            <p><b>Which delay?</b> For a labelling time of 1800 ms the consensus is a delay of 1800 ms in healthy adults below 70 years, and 2000 ms above 70 and in patients. In moyamoya disease or severe carotid stenosis even this can be too short. A very long delay has its price: at 3 T every further 1.1 s halves the signal.</p>
            <p><b>DSC or ASL?</b></p>
            <ul>
                <li><b>DSC (step 1)</b> needs an injected agent. It gives blood volume, blood flow and transit time within about 2 minutes. Main weakness: a leaking barrier falsifies the result.</li>
                <li><b>ASL</b> needs no injection and can be repeated. It gives mainly blood flow, in ml/100 g/min. Main weaknesses: a small signal, and errors when the blood arrives late.</li>
            </ul>
            <p><b>About the model.</b> As in step 2, at 3 T, labelling for 1800 ms. Blood flow is the same on both sides (60 ml/100 g/min in grey matter). Normal side: grey matter is reached after 1.2 s, white matter after 1.7 s. On the narrowed side both are later by the same amount. Large arteries are reached 0.5 s before the grey matter. The arrival times are typical or example values.</p>`,
        views: [{ id: 'flow', title: 'True blood flow', sub: 'the same on both sides' }, { id: 'asl', title: 'ASL image', sub: 'after the chosen delay' }],
        plots: [{ id: 'delays', title: 'ASL signal of grey matter for each delay' }],
        link: { label: 'Continue: Part 3, Encoding →', href: '../part3/fourier.html' },
        change() { S.seen = Math.min(S.seen, S.pld); },
        draw(u, l) {
            const extra = S.late - ARRIVAL.gm, t = LATE.tau + S.pld, plain = control(3), white = (flow, arrival) => plain.wm * labelInTissue(flow, arrival, t, LATE);
            const normal = afterDelay(S.pld, ARRIVAL.gm), late = afterDelay(S.pld, S.late), ratio = late / normal, bright = arrival => plain.blood * labelInArtery(arrival, t, LATE);
            drawTerritory(l.canvas.flow, { gm: FLOW.gm, wm: FLOW.wm, deep: FLOW.gm, lateDeep: FLOW.gm, lateGm: FLOW.gm, lateWm: FLOW.wm }, { max: 72 });
            drawTerritory(l.canvas.asl, {
                gm: plain.gm * normal, deep: plain.gm * normal, wm: white(FLOW.wm, ARRIVAL.wm), artery: bright(ARRIVAL.artery),
                lateGm: plain.gm * late, lateDeep: plain.gm * late, lateWm: white(FLOW.wm, ARRIVAL.wm + extra), lateArtery: bright(ARRIVAL.artery + extra)
            }, { max: WINDOW.difference, noise: 0.0005 });
            const joined = S.pld >= S.late || !extra, wide = roomy(l.canvas.delays);
            const side = (name, arrival, style) => ({ name, width: 3, ...style, ...curve(p => 100 * afterDelay(p, arrival), S.seen, 3600, 360) });
            Plot.draw(l.canvas.delays, {
                x: { min: 0, max: 3600, label: 'Post-labelling delay (ms)', ticks: [0, 500, 1000, 1500, 2000, 2500, 3000, 3500] }, y: { min: 0, max: 1.1, label: '% of the signal', ticks: [0, 0.5, 1] },
                series: [side('Normal side', ARRIVAL.gm, { color: '#ffffff' }), side('Narrowed side', S.late, { color: C.yellow, dash: [9, 7] })],
                legend: !wide, vlines: [{ x: S.pld, label: say`this image: ${S.pld} ms` }],
                points: [{ x: S.pld, y: 100 * normal, color: '#ffffff' }, ...(joined ? [] : [{ x: S.pld, y: 100 * late, color: C.yellow }])],
                after: (ctx, { X, Y }) => { if (wide) nameCurves(ctx, X(S.seen) - 12, Y); }
            });
            if (!extra) return '<strong>Same arrival time on both sides.</strong> The signal is equal for every delay.';
            if (t <= S.late) return t < S.late - 500 ? '<strong>Nothing has arrived yet</strong> on the narrowed side. The tissue looks as if it had no blood flow at all.'
                : '<strong>Still in the arteries.</strong> On the narrowed side no label has reached the tissue yet. It looks as if it had no blood flow, but its arteries are bright.';
            if (joined) return say`<strong>All label has arrived.</strong> Grey matter is equal on both sides, as it should be. The price: only ${percent(normal, 2)} of the signal is left, so the image is noisier.`;
            if (ratio >= 0.8) return say`<strong>A little late.</strong> The narrowed side shows ${percent(ratio)} of the normal signal, because the last label is still on its way.`;
            if (S.pld <= S.late - 500) return say`<strong>False low flow.</strong> The narrowed side shows ${percent(ratio)} of the normal signal. The rest of the label is still in the arteries: bright vessels over dark tissue.`;
            return say`<strong>Not complete yet.</strong> The large arteries are empty, but the last label is still on its way. The narrowed side shows ${percent(ratio)} of the normal signal.`;
        }
    }
];

const lesson = new Lesson({ steps, state: S, fresh: true });
Brain.load().then(() => lesson.redraw());
