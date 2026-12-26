/**
 * Part 2.5: Flow
 *
 * Three things that only moving blood does: it brings M that no pulse has used (step 1), it leaves the slice
 * between two pulses (step 2), and it keeps a phase after a gradient and its reversal (step 3).
 * Every picture is a function of the progress u and the settings S. Closed formulas, blood that moves at one
 * speed; tissue values from contrast.js (1.5 T). In all side views the blood flows from left (heart) to right (head).
 *
 * Colours: magenta = blood and vessels; white = full M, the signal; orange = RF; yellow = the slice or the line
 * that another panel shows; violet = gradient; blue, grey, orange arrows = slower, average, faster precession (Part 1).
 */

const { C, curve } = Plot;
const { blood: BLOOD } = Tissue;

const S = {
    v: 50, slab: 50, fa: 25, tr: 25,        // step 1: cm/s, mm, degrees, ms
    vSe: 30, te: 100, thick: 5,             // step 2: cm/s, ms, mm
    vPc: 60, venc: 100                      // step 3: cm/s
};

/** Arteries in the sulci and fissures of the slice, and the superior sagittal sinus: x, y, radius in pixels of the map */
const discs = list => list.map(([x, y, rx]) => ({ x, y, rx }));
const ARTERIES = discs([[248, 148, 4], [257, 154, 4], [152, 235, 5], [141, 262, 5], [118, 263, 4], [368, 258, 5], [380, 277, 5], [418, 277, 4], [259, 333, 4],
    [148, 150, 4], [118, 224, 4], [80, 303, 4], [352, 148, 4], [396, 214, 4], [425, 300, 4]]);
const SINUS = discs([[250, 410, 8], [254, 112, 5]]);
const tofSlice = new Slice({ vessel: ARTERIES }), echoSlice = new Slice({ vessel: [...ARTERIES, ...SINUS] });

// ===================== Step 1: pulses met on the way through the slab =====================
// A pulse every TR. The blood starts to flow right after one of them; the pulses are counted from there.

const shownAt = () => 0.96 * S.slab;                    // mm: the slice of the image, near the far end of the slab
const perTR = () => S.v * S.tr / 100;                   // mm that the blood moves from pulse to pulse
/** Pulses met by blood that has come z mm into the slab, the present one included */
const pulsesMet = (z, move = perTR()) => move > 0 ? 1 + Math.floor(z / move + 1e-9) : Infinity;
/** Pulses played: until fresh blood fills the slab */
const pulsesPlayed = () => S.v ? Math.max(6, Math.ceil(S.slab / perTR()) + 1) : 6;

/** M along B₀ right before the n-th pulse, starting from full M; n = Infinity: the steady state */
function mBefore({ T1 }, n) {
    const E1 = Math.exp(-S.tr / T1), c = Math.cos(S.fa * DEG), rest = (1 - E1) / (1 - E1 * c);
    return rest + (1 - rest) * Math.pow(E1 * c, n - 1);
}
/** Spoiled gradient echo of the n-th pulse */
const tofSignal = (t, n = Infinity) => t.pd * Math.sin(S.fa * DEG) * mBefore(t, n);

/** M of the blood that is now at z (mm). pos = time since the flow began, in TR */
function bloodM(z, pos) {
    const move = perTR(), k = Math.floor(pos), start = z - move * pos;                  // start = its place before the flow
    if (start > S.slab) return 1;
    const waited = start >= 0, first = waited ? 0 : Math.ceil(-start / move - 1e-9);    // blood that stood in the slab is saturated
    const last = Math.min(k, move > 0 ? Math.ceil((S.slab - start) / move - 1e-9) - 1 : k), n = last - first + 1;
    if (!(n > 0)) return 1;
    const left = Math.cos(S.fa * DEG) * mBefore(BLOOD, waited ? Infinity : n);
    return 1 - (1 - left) * Math.exp(-(pos - last) * S.tr / BLOOD.T1);                  // recovers since its last pulse
}

// ===================== Step 2: 90° and 180° pulse on the same slice =====================

const TR_SE = Tissue.SEQ.t2.TR;
/** Share of the blood at v cm/s that is still in the slice at TE/2 and gets both pulses */
const bothPulses = v => Math.max(0, 1 - v / 100 * S.te / 2 / S.thick);
const echoSignal = t => Tissue.spinEcho(t, { TR: TR_SE, TE: S.te }).S;
/** Side view only: a fast loss of phase (ms), so that the echo can be seen to come back */
const DEPHASE = 30;

// ===================== Step 3: a gradient and its reversal =====================

const HALF = 3;                                         // ms, length of each half of the gradient
const turnsPerMm = () => 1 / (2 * S.venc / 100 * HALF * HALF);        // γ̄·G in turns per ms and mm: v = VENC ends at half a turn
/** Phase (°) at time t (ms) of a proton that starts at z (mm) and moves at v (mm/ms). First half: slower on the right */
function gradientPhase(z, v, t) {
    const area = q => z * q + v * q * q / 2;
    return 360 * turnsPerMm() * (t > HALF ? area(t) - 2 * area(HALF) : -area(t));
}
/** The value within ±limit that looks the same: angles with limit 180°, velocities with limit VENC */
const wrap = (x, limit) => x - 2 * limit * Math.sign(x) * Math.ceil(Math.abs(x) / (2 * limit) - 0.5);

