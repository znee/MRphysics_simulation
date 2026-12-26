/**
 * Part 4.2: Image Quality & Artifacts
 *
 * true object → (off-resonance shifts) → full k-space → line-by-line sampling with
 * noise, motion and spikes → parallel imaging / partial Fourier → image.
 * All arrays are 512×512, row-major; y is the phase-encoding and x the frequency-
 * encoding direction. k-space has its centre at index N/2.
 */

const N = 512, HALF = N / 2, SIZE = N * N;
const FOV_MM = 240;
const FAT_HZ = -440;                 // fat relative to water at 3 T (3.5 ppm)
const BW_REF = 100;                  // kHz; 390 Hz/pixel at 256
const ESP = 0.0006;                  // echo spacing of the EPI readout (s)
const BASE_NOISE = 25;               // thermal noise level: SNR ≈ 31 at 256 × 256 for a unit object
const CLIP = { x: 264, y: 144, r: 12 };   // metal clip between the frontal lobes, or an air pocket (pixels)

const BRIGHTNESS = { wm: 0.78, gm: 0.5, csf: 0.14 };      // T1-weighted, as in a 3D gradient echo with an inversion pulse

const DEFAULTS = {
    object: 'head', artifact: 'none',
    matrix: 256, nex: 1, tr: 500, etl: 1, bw: 100,
    skip: 1, pi: false, pf: 1, pfRecon: 'conjugate',
    noise: 0, thermal: true, motion: 0, spike: false, source: 'off', fatsat: false,
    speed: 4
};
const S = { ...DEFAULTS };

const ARTIFACTS = {
    none: { label: 'Clean image', set: {}, look: 'No artifact. Compare every other setting with this one.', why: 'Enough lines, enough signal, an even field and a patient who keeps still.', fix: 'Nothing to fix.' },
    wrap: { label: 'Wrap-around', set: { skip: 2 }, look: 'Parts of the head fold over onto the opposite side, along the phase direction.', why: 'Lines are too far apart in k-space, so the field of view is smaller than the head (aliasing).', fix: 'Larger field of view, phase oversampling, saturation bands, or parallel imaging to unfold it.' },
    motion: { label: 'Motion ghosts', set: { motion: 45 }, look: 'Repeated faint copies along the phase direction, whatever the direction of the motion.', why: 'Each line is measured at another moment. Periodic motion makes the lines inconsistent in a regular pattern.', fix: 'Breath-hold, gating or triggering, faster or radial scans, or swap the phase direction away from the lesion.' },
    gibbs: { label: 'Gibbs ringing', set: { matrix: 64, thermal: false, bw: 200 }, look: 'Thin bright and dark lines parallel to sharp edges, fading with distance.', why: 'k-space is cut off early, so the finest waves needed for a sharp edge are missing (truncation).', fix: 'Larger matrix or a smoothing filter. In the spinal cord it can imitate a syrinx.' },
    chem: { label: 'Chemical shift', set: { bw: 14 }, look: 'The fat of the scalp is displaced along the frequency direction: the dark gap widens on one side, and on the other the fat lies on the brain. There the two signals add up and look bright.', why: 'Fat precesses 440 Hz slower than water at 3 T, and the scanner reads frequency as position.', fix: 'Higher bandwidth, fat saturation, or swap the frequency direction.' },
    suscept: { label: 'Susceptibility', set: { source: 'gre' }, look: 'A signal void much larger than the clip itself. In real images its edges are often bright and distorted.', why: 'Metal or air changes the field nearby. Protons inside one voxel dephase, and their position is misread.', fix: 'Spin echo instead of gradient echo, shorter TE, higher bandwidth, thinner slices. For blood products the effect is useful (SWI).' },
    epi: { label: 'EPI distortion', set: { source: 'epi', fatsat: true, etl: 1, tr: 5000 }, look: 'Tissue near the clip is stretched or piled up along the phase direction, over centimetres.', why: 'In EPI the phase direction is sampled very slowly, so a small field error becomes a large shift. Typical for diffusion images near the skull base.', fix: 'Parallel imaging (try R = 2 with unfolding), multi-shot EPI, or correction with reversed phase direction.' },
    spike: { label: 'Spike', set: { spike: true }, look: 'Regular stripes across the whole image ("herringbone" or "corduroy").', why: 'One faulty k-space point adds one full stripe pattern to the image.', fix: 'Repeat the scan and call service: loose metal or a gradient or coil fault may cause it.' }
};