/** The voxels of the phase image (0.5 mm): an artery and a vein cut across, with a parabolic profile (mm, cm/s) */
const VOXELS = { nx: 43, ny: 35, size: 0.5 };
const VEIN = { x: 15.75, y: 8.75, r: 5, v: -25 }, ARTERY = { x: 5.25, y: 8.75, r: 3.5 };
const PHASE_NOISE = 8;                                  // degrees
const inside = (a, x, y) => Math.max(0, 1 - ((x - a.x) ** 2 + (y - a.y) ** 2) / (a.r * a.r));
const trueVelocity = (x, y = ARTERY.y) => S.vPc * inside(ARTERY, x, y) + VEIN.v * inside(VEIN, x, y);
/** Velocity (cm/s) that the image shows in voxel (i, j) */
function voxelVelocity(i, j) {
    const v = trueVelocity((i + 0.5) * VOXELS.size, (j + 0.5) * VOXELS.size);
    return wrap(180 * v / S.venc + PHASE_NOISE * Slice.noise()[0][j * VOXELS.nx + i], 180) / 180 * S.venc;
}

// ===================== Drawing helpers =====================

const pct = v => `${Math.round(100 * v)}%`;
/** Share of the blood in per cent: 0% and 100% only when it is exactly none or all */
const part = v => v > 0 && v < 1 ? `${clamp(Math.round(100 * v), 1, 99)}%` : pct(v);
const num = v => String(v).replace('-', '−');
const PAD = { left: 50, right: 14 };                    // the same as in the plot below: one axis for picture and plot

/** Grey for M or a signal: 0 = dark blue, 1 = nearly white */
const grey = m => `rgb(${[[24, 213], [36, 222], [58, 235]].map(([a, b]) => Math.round(lerp(a, b, clamp(m)))).join(',')})`;

/** A vessel in the tissue, seen from the side, from z0 to z1 (mm) */
function sideView(canvas, z0, z1) {
    const { ctx, w, h } = Plot.prepare(canvas), left = PAD.left, right = w - PAD.right, top = 24, bottom = h - 24;
    const height = Math.round(clamp((bottom - top) * 0.32, 36, 60)), y = Math.round((top + bottom - height) / 2);
    const X = z => left + (z - z0) / (z1 - z0) * (right - left);
    return { ctx, w, h, X, left, right, top, bottom, tall: bottom - top, vessel: { y, height, mid: y + height / 2 } };
}
function drawWalls({ ctx, left, right, vessel: { y, height } }) {
    ctx.strokeStyle = C.magenta; ctx.lineWidth = 2; ctx.beginPath();
    [y - 1, y + height + 1].forEach(at => { ctx.moveTo(left, at); ctx.lineTo(right, at); });
    ctx.stroke();
}
/** Rectangle from a to b mm over the full height of the tissue (default) or of the vessel */
function box({ ctx, X, top, tall, vessel }, a, b, { inVessel = false, stroke, fill, alpha = 1, width = 2 }) {
    const y = inVessel ? vessel.y : top, height = inVessel ? vessel.height : tall;
    ctx.globalAlpha = alpha;
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(X(a), y, X(b) - X(a), height); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.strokeRect(X(a), y, X(b) - X(a), height); }
    ctx.globalAlpha = 1;
}
const flowArrow = (ctx, x, y) => Plot.arrow(ctx, x, y, x + 34, y, C.magenta, 4);
/** Names of the two ends of the vessel, below the picture. avoid = [from, to] in px: a name that would touch it is left out */
function drawEnds({ ctx, left, right, bottom }, avoid = [Infinity, -Infinity]) {
    ctx.font = `500 11px ${Plot.FONT}`;
    const style = { color: C.muted, px: 11, weight: 500 }, wide = text => ctx.measureText(say(text)).width + 10;
    if (left + wide('from the heart') < avoid[0]) Plot.label(ctx, 'from the heart', left, bottom + 13, style);
    if (right - wide('to the head') > avoid[1]) Plot.label(ctx, 'to the head', right, bottom + 13, { ...style, align: 'right' });
}
/** Yellow frame: this image is the yellow slice of the side view */
function frame({ ctx, x, y, w, h }) {
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
}