// ===================== Object =====================

const water = new Float64Array(SIZE), fat = new Float64Array(SIZE);
let truth = null;                    // what the slice really looks like
let full = null;                     // { re, im } full k-space of the object as the scanner encodes it
let kMax = 0;

const loadImage = src => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
});

async function loadObject(type) {
    water.fill(0); fat.fill(0);
    if (type === 'circle' || type === 'square') {
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
            const dx = x - HALF, dy = y - HALF;
            const inside = type === 'circle' ? dx * dx + dy * dy <= (N / 4) ** 2 : Math.abs(dx) <= N / 4 && Math.abs(dy) <= N / 4;
            water[y * N + x] = inside ? 1 : 0;
        }
        return;
    }
    if (type === 'mri') {
        const img = await loadImage('MRI.png'), c = document.createElement('canvas');
        if (type !== S.object) return;              // another object was chosen while this one was loading
        c.width = c.height = N;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, N, N);
        const px = ctx.getImageData(0, 0, N, N).data;
        for (let i = 0; i < SIZE; i++) water[i] = px[4 * i] / 255;
        return;
    }
    // T1-weighted slice of a real head (common/head.js); scalp and marrow are fat, bone gives no signal
    await Head.load();
    if (type !== S.object) return;
    water.set(Head.image(N, BRIGHTNESS, FOV_MM));
    if (type === 'head') fat.set(Head.image(N, { fat: 0.95 }, FOV_MM));
}

/** Field offset of the clip (Hz) and its slope per pixel, in the slice through its centre */
function clipField(x, y) {
    const r = Math.max(CLIP.r, Math.hypot(x - CLIP.x, y - CLIP.y));
    return { hz: -700 * (CLIP.r / r) ** 3, slope: 2100 * CLIP.r ** 3 / r ** 4 };
}

/** Displacement in units of the field of view for an offset f (Hz) */
const offsetToFov = f => S.source === 'epi' ? f * ESP / (S.pi ? S.skip : 1) : f / (S.bw * 1000);

/** The object as encoded: every off-resonant proton is written to a wrong position */
function encodeObject() {
    truth = new Float64Array(SIZE);
    const re = new Float64Array(SIZE), im = new Float64Array(SIZE);
    const alongY = S.source === 'epi', hasClip = S.source !== 'off', SUB = 3;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const i = y * N + x;
        let w = water[i], f = fat[i];
        if (hasClip && Math.hypot(x - CLIP.x, y - CLIP.y) < CLIP.r) { w = 0; f = 0; }
        truth[i] = w + f;
        if (S.fatsat) f = 0;
        if (!w && !f) continue;
        let hz = 0;
        if (hasClip) {
            const c = clipField(x, y);
            hz = c.hz;
            if (S.source === 'gre') {          // dephasing across a 5 mm slice at TE = 20 ms
                const a = Math.PI * c.slope * (5 / FOV_MM * N) * 0.02, loss = a < 1e-6 ? 1 : Math.abs(Math.sin(a) / a) * (a > Math.PI ? 0.3 : 1);
                w *= loss; f *= loss;
            }
        }
        for (const [value, offset] of [[w, hz], [f, hz + FAT_HZ]]) {
            if (!value) continue;
            for (let s = 0; s < SUB; s++) {
                const sub = (s + 0.5) / SUB - 0.5;
                const off = hasClip ? offset - hz + clipField(alongY ? x : x + sub, alongY ? y + sub : y).hz : offset;
                const p = (alongY ? y : x) + sub + offsetToFov(off) * N, p0 = Math.floor(p), b = p - p0;
                const a0 = ((p0 % N) + N) % N, a1 = (a0 + 1) % N;
                re[alongY ? a0 * N + x : y * N + a0] += value * (1 - b) / SUB;
                re[alongY ? a1 * N + x : y * N + a1] += value * b / SUB;
            }
        }
    }
    FFT.fft2c(re, im, N);
    full = { re, im };
    kMax = 0;
    for (let i = 0; i < SIZE; i++) kMax = Math.max(kMax, Math.hypot(re[i], im[i]));
}

// ===================== Acquisition =====================

const acq = { re: new Float64Array(SIZE), im: new Float64Array(SIZE) };   // measured
let shown = acq;                     // k-space used for the image (after recovery steps)
let image = new Float64Array(SIZE);
let line = 0;                        // lines of the matrix already passed
let playing = false;

/** Unit Gaussian noise, redrawn only for a new scan so that sliders do not make it flicker */
let noise = null;
function drawNoise() {
    const g = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-12)) * Math.cos(2 * Math.PI * Math.random());
    const a = () => { const v = new Float32Array(SIZE); for (let i = 0; i < SIZE; i++) v[i] = g(); return v; };
    noise = { re: a(), im: a(), re2: a(), im2: a() };
}
const spikeAt = { u: 0.62, v: 0.38 };            // fraction of the matrix

const inMatrix = i => i >= HALF - S.matrix / 2 && i < HALF + S.matrix / 2;
/** Measured by the undersampling pattern (the centre line always is) */
const isSampled = y => (y - HALF) % S.skip === 0;
/** Partial Fourier: the full +ky half plus a small overlap into −ky */
const inPartial = y => S.pf >= 1 || y - HALF >= -S.matrix / 2 * (S.pf - 0.5) * 2;
const piActive = () => S.pi && S.skip > 1;
const gFactor = R => 1 + 0.1 * (R - 1);

/** Per-sample noise σ (re and im). Averages and bandwidth act here, matrix and R through the sampling. */
function sigma() {
    const level = Math.hypot(S.noise, S.thermal ? BASE_NOISE : 0);
    return level / 100 * SIZE * 0.0005 * Math.sqrt(S.bw / BW_REF / S.nex);
}

/** Breathing shifts the object along y; at line y that is a phase ramp exp(−i·this) */
const motionPhase = y => 2 * Math.PI * (y - HALF) / N * (S.motion / 100 * 15) * Math.sin(2 * Math.PI * y / (N / 4));

function trueLine(y, out) {
    const p = S.motion ? motionPhase(y) : 0, c = Math.cos(p), s = Math.sin(p);
    for (let x = HALF - S.matrix / 2; x < HALF + S.matrix / 2; x++) {
        const i = y * N + x, a = full.re[i], b = full.im[i];
        out.re[i] = a * c + b * s; out.im[i] = b * c - a * s;
    }
}

function measureLine(y) {
    acq.re.fill(0, y * N, y * N + N); acq.im.fill(0, y * N, y * N + N);
    if (!inMatrix(y) || !isSampled(y) || !inPartial(y)) return;
    trueLine(y, acq);
    const sd = sigma();
    if (sd) for (let x = HALF - S.matrix / 2; x < HALF + S.matrix / 2; x++) {
        const i = y * N + x;
        acq.re[i] += sd * noise.re[i]; acq.im[i] += sd * noise.im[i];
    }
    const sp = spikePoint();
    if (S.spike && y === sp.y) { acq.re[y * N + sp.x] += 0.25 * kMax; acq.im[y * N + sp.x] += 0.25 * kMax; }
}

/** The faulty point, always on a line that is really measured */
function spikePoint() {
    const x = HALF + Math.round((spikeAt.u - 0.5) * S.matrix * 0.5);
    let y = HALF + Math.round(-(spikeAt.v - 0.5) * S.matrix * 0.5);
    y -= (y - HALF) % S.skip;
    return { x, y };
}