/** Step 1: the slab and the vessel in it. Returns true when the blood portions carry the number of pulses they have met */
function drawSlab(canvas, { u, pos, k, since, move, at, N }) {
    const F = sideView(canvas, -25, 85), { ctx, X, left, right, top, bottom, tall, vessel } = F, wm = Tissue.wm;
    const tissue = 1 - (1 - Math.cos(S.fa * DEG) * mBefore(wm, Infinity)) * Math.exp(-since * S.tr / wm.T1);
    box(F, -25, 85, { fill: grey(1) });
    box(F, 0, S.slab, { fill: grey(tissue) });
    for (let x = left; x < right; x++) {                                     // columns overlap a little: no seams on a screen with a fractional pixel ratio
        ctx.fillStyle = grey(bloodM(-25 + (x + 0.5 - left) / (right - left) * 110, pos));
        ctx.fillRect(x, vessel.y, Math.min(1.5, right - x), vessel.height);
    }
    const wide = X(move) - X(0), flowing = u > 0 && move > 0;
    // Portion j came in between pulse j and pulse j + 1: a line at its end, in the slab the pulses that it has met
    if (flowing && wide > 9) for (let j = 0; j <= k; j++) {
        const end = move * (pos - j), a = Math.max(0, end - move), b = Math.min(S.slab, end), mid = (a + b) / 2;
        ctx.fillStyle = C.surface;
        if (end < 85) ctx.fillRect(Math.round(X(end)), vessel.y, 1, vessel.height);
        if (j < k && X(b) - X(a) > 16) Plot.label(ctx, String(k - j), X(mid), vessel.mid, { align: 'center', px: 15, weight: 700, rim: null, color: bloodM(mid, pos) > 0.5 ? C.surface : C.ink });
    }
    drawWalls(F);
    if (u > 0 && u < 1 && k > 0 && N * S.speed <= 30) box(F, 0, S.slab, { fill: C.orange, alpha: 0.5 * (1 - phase(since, 0, 0.3)) });       // faster pulses would flicker
    box(F, 0, S.slab, { stroke: C.orange });
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(X(at), top); ctx.lineTo(X(at), bottom + 5); ctx.stroke(); ctx.setLineDash([]);
    flowArrow(ctx, X(-22), vessel.mid);
    Plot.label(ctx, 'slab: gets every pulse', X(S.slab / 2), top - 12, { align: 'center' });
    const name = Plot.label(ctx, 'slice shown', X(at), bottom + 13, { align: 'center', color: C.yellow });
    drawEnds(F, [name, name + ctx.measureText(say('slice shown')).width]);

    const bar = ctx.createLinearGradient(0, bottom - 14, 0, top + 14);
    bar.addColorStop(0, grey(0)); bar.addColorStop(1, grey(1));
    ctx.fillStyle = bar; ctx.fillRect(12, top + 14, 10, tall - 28);
    Plot.label(ctx, 'full', 17, top + 5, { align: 'center', color: C.muted, px: 11, weight: 500 });
    Plot.label(ctx, 'none', 17, bottom - 5, { align: 'center', color: C.muted, px: 11, weight: 500 });
    return Math.min(wide, X(S.slab) - X(0)) > 16;
}

/** Step 2: the slice, and the portion of blood that was in it at the 90° pulse. t = ms after that pulse */
function drawSpinEcho(canvas, { u, t, half, flash, share, stage }) {
    const F = sideView(canvas, -8, 36), { ctx, X, left, right, top, bottom, h, vessel } = F, d = S.thick, moved = S.vSe / 100 * t, cut = d * share;
    const signal = (tissue, both) => u ? grey(tissue.pd * Math.exp(-t / tissue.T2 - (both && t > half ? 2 * half - t : t) / DEPHASE)) : grey(0);
    ctx.save(); ctx.beginPath(); ctx.rect(left, 0, right - left, h); ctx.clip();
    box(F, -8, 36, { fill: grey(0) });
    box(F, 0, d, { fill: signal(Tissue.gm, true) });
    box(F, -8, 36, { fill: grey(0), inVessel: true });
    box(F, moved, moved + d, { fill: signal(BLOOD, false), inVessel: true });
    box(F, moved, moved + cut, { fill: signal(BLOOD, true), inVessel: true });
    drawWalls(F);
    if (flash) box(F, 0, d, { fill: C.orange, alpha: 0.6 * flash });
    ctx.setLineDash(stage === 'before' ? [4, 4] : []);
    box(F, moved, moved + d, { stroke: C.magenta, inVessel: true, width: 2.5 });
    if (t >= half && cut > 0 && cut < d) { ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X(moved + cut), vessel.y); ctx.lineTo(X(moved + cut), vessel.y + vessel.height); ctx.stroke(); }
    ctx.setLineDash([]);
    flowArrow(ctx, X(-7), vessel.mid);
    ctx.restore();
    box(F, 0, d, { stroke: C.yellow });
    Plot.label(ctx, { before: 'slice', first: '90° pulse on the slice', second: '180° pulse on the slice', echo: 'echo' }[stage], X(d / 2), top - 12, { align: 'center' });
    const name = stage === 'before' || stage === 'first' ? 'got the 90° pulse'
        : share === 0 ? 'got only the 90° pulse' : share === 1 ? 'got both pulses' : say`${part(share)} got both pulses`;
    if (u) {                                                                // under the portion, but beside the slice and inside the picture
        const text = moved > 36 ? `${say(name)} →` : say(name);
        ctx.font = `600 12px ${Plot.FONT}`;
        const wide = ctx.measureText(text).width;
        Plot.label(ctx, text, Math.min(Math.max(X(moved + d / 2) - wide / 2, X(d) + 7), right - wide - 4), vessel.y + vessel.height + 16, { color: C.magenta });
    }
    drawEnds(F);
}