const firstLine = () => HALF - S.matrix / 2;

function measureAll() {
    acq.re.fill(0); acq.im.fill(0);
    for (let i = 0; i < S.matrix; i++) measureLine(firstLine() + i);
    line = S.matrix;
}

function reconstruct() {
    const k = { re: Float64Array.from(acq.re), im: Float64Array.from(acq.im) };
    if (piActive()) recoverSkippedLines(k);
    if (S.pf < 1 && S.pfRecon === 'conjugate') conjugateSynthesis(k);
    shown = k;

    const re = Float64Array.from(k.re), im = Float64Array.from(k.im);
    // Zero-filled undersampling keeps only 1/R of the signal in place: weight the lines by R
    if (S.skip > 1 && !piActive()) for (let i = 0; i < SIZE; i++) { re[i] *= S.skip; im[i] *= S.skip; }
    FFT.fft2c(re, im, N, true);
    for (let i = 0; i < SIZE; i++) image[i] = Math.hypot(re[i], im[i]);
}

/**
 * Parallel imaging, idealized: skipped lines are recovered exactly and the price is
 * paid in noise. Target image noise is g·√R·σ; the measured lines (1/R of all) already
 * carry σ, so σ_add² = σ²·(g²R − 1/R) is added to every line.
 */
function recoverSkippedLines(k) {
    const R = S.skip, sd = sigma() * Math.sqrt(Math.max(0, R * gFactor(R) ** 2 - 1 / R));
    for (let i = 0; i < line; i++) {
        const y = firstLine() + i;
        if (!inPartial(y)) continue;
        if (!isSampled(y)) trueLine(y, k);
        if (sd) for (let x = firstLine(); x < HALF + S.matrix / 2; x++) {
            const j = y * N + x;
            k.re[j] += sd * noise.re2[j]; k.im[j] += sd * noise.im2[j];
        }
    }
}

/** Fill the missing −ky lines from their mirror points: S(−k) = S*(k) */
function conjugateSynthesis(k) {
    for (let y = firstLine(); y < HALF; y++) {
        if (inPartial(y)) continue;
        const my = (N - y) % N;
        for (let x = 0; x < N; x++) {
            const j = my * N + (N - x) % N;
            k.re[y * N + x] = k.re[j]; k.im[y * N + x] = -k.im[j];
        }
    }
}

// ===================== Time and SNR =====================

const linesMeasured = () => Math.ceil(S.matrix * S.pf / S.skip);
const excitations = () => S.source === 'epi' ? 1 : Math.ceil(linesMeasured() / S.etl);
const scanSeconds = () => S.tr / 1000 * excitations() * S.nex;

/** Relative to 256 × 256, one average, 100 kHz, all lines */
const relativeSNR = () => 256 / S.matrix * Math.sqrt(S.nex * S.pf / S.skip * BW_REF / S.bw) / (piActive() ? gFactor(S.skip) : 1);

const formatTime = s => s < 60 ? `${s < 10 ? s.toFixed(1) : Math.round(s)} s` : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')} min`;

function updateReadouts() {
    document.getElementById('tileTime').textContent = formatTime(scanSeconds());
    document.getElementById('tileSNR').textContent = `${relativeSNR().toFixed(2)}×`;
    document.getElementById('tilePixel').textContent = `${(FOV_MM / S.matrix).toFixed(2)} mm`;
    const nex = S.nex > 1 ? say`${S.nex} averages` : say('1 average');
    document.getElementById('timeFormula').textContent = S.source === 'epi'
        ? say`Single-shot EPI: ${S.tr} ms × ${nex}`
        : say`${S.tr} ms × ${linesMeasured()} lines × ${nex}${S.etl > 1 ? ` ÷ ${S.etl}` : ''}`;
    const a = ARTIFACTS[S.artifact];
    document.getElementById('artifactCard').innerHTML = a
        ? `<h2>${say(a.label)}</h2><dl><dt>${say('Looks like')}</dt><dd>${say(a.look)}</dd><dt>${say('Cause')}</dt><dd>${say(a.why)}</dd><dt>${say('Remedy')}</dt><dd>${say(a.fix)}</dd></dl>`
        : `<h2>${say('Your own settings')}</h2><dl><dt>${say('Tip')}</dt><dd>${say('Several effects can be combined. Choose an entry under "Artifacts" to return to a single, explained example.')}</dd></dl>`;
}

function updateStatus() {
    const n = S.matrix, el = document.getElementById('statusText');
    if (!line) el.textContent = say('k-space is empty.');
    else if (line >= n) el.textContent = say`Complete: ${linesMeasured()} lines measured.`;
    else el.textContent = say`Line ${line} of ${n} · ${formatTime(scanSeconds() * line / n)} of ${formatTime(scanSeconds())}`;
    document.getElementById('btnFill').textContent = say(playing ? '▶ Filling…' : line > 0 && line < n ? '▶ Continue' : '▶ Watch k-space fill');
    document.getElementById('btnStop').disabled = !playing;
}

// ===================== Drawing =====================

const ctxOf = id => document.getElementById(id).getContext('2d');
let comparing = false, inspecting = null;

function paint(ctx, pixel) {
    const img = ctx.createImageData(N, N), d = img.data;
    for (let i = 0; i < SIZE; i++) { pixel(i, d, 4 * i); d[4 * i + 3] = 255; }
    ctx.putImageData(img, 0, 0);
}
const grey = (d, j, v) => { d[j] = d[j + 1] = d[j + 2] = v; };

function drawImages() {
    const max = truth.reduce((m, v) => Math.max(m, v), 0) || 1;
    // Folded copies add up: scale to the brightest overlap instead of clipping it
    const top = S.skip > 1 && !piActive() ? image.reduce((m, v) => Math.max(m, v), max) : max;
    paint(ctxOf('reconCanvas'), (i, d, j) => grey(d, j, comparing ? truth[i] / max * 255 : image[i] / top * 255));
    const ctx = ctxOf('originalCanvas'), title = document.getElementById('objectTitle');
    if (inspecting) {
        const { kx, ky } = inspecting;
        paint(ctx, (i, d, j) => grey(d, j, 127.5 + 127.5 * Math.cos(2 * Math.PI * (kx * (i % N) + ky * Math.floor(i / N)) / N)));
        title.innerHTML = say`Its stripe pattern <small>(${kx}, ${ky})</small>`.replace(/-/g, '−');
        return;
    }
    paint(ctx, (i, d, j) => grey(d, j, truth[i] / max * 255));
    title.textContent = say('True object');
    if (S.source !== 'off') {
        for (const c of [ctx, ...(comparing ? [ctxOf('reconCanvas')] : [])]) {
            c.strokeStyle = '#e76624'; c.lineWidth = 3;
            c.beginPath(); c.arc(CLIP.x, CLIP.y, CLIP.r + 6, 0, 2 * Math.PI); c.stroke();
        }
    }
}

function drawKSpace() {
    let max = 0;
    for (let i = 0; i < SIZE; i++) max = Math.max(max, Math.hypot(shown.re[i], shown.im[i]));
    const log = Math.log(1 + max) || 1, eps = max * 1e-10;
    const tint = (d, j, v, recovered) => { d[j] = recovered ? v * 0.3 : v; d[j + 1] = recovered ? v * 0.8 : v; d[j + 2] = v; };
    const visible = i => {
        const y = Math.floor(i / N);
        return max && inMatrix(y) && inMatrix(i % N) && (shown.re[i] || shown.im[i]);
    };
    const recovered = i => piActive() && !isSampled(Math.floor(i / N));
    paint(ctxOf('kMagCanvas'), (i, d, j) => { if (visible(i)) tint(d, j, Math.log(1 + Math.hypot(shown.re[i], shown.im[i])) / log * 255, recovered(i)); });
    paint(ctxOf('kPhaseCanvas'), (i, d, j) => {
        if (visible(i)) tint(d, j, (Math.atan2(Math.abs(shown.im[i]) < eps ? 0 : shown.im[i], shown.re[i]) + Math.PI) / (2 * Math.PI) * 255, recovered(i));
    });
    const ctx = ctxOf('kMagCanvas');
    ctx.strokeStyle = '#b57bf5'; ctx.lineWidth = 4;
    if (S.matrix < N) ctx.strokeRect(firstLine(), firstLine(), S.matrix, S.matrix);
    if (S.spike) { const s = spikePoint(); ctx.strokeStyle = '#e76624'; ctx.beginPath(); ctx.arc(s.x, s.y, 14, 0, 2 * Math.PI); ctx.stroke(); }
}