/** Step 3: five protons of the tissue and five of the blood start at these places (mm) and turn at the speed of the place where they are */
const STARTS = [-3, -1.5, 0, 1.5, 3], ROW = { min: -4.2, max: 11.2 };
function drawProtons(canvas, { t, v, sign, read }) {
    const { ctx, w, h } = Plot.prepare(canvas), left = 12, right = w - 12, X = z => left + (z - ROW.min) / (ROW.max - ROW.min) * (right - left);
    const r = Math.min(0.66 * (X(1) - X(0)), (h - 130) / 4.4), color = z => sign ? Plot.speed(0.5 + 0.5 * clamp(1.6 * sign * z / ROW.max, -1, 1)) : '#ffffff';
    Plot.label(ctx, sign === 0 ? 'Gradient: off' : sign < 0 ? 'Gradient: on' : 'Gradient: reversed', left, 9);
    if (sign) Plot.label(ctx, sign < 0 ? '← faster · slower →' : '← slower · faster →', right, 9, { align: 'right', color: C.muted, weight: 500 });
    const axis = 43;
    if (sign) for (let x = left; x < right; x++) {                          // height of the wedge = how much faster (up) or slower (down)
        const z = ROW.min + (x - left) / (right - left) * (ROW.max - ROW.min), tall = 24 * sign * z / ROW.max;
        ctx.fillStyle = color(z); ctx.fillRect(x, axis - Math.max(0, tall), Math.min(1.5, right - x), Math.abs(tall));
    }
    ctx.strokeStyle = C.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(left, axis); ctx.lineTo(right, axis); ctx.stroke();

    const row = (y, name, speed, outline) => {
        Plot.label(ctx, name, left, y - r - 15, { color: outline });
        if (read) Plot.label(ctx, say`phase ${num(Math.round(gradientPhase(0, speed, t)))}°`, right, y - r - 15, { align: 'right', px: 14, weight: 700 });
        STARTS.forEach(start => {
            const z = start + speed * t, a = gradientPhase(start, speed, t) * DEG;
            ctx.strokeStyle = outline; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(z), y, r, 0, 2 * Math.PI); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(X(z), y - r - 3); ctx.lineTo(X(z), y - r + 3); ctx.stroke();                                 // "in step"
            Plot.arrow(ctx, X(z), y, X(z) + Math.sin(a) * r, y - Math.cos(a) * r, color(z), 2.5);
        });
    };
    row(98 + r, 'Tissue: stays in place', 0, Tissue.gm.color);
    row(h - 8 - r, S.vPc ? say`Blood: ${S.vPc} cm/s to the head` : 'Blood: stands still', v, C.magenta);
}

/** Step 3: the phase image. Returns the vessel in whose centre noise alone turns single voxels over, if there is one */
function drawPhaseImage(canvas, read) {
    const { ctx, w, h } = Plot.prepare(canvas), { nx, ny, size } = VOXELS, px = Math.min((w - 54) / nx, (h - 4) / ny), x0 = (w - 46 - nx * px) / 2, y0 = (h - ny * px) / 2;
    const off = canvas._voxels || (canvas._voxels = document.createElement('canvas'));
    off.width = nx; off.height = ny;
    const octx = off.getContext('2d'), img = octx.createImageData(nx, ny);
    let turned = null;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = (i + 0.5) * size, y = (j + 0.5) * size, v = trueVelocity(x, y), shown = read ? voxelVelocity(i, j) : 0;
        if (Math.abs(v) <= S.venc && Math.abs(v - shown) > S.venc) turned = v > 0 ? 'artery' : 'vein';
        img.data.fill(127.5 + 127.5 * shown / S.venc, 4 * (j * nx + i), 4 * (j * nx + i) + 3);
        img.data[4 * (j * nx + i) + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    ctx.globalAlpha = read ? 1 : 0.3; ctx.imageSmoothingEnabled = false; ctx.drawImage(off, x0, y0, nx * px, ny * px); ctx.globalAlpha = 1;
    const X = mm => x0 + mm / size * px, Y = mm => y0 + mm / size * px;
    [['artery', ARTERY], ['vein', VEIN]].forEach(([name, { x, y, r }]) => {
        ctx.strokeStyle = C.magenta; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(x), Y(y), r / size * px + 1, 0, 2 * Math.PI); ctx.stroke();
        Plot.label(ctx, name, X(x), Y(y - r) - 11, { align: 'center' });
    });
    ctx.strokeStyle = C.yellow; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(x0, Y(ARTERY.y)); ctx.lineTo(x0 + nx * px, Y(ARTERY.y)); ctx.stroke(); ctx.setLineDash([]);
    if (!read) Plot.label(ctx, 'read after both halves', x0 + nx * px / 2, y0 + ny * px - 14, { align: 'center', px: 13 });

    const bar = x0 + nx * px + 8, g = ctx.createLinearGradient(0, y0 + ny * px, 0, y0);
    g.addColorStop(0, '#000'); g.addColorStop(1, '#fff');
    ctx.fillStyle = g; ctx.fillRect(bar, y0, 10, ny * px); ctx.strokeStyle = C.axis; ctx.lineWidth = 1; ctx.strokeRect(bar, y0, 10, ny * px);
    [[`+${S.venc}`, 6], ['cm/s', 20], ['0', ny * px / 2], [`−${S.venc}`, ny * px - 6]].forEach(([text, y]) =>
        Plot.label(ctx, text, bar + 14, y0 + y, { px: 11, weight: 500, color: text === 'cm/s' || text === '0' ? C.muted : C.ink }));
    return turned;
}

/** Caption for a velocity beyond VENC */
function aliasing(v, vessel) {
    const V = S.venc, shown = wrap(v, V), degrees = q => num(Math.round(180 * q / V));
    if (Math.abs(shown) === V) return say`<strong>Aliasing.</strong> A phase of ${degrees(v)}° looks the same as 180° or −180°. In the centre of the ${say(vessel)} the image shows ${V} or −${V} cm/s instead of ${num(v)}.`;
    return say`<strong>Aliasing.</strong> A phase of ${degrees(v)}° looks the same as ${degrees(shown)}°. In the centre of the ${say(vessel)} the image shows ${num(shown)} cm/s instead of ${num(v)}.`;
}

/** A series that has only its name in the legend: the curve is not known yet */
const UNKNOWN = { xs: [-99], ys: [0] };

// ===================== Steps =====================