function drawAll() { drawImages(); drawKSpace(); updateReadouts(); updateStatus(); }

// ===================== Playback =====================

function fill() {
    if (!playing) return;
    for (let i = 0; i < S.speed && line < S.matrix; i++) measureLine(firstLine() + line++);
    if (line >= S.matrix) playing = false;
    reconstruct();
    drawAll();
    if (playing) requestAnimationFrame(fill);
}

function clear() {
    playing = false;
    acq.re.fill(0); acq.im.fill(0);
    line = 0;
    drawNoise();
    reconstruct();
    drawAll();
}

// ===================== Controls =====================

const OBJECT_KEYS = ['bw', 'source', 'fatsat', 'skip', 'pi'];   // change how the object is encoded

class Panel extends Controls {
    changed(key) {
        if (key === 'speed') { this.refresh(); return; }
        if (key === 'preset') {
            // An artifact example starts from the default protocol
            const keep = { artifact: S.artifact, object: S.artifact === 'chem' ? 'head' : S.object, speed: S.speed };
            const newObject = keep.object !== S.object;
            Object.assign(S, DEFAULTS, ARTIFACTS[S.artifact].set, keep);
            if (newObject) { this.refresh(); return start(); }
        } else if (key !== 'object') S.artifact = key === 'nex' || key === 'tr' || key === 'etl' ? S.artifact : 'custom';
        else if (S.artifact === 'chem' && S.object !== 'head') S.artifact = 'custom';          // no fat in this object
        if (S.skip === 1) S.pi = false;
        this.refresh();
        if (key === 'object') return start();
        // Several slider events can arrive per frame: compute once
        this.dirty = this.dirty || key === 'preset' || OBJECT_KEYS.includes(key);
        if (this.pending) return;
        this.pending = requestAnimationFrame(() => {
            this.pending = null;
            if (this.dirty) encodeObject();
            this.dirty = false;
            if (!playing) {
                if (line > 0) measureAll();
                reconstruct();
            } else if (line > S.matrix) line = S.matrix;
            drawAll();
        });
    }
}

const panel = new Panel(S);
const add = (id, list) => list.forEach(c => panel.buildControl(c, document.getElementById(id)));