const steps = [
    {
        id: 'inflow', nav: 'Inflow',
        question: 'Why is an artery bright without a contrast agent?',
        lead: 'Rapid pulses leave tissue with little M along B₀ (Part 1, step 7). It is then called <b>saturated</b> and looks dark. Time-of-flight (TOF) MRA does this to a thick slice, the slab. Yet the arteries in the slab are bright.',
        predict: {
            q: 'Blood and tissue are hit by the same pulses. Why does an artery stand out?',
            options: ['Moving protons give a stronger signal', 'Fresh blood comes in that no pulse has hit yet', 'Blood recovers faster, its T1 is short'],
            answer: 1,
            feedback: 'Blood enters the slab with its full M. Its T1 is long (about 1.5 s), so blood that stays in the slab ends up even darker than white matter.'
        },
        run: 'Let the blood flow', duration: 11000,
        controls: [
            { type: 'range', key: 'v', label: 'Blood velocity', min: 0, max: 100, step: 5, fmt: v => `${v} cm/s` },
            { type: 'range', key: 'slab', label: 'Slab thickness', min: 5, max: 80, step: 5, fmt: v => `${v} mm` }
        ],
        advanced: [
            { type: 'range', key: 'fa', label: 'Flip angle', min: 5, max: 60, step: 5, fmt: v => `${v}°` },
            { type: 'range', key: 'tr', label: 'TR', min: 10, max: 60, step: 5, fmt: v => `${v} ms` }
        ],
        explain: `
            <p><b>Time of flight.</b> A spoiled gradient echo with a short TR saturates everything that stays in the slab. The signal of blood depends on the number of pulses it has met: depth in the slab divided by (velocity × TR).</p>
            <p><b>What helps.</b> Fast flow, a thin slab, a longer TR, and vessels that cross the slab at a right angle. A larger flip angle makes the tissue darker, but also uses up the blood sooner. TOF of the head therefore often uses several thin overlapping slabs, or a flip angle that rises along the slab.</p>
            <p><b>What goes wrong.</b> Slow blood gets many pulses and fades: behind a tight stenosis, in an aneurysm sac, in vessels that run within the slab. A vessel that is missing on TOF is not proof of an occlusion. The reverse also happens: fat and methaemoglobin in a subacute clot are bright because of their short T1, without any flow.</p>
            <p><b>Arteries only.</b> Most veins of the head flow the other way and enter the slab from the top. A saturation band above the slab darkens this blood before it comes in.</p>
            <p><b>Model.</b> All blood moves at one speed, without pulsation or a slow layer at the wall. Signal at the n-th pulse: sin α · [M<sub>ss</sub> + (1 − M<sub>ss</sub>)(E₁ cos α)<sup>n−1</sup>], with E₁ = e<sup>−TR/T1</sup> and M<sub>ss</sub> the steady state. Typical values for 1.5 T, blood T1 1480 ms. Arteries are drawn wider than they are, and veins are left out.</p>`,
        views: [{ id: 'side', title: 'The slab from the side', sub: 'brightness = M along B₀', cls: 'wide' }, { id: 'img', title: 'The image', sub: 'slice at the far end' }],
        plots: [{ id: 'along', title: 'Signal along the vessel', sub: 'at the last pulse', cls: 'wide' }, { id: 'speed', title: 'Signal in the slice shown' }],
        draw(u, l) {
            const N = pulsesPlayed(), pos = u * N + 1e-9, k = Math.floor(pos), since = pos - k, move = perTR(), at = shownAt(), n = pulsesMet(at);
            const arrived = k >= n;                                                     // fresh blood was in the slice shown at the last pulse
            const numbers = drawSlab(l.canvas.side, { u, pos, k, since, move, at, N });

            const fresh = tofSignal(BLOOD, 1), wm = tofSignal(Tissue.wm);
            const signal = z => tofSignal(BLOOD, k >= pulsesMet(z) ? pulsesMet(z) : Infinity);
            const g = tofSlice.draw(l.canvas.img, { ...perTissue(t => tofSignal(t)), vessel: signal(at) }, { max: fresh });
            frame(g);

            const y = { min: 0, max: 1.12 * fresh, label: 'Signal' }, tissue = { name: 'White matter', color: Tissue.wm.color, dash: [6, 4] };
            Plot.draw(l.canvas.along, {
                x: { min: -25, max: 85, label: 'Position along the vessel (mm)', ticks: [0, 20, 40, 60, 80] }, y, leftPad: PAD.left, rightPad: PAD.right,
                bands: [{ x0: 0, x1: S.slab, label: 'slab', color: C.orange }],
                series: [{ name: 'Blood', color: C.magenta, width: 3, ...curve(signal, 0, S.slab - 0.01, 800) }, { ...tissue, xs: [0, S.slab], ys: [wm, wm] }],
                vlines: [{ x: at, color: C.yellow, dash: [5, 4] }]
            });
            const far = v => tofSignal(BLOOD, pulsesMet(at, v * S.tr / 100));
            Plot.draw(l.canvas.speed, {
                x: { min: 0, max: 100, label: 'Blood velocity (cm/s)' }, y,
                series: [{ name: 'Blood', color: C.magenta, width: 3, ...(arrived || u === 1 ? curve(far, 0, 100, 500) : UNKNOWN) }, { ...tissue, xs: [0, 100], ys: [wm, wm] }],
                points: [{ x: u ? S.v : 0, y: signal(at), color: C.magenta, label: 'now' }]
            });

            const time = k ? say`pulse ${k}` : '', ratio = far(S.v) / wm, left = t => pct(Math.cos(S.fa * DEG) * mBefore(t, Infinity));
            if (u === 0) return [say`<strong>Blood standing still.</strong> In the slab the pulses leave ${left(Tissue.wm)} of M in white matter and ${left(BLOOD)} in the blood. Outside the slab M is full.`, time];
            if (S.v === 0) return ['<strong>No flow, no fresh blood.</strong> The blood gets every pulse, like the tissue. No blood with full M comes in.', time];
            if (!arrived) return [numbers
                ? '<strong>Fresh blood comes in</strong> with its full M. The numbers count the pulses that each portion has met. Every pulse uses up part of its M.'
                : say`<strong>Fresh blood comes in</strong> with its full M. It moves ${+move.toFixed(2)} mm from pulse to pulse. Every pulse that it meets uses up part of its M.`, time];
            if (fresh / wm < 1.7) return [say`<strong>Little contrast.</strong> With this flip angle and TR the tissue keeps ${pct(mBefore(Tissue.wm, Infinity))} of its M. Even fresh blood hardly stands out.`, time];
            if (ratio >= 1.6) return [say`<strong>The artery is bright.</strong> Pulses met on the way to the slice shown: ${n}. The signal of the blood is ${ratio.toFixed(1)} times that of white matter.`, time];
            if (ratio >= 1.1) return [say`<strong>The artery fades.</strong> Pulses met on the way to the slice shown: ${n}. The blood is only a little brighter than white matter.`, time];
            return [say`<strong>The artery disappears.</strong> After ${n} pulses the blood does not stand out from the tissue. An open vessel can look occluded.`, time];
        }
    },
    {
        id: 'void', nav: 'Flow void',
        question: 'Then why are the same arteries black on a T2 image?',
        lead: 'On a T2-weighted spin echo the arteries of the same patient are black. A spin echo needs two pulses on the same slice: a 90° pulse and, half an echo time later, a 180° pulse.',
        predict: {
            q: 'The slice is 5 mm thick, TE is 100 ms, blood flows at 30 cm/s. What happens to blood that got the 90° pulse?',
            options: ['It also gets the 180° pulse and gives an echo', 'It leaves the slice before the 180° pulse: no echo', 'It gives a stronger echo, because it is fresh'],
            answer: 1,
            feedback: 'In the 50 ms between the pulses the blood moves 15 mm, three times the thickness of the slice. Without the 180° pulse it gives no echo. The black vessel is called a flow void.'
        },
        run: 'Make a spin echo', duration: 10000,
        controls: [
            { type: 'range', key: 'vSe', label: 'Blood velocity', min: 0, max: 60, step: 1, fmt: v => `${v} cm/s` },
            { type: 'range', key: 'te', label: 'Echo time TE', min: 10, max: 120, step: 5, fmt: v => `${v} ms` }
        ],
        advanced: [{ type: 'range', key: 'thick', label: 'Slice thickness', min: 3, max: 10, step: 1, fmt: v => `${v} mm` }],
        explain: `
            <p><b>How fast is fast enough?</b> The share of blood that gets both pulses is 1 − v·(TE/2)/d, with d the slice thickness. It is zero when the blood moves more than one slice thickness in half an echo time.</p>
            <p><b>Bright in step 1, black here.</b> A gradient echo has no 180° pulse. Blood that was excited in the slice gives its echo even after it has moved out. A spin echo has to hit the same blood twice.</p>
            <p><b>In the clinic.</b> Black carotid and basilar arteries and black large sinuses on T2 images are normal: the blood is fast. When the flow void of an artery is missing, think of slow flow, dissection or occlusion, and check with MRA. In the transverse and sigmoid sinus slow normal flow can also remove the flow void. Compare with other sequences before you call it a thrombosis. A black vessel is not proof of flow either: a fresh clot with deoxyhaemoglobin can be dark too.</p>
            <p><b>Other images.</b> With a short TE (T1, proton density) less blood escapes and the void is weaker. Slow blood that enters the first slices of a stack can even be bright, for the reason shown in step 1. Fast spin echo needs many 180° pulses, so blood misses them even more easily.</p>
            <p><b>Model.</b> All blood moves at one speed at a right angle to the slice, and both pulses hit the same sharp slice. TR 4000 ms, typical values for 1.5 T, blood T2 240 ms. Blood that misses the 180° pulse stays dephased by the gradients of the sequence and counts as zero. In the side view the signal fades faster than in real tissue, so that the echo is easy to see. Turbulence is left out; it makes the void stronger.</p>`,
        views: [{ id: 'side', title: 'The slice from the side', sub: 'brightness = signal', cls: 'wide' }, { id: 'img', title: 'The image', sub: 'every vessel at this velocity' }],
        plots: [{ id: 'speed', title: 'Echo signal for each blood velocity' }],
        draw(u, l) {
            const PULSE = 0.42, GO_ON = 0.56, ECHO = 0.92;                               // the 180° pulse is drawn out; the rest runs evenly
            const half = S.te / 2, t = half * (phase(u, 0, PULSE) + phase(u, GO_ON, ECHO)), read = u >= ECHO;
            const flash = u >= PULSE && u < GO_ON ? 1 - phase(u, PULSE, GO_ON) : u > 0 && u < PULSE ? 1 - phase(u, 0, 0.08) : 0;
            const share = bothPulses(S.vSe), moved = S.vSe / 100 * half;
            drawSpinEcho(l.canvas.side, { u, t, half, flash, share, stage: u === 0 ? 'before' : u < PULSE ? 'first' : read ? 'echo' : 'second' });

            const full = echoSignal(BLOOD), tissue = perTissue(echoSignal), max = Math.max(full, ...Object.values(tissue));
            const g = echoSlice.draw(l.canvas.img, { ...tissue, vessel: read ? full * share : tissue.csf }, { max, alpha: read ? 1 : 0.3 });
            frame(g);
            if (!read) Plot.label(g.ctx, 'read at TE', g.x + g.w / 2, g.y + g.h / 2, { align: 'center', px: 13 });

            const level = k => ({ name: Tissue[k].name, color: Tissue[k].color, dash: [6, 4], xs: [0, 60], ys: [tissue[k], tissue[k]] });
            Plot.draw(l.canvas.speed, {
                x: { min: 0, max: 60, label: 'Blood velocity (cm/s)' }, y: { min: 0, max: 1, label: 'Signal', ticks: [0, 0.5, 1] },
                bands: [{ x0: 10, x1: 20, color: C.magenta }, { x0: 30, x1: 60, color: C.magenta }],
                series: [level('csf'), level('gm'), { name: 'Blood', color: C.magenta, width: 3, ...(read ? curve(v => full * bothPulses(v), 0, 60, 600) : UNKNOWN) }],
                points: read ? [{ x: S.vSe, y: full * share, color: C.magenta, label: 'now' }] : [],
                after(ctx, m) {
                    const style = { align: 'center', color: C.muted, px: m.fs, weight: 500 }, y = m.Y(1) + 9;
                    Plot.label(ctx, 'large sinuses', m.X(15), y, style); Plot.label(ctx, 'arteries', m.X(45), y, style);
                    if (!read) Plot.label(ctx, 'blood: read at TE', m.X(45), m.Y(0) - 11, { align: 'center' });
                }
            });

            const time = `${Math.round(t)} ms`;
            if (u === 0) return ['<strong>Before the 90° pulse.</strong> The slice holds tissue and a portion of blood (dashed outline).', time];
            if (u < PULSE) return [S.vSe
                ? '<strong>After the 90° pulse</strong> the tissue and the blood of this slice give signal. It fades while the protons dephase, and the blood moves on.'
                : '<strong>After the 90° pulse</strong> the tissue and the blood of this slice give signal. It fades while the protons dephase.', time];
            if (u < GO_ON) return [share === 0 ? '<strong>180° pulse.</strong> It hits the same slice, but the outlined blood is already outside. The blood now in the slice never got the 90° pulse.'
                : share === 1 ? '<strong>180° pulse.</strong> The blood has not moved. It gets both pulses, like the tissue.'
                : say`<strong>180° pulse.</strong> ${part(share)} of the outlined blood is still in the slice and gets both pulses. The rest is already outside.`, time];
            if (!read) return [share === 1 ? '<strong>Coming back.</strong> Tissue and blood got both pulses. Their protons return in step.'
                : '<strong>Coming back.</strong> Only protons that got both pulses return in step. All others stay dephased.', time];
            if (share === 0) return [say`<strong>Echo and flow void.</strong> Between the pulses the blood moved ${+moved.toFixed(1)} mm and left the ${S.thick} mm slice. It gives no echo, so the vessels are black.`, time];
            if (share === 1) return ['<strong>No flow void.</strong> Blood at rest gets both pulses and is bright here. When a flow void is missing, the flow may be slow or stopped.', time];
            return [say`<strong>Partial signal.</strong> ${part(share)} of the blood gives an echo. The slower the flow and the shorter TE, the brighter the vessel.`, time];
        }
    },
    {
        id: 'pc', nav: 'Phase contrast',
        question: 'Can the image show how fast blood flows, and which way?',
        lead: 'A gradient makes protons precess faster on one side than on the other. Reverse it, and protons that stay in place end up in step again (Part 1, step 6). Now the blood moves in between.',
        predict: {
            q: 'After the gradient and its reversal, what is left in moving blood?',
            options: ['Nothing, the reversal cancels it', 'A phase that grows with the velocity', 'Random phases that cancel out'],
            answer: 1,
            feedback: 'During the second half the blood is in another place, so the two halves do not cancel. The phase left over is proportional to the velocity. Its sign shows the direction.'
        },
        run: 'Play the gradient', duration: 10000,
        controls: [
            { type: 'range', key: 'vPc', label: 'Peak velocity in the artery', min: 0, max: 120, step: 5, fmt: v => `${v} cm/s` },
            { type: 'range', key: 'venc', label: 'VENC (velocity for 180°)', min: 10, max: 150, step: 5, fmt: v => `${v} cm/s` }
        ],
        explain: `
            <p><b>VENC</b> (velocity encoding) is the velocity that gives a phase of 180°. Phase = 180° × v / VENC. A stronger or longer gradient pair makes the scan more sensitive, so its VENC is lower.</p>
            <p><b>Choosing VENC.</b> Too low: the fastest blood, usually in the centre of the vessel, is aliased. Too high: slow flow is lost in noise. A common rule is 20 to 25% above the highest velocity expected. Typical choices are about 80 to 100 cm/s for large arteries, 20 to 40 cm/s for veins, and 10 to 20 cm/s for CSF in the aqueduct, more in normal pressure hydrocephalus.</p>
            <p><b>Other phases.</b> Field inhomogeneity also changes the phase. The scanner repeats the measurement without the gradient pair and subtracts the two. Only the phase of motion is left. (Many scanners use two opposite pairs of half the strength, with the same result.)</p>
            <p><b>Compare with diffusion (2.4).</b> There a much stronger gradient pair meets random motion: the phases differ from proton to proton and the signal drops. Here all protons of a voxel move together: the signal stays, and only its phase changes. Velocity × area of the vessel gives the flow in ml/s, if the slice crosses the vessel at a right angle.</p>
            <p><b>Model.</b> Two gradient halves of 3 ms each, 1.3 mT/m at a VENC of 100 cm/s. In both vessels the velocity falls from the centre to the wall. The vein flows the other way at up to 25 cm/s. Typical velocities, voxels of 0.5 mm, phase noise of 8°.</p>`,
        views: [{ id: 'row', title: 'Protons in the gradient', sub: 'colour = precession speed', cls: 'wide' }, { id: 'img', title: 'Phase image', sub: 'bright = to the head' }],
        plots: [{ id: 'phases', title: 'Phase of the ten protons' }, { id: 'profile', title: 'Velocity along the yellow line' }],
        link: { label: 'Continue: 2.6 Perfusion →', href: 'perfusion.html' },
        draw(u, l) {
            const REVERSE = 0.45, OFF = 0.9, t = HALF * (phase(u, 0, REVERSE) + phase(u, REVERSE, OFF)), read = u >= OFF;
            const v = S.vPc / 100, V = S.venc, sign = u === 0 || read ? 0 : t < HALF ? -1 : 1;
            drawProtons(l.canvas.row, { t, v, sign, read });
            const flipped = drawPhaseImage(l.canvas.img, read);

            const limit = 1.08 * Math.max(...STARTS.flatMap(z => [0, v].flatMap(q => [HALF, 2 * HALF].map(x => Math.abs(gradientPhase(z, q, x)))))), tick = 180 * Math.max(1, Math.floor(limit / 180));
            const line = (name, q, color, width) => STARTS.map((z, i) => ({ name, legend: !i, color, width, ...curve(x => gradientPhase(z, q, x), 0, Math.max(t, 1e-6), 80) }));
            const end = gradientPhase(0, v, 2 * HALF);
            Plot.draw(l.canvas.phases, {
                x: { min: 0, max: 2 * HALF, label: 'Time (ms)' }, y: { min: -limit, max: limit, label: 'Phase (°)', ticks: [-tick, 0, tick] },
                bands: [{ x0: 0, x1: HALF, label: 'gradient', color: C.violet }, { x0: HALF, x1: 2 * HALF, label: 'reversed', color: C.violet }],
                series: [...line('Tissue', 0, '#94a3b8', 1.5), ...line('Blood', v, C.magenta, 2)]
            });
            const at = i => (i + 0.5) * VOXELS.size, row = Math.floor(VOXELS.ny / 2), across = Array.from({ length: VOXELS.nx }, (_, i) => i);
            const top = 1.2 * Math.max(V, S.vPc), close = V < 0.6 * top;                 // close = the lines at ±VENC leave no room for two labels
            Plot.draw(l.canvas.profile, {
                x: { min: 0, max: VOXELS.nx * VOXELS.size, label: 'Position (mm)' }, y: { min: -top, max: top, label: 'Velocity (cm/s)', ticks: close ? [-S.vPc, 0, S.vPc] : [-V, 0, V] },
                series: [
                    { name: 'True velocity', color: C.magenta, dash: [6, 4], ...curve(x => trueVelocity(x), 0, VOXELS.nx * VOXELS.size, 300) },
                    { name: 'Shown by the image', color: '#ffffff', dots: true, dotR: 2.5, xs: across.map(at), ys: across.map(i => read ? voxelVelocity(i, row) : NaN) }
                ],
                hlines: [{ y: V, label: close ? '±VENC' : '+VENC' }, { y: -V, label: close ? '' : '−VENC' }]
            });

            const time = `${t.toFixed(1)} ms`;
            if (u === 0) return ['<strong>All in step.</strong> Five protons in the tissue and five in the blood start at the same places.', time];
            if (u < REVERSE) return ['<strong>Gradient on.</strong> The precession speed depends on the place, so the arrows wind up along the row, in the tissue and in the blood.', time];
            if (!read) return [S.vPc ? '<strong>Gradient reversed.</strong> The tissue unwinds exactly. The blood has moved to another place in the meantime, so its two halves do not cancel.'
                : '<strong>Gradient reversed.</strong> All arrows unwind exactly, in the tissue and in the blood, because nothing has moved.', time];
            if (S.vPc > V) return [aliasing(S.vPc, 'artery'), time];
            if (-VEIN.v > V) return [aliasing(VEIN.v, 'vein'), time];
            if (S.vPc === 0) return ['<strong>Nothing is left in the artery.</strong> Without motion the two halves cancel, in the blood as in the tissue. Only the vein still flows.', time];
            if (flipped) return [flipped === 'artery' ? '<strong>At the limit.</strong> The phase in the centre of the artery is close to 180°. Noise already gives single voxels the wrong sign.'
                : '<strong>At the limit.</strong> The phase in the centre of the vein is close to −180°. Noise already gives single voxels the wrong sign.', time];
            return [S.vPc > 10 ? say`<strong>Only the motion is left.</strong> The tissue is in step again. All blood protons share one phase, which the image shows as velocity. Now lower VENC below ${S.vPc} cm/s.`
                : '<strong>Only the motion is left.</strong> The tissue is in step again. All blood protons share one phase, which the image shows as velocity.', time];
        }
    }
];

const lesson = new Lesson({ steps, state: S });
Brain.load().then(() => lesson.redraw());