add('ctl-gallery', [
    { type: 'presets', label: '<strong>Artifacts</strong>', items: Object.entries(ARTIFACTS).map(([key, a]) => ({ label: a.label, set: { artifact: key } })) },
    { type: 'select', key: 'object', label: 'Object', options: [['head', 'Head (brain, skull, scalp fat)'], ['brain', 'Brain only'], ['circle', 'Circle'], ['square', 'Square'], ['mri', 'MRI']] }
]);
add('ctl-protocol', [
    { type: 'range', key: 'matrix', label: 'Matrix', min: 32, max: 512, step: 32, fmt: v => `${v} × ${v}` },
    { type: 'range', key: 'nex', label: 'Averages (NEX, NSA)', min: 1, max: 8, step: 1, fmt: v => `${v}` },
    { type: 'range', key: 'tr', label: 'TR', min: 100, max: 6000, step: 100, fmt: v => `${v} ms` },
    { type: 'select', key: 'etl', label: 'Echo train (TSE/FSE factor)', options: [[1, '1 (one line per excitation)'], [4, '4'], [8, '8'], [16, '16'], [32, '32']] },
    { type: 'range', key: 'bw', label: 'Receiver bandwidth', min: 10, max: 200, step: 2, fmt: (v, s) => say`${Math.round(v * 1000 / s.matrix)} Hz/pixel` }
]);
add('ctl-speed', [
    { type: 'range', key: 'skip', label: 'Acceleration R (measure every Rth line)', min: 1, max: 4, step: 1, fmt: v => v === 1 ? 'off' : `R = ${v}` },
    { type: 'check', key: 'pi', label: 'Parallel imaging: unfold with the coil array' },
    { type: 'select', key: 'pf', label: 'Partial Fourier', options: [[1, 'Off (all lines)'], [0.75, '6/8 of the lines'], [0.625, '5/8 of the lines']] },
    { type: 'select', key: 'pfRecon', label: 'Unmeasured k-space lines', options: [['conjugate', 'Filled by symmetry'], ['zero', 'Left empty (zero-filled)']] }
]);
add('ctl-artifacts', [
    { type: 'range', key: 'motion', label: 'Breathing motion', min: 0, max: 100, step: 1, fmt: v => `±${(v / 100 * 15 / N * FOV_MM).toFixed(1)} mm` },
    { type: 'range', key: 'noise', label: 'Extra noise', min: 0, max: 100, step: 1, fmt: v => `${v}` },
    { type: 'check', key: 'thermal', label: 'Normal thermal noise' },
    { type: 'check', key: 'spike', label: 'Spike in k-space' },
    { type: 'select', key: 'source', label: 'Metal clip or air pocket', options: [['off', 'None'], ['se', 'Present, spin echo'], ['gre', 'Present, gradient echo'], ['epi', 'Present, EPI readout']] },
    { type: 'check', key: 'fatsat', label: 'Fat saturation' },
    { type: 'range', key: 'speed', label: 'Filling speed', min: 1, max: 12, step: 1, fmt: v => say`${v} lines per frame` }
]);

document.getElementById('btnFill').addEventListener('click', () => {
    if (playing) return;
    if (line >= S.matrix) clear();
    playing = true;
    fill();
    const main = document.querySelector('.lab-main');
    if (main.getBoundingClientRect().bottom < 200) main.scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('btnStop').addEventListener('click', () => { playing = false; updateStatus(); });
document.getElementById('btnAll').addEventListener('click', () => { playing = false; measureAll(); reconstruct(); drawAll(); });
document.getElementById('btnClear').addEventListener('click', clear);
document.getElementById('compare').addEventListener('click', e => {
    comparing = !comparing;
    e.target.setAttribute('aria-pressed', comparing);
    e.target.classList.toggle('active', comparing);
    e.target.textContent = say(comparing ? 'Show reconstructed image' : 'Show true object');
    document.getElementById('reconTitle').textContent = say(comparing ? 'True object' : 'Reconstructed image');
    drawImages();
});

const kCanvas = document.getElementById('kMagCanvas');
kCanvas.addEventListener('pointermove', e => {
    const b = kCanvas.getBoundingClientRect(), size = Math.min(b.width, b.height);
    const x = Math.floor((e.clientX - b.left - (b.width - size) / 2) / size * N), y = Math.floor((e.clientY - b.top - (b.height - size) / 2) / size * N);
    inspecting = x >= 0 && y >= 0 && x < N && y < N ? { kx: x - HALF, ky: y - HALF } : null;
    drawImages();
});
kCanvas.addEventListener('pointerleave', () => { inspecting = null; drawImages(); });

/** Load the chosen object and show a finished scan of it */
async function start() {
    playing = false;
    const wanted = S.object;
    try {
        await loadObject(wanted);
    } catch {
        if (wanted === S.object) document.getElementById('statusText').textContent = say('The image could not be loaded. Choose another object.');
        return;
    }
    if (wanted !== S.object) return;      // another object was chosen while loading
    encodeObject();
    drawNoise();
    measureAll();
    reconstruct();
    drawAll();
}

panel.refresh();
start();
