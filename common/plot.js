/**
 * Minimal canvas line plots for the lessons: crisp on high-DPI screens, with a
 * legend, event lines, markers and a hover read-out.
 *
 * Plot.draw(canvas, {
 *   x: { min, max, label, ticks?, reverse?, fmt? },
 *   y: { min, max, label, ticks?, fmt?, hideTicks? },
 *   series: [{ name, color, xs, ys, width?, dash?, fill?, base?, dots?, stems?, legend?, end?, alpha? }],
 *   vlines: [{ x, label, color?, dash?, row? }], hlines: [{ y, label, color? }],
 *   points: [{ x, y, label, color, dy?, side? }], bands: [{ x0, x1, label, color }],
 *   hbands: [{ y0, y1, label, color }],
 *   endLabels: [{ y, text, color }] right of the plot (needs rightPad), legend: false to hide the legend,
 *   leftPad?, rightPad?, bottomPad? (free space under the x label), after(ctx, map): draw something on top
 * })
 * Names and labels are translated here (see i18n.js).
 */
const Plot = (() => {
    // Categorical colours, checked for colour-vision deficiency on the dark panel
    const C = {
        blue: '#338ced', orange: '#e76624', aqua: '#00a888', yellow: '#d28e05',
        magenta: '#e24d8b', green: '#0aac23', violet: '#9887ef',
        ink: '#f1f5f9', muted: '#a3b1c6', grid: '#263449', axis: '#475569', surface: '#0b1324'
    };
    const FONT = 'Inter, system-ui, sans-serif';

    /** Colour of a precession speed: 0 = slow (blue), 0.5 = average (grey), 1 = fast (orange) */
    function speed(f) {
        const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
        const slow = [51, 140, 237], mid = [163, 177, 198], fast = [231, 102, 36];
        return f < 0.5 ? mix(slow, mid, f * 2) : mix(mid, fast, f * 2 - 1);
    }

    /** Size the backing store to the element and return a context in CSS pixels */
    function prepare(canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
        }
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        return { ctx, w, h };
    }

    function niceTicks(min, max, count) {
        const raw = (max - min) / Math.max(1, count);
        const mag = Math.pow(10, Math.floor(Math.log10(raw)));
        const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw * 0.999);
        const ticks = [];
        for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-6; v += step) {
            ticks.push(Math.abs(v) < step * 1e-6 ? 0 : v);
        }
        return ticks;
    }

    const defaultFmt = v => (Math.abs(v) >= 1000 ? v.toLocaleString('en-US') : String(+v.toFixed(3))).replace('-', '−');

    function draw(canvas, spec) {
        canvas._spec = spec;
        attachHover(canvas);
        const { ctx, w, h } = prepare(canvas);
        if (w < 40 || h < 40) return;
        const fs = w < 360 ? 11 : 12;
        ctx.font = `${fs}px ${FONT}`;

        // Legend rows (only when there is something to tell apart)
        const items = spec.legend === false ? [] : spec.series.filter(s => s.name && s.legend !== false && s.xs.length);
        const rows = [[]];
        if (items.length > 1) {
            let used = 0;
            items.forEach(s => {
                const width = ctx.measureText(say(s.name)).width + 34;
                if (used + width > w - 50 && rows[rows.length - 1].length) { rows.push([]); used = 0; }
                rows[rows.length - 1].push({ s, width });
                used += width;
            });
        }
        const legendH = items.length > 1 ? rows.length * (fs + 7) : 0;
        const topLabels = (spec.vlines || []).some(v => v.label) || (spec.bands || []).some(b => b.label);
        const rowsUp = Math.max(0, ...(spec.vlines || []).map(v => v.row || 0));   // staggered labels
        const m = {
            l: 0, r: spec.rightPad || 14,
            t: 6 + legendH + (topLabels ? fs + 8 : 4) + rowsUp * (fs + 3), b: (spec.x.label ? 38 : 22) + (spec.bottomPad || 0)
        };
        const { min: x0, max: x1, reverse } = spec.x;
        const { min: y0, max: y1 } = spec.y;
        const ph = h - m.t - m.b, yFmt = spec.y.fmt || defaultFmt;
        const yTicks = spec.y.ticks || niceTicks(y0, y1, Math.max(2, Math.min(6, Math.floor(ph / 42))));
        m.l = spec.leftPad || (spec.y.hideTicks ? 22 : Math.max(50, 24 + Math.max(...yTicks.map(v => ctx.measureText(yFmt(v)).width))));
        const pw = w - m.l - m.r;
        if (pw < 20 || ph < 20) return;
        const X = v => m.l + (reverse ? (x1 - v) : (v - x0)) / (x1 - x0) * pw;
        const Y = v => m.t + (y1 - v) / (y1 - y0) * ph;
        canvas._map = { m, pw, ph, x0, x1, reverse, X, Y };

        let ly = 6 + fs / 2;
        if (legendH) rows.forEach(row => {
            let lx = m.l;
            row.forEach(({ s, width }) => {
                ctx.strokeStyle = s.color; ctx.lineWidth = s.width || 2; ctx.globalAlpha = s.alpha || 1;
                ctx.setLineDash(s.dash || []);
                ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 18, ly); ctx.stroke();
                ctx.setLineDash([]); ctx.globalAlpha = 1;
                ctx.fillStyle = C.muted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                ctx.fillText(say(s.name), lx + 23, ly);
                lx += width;
            });
            ly += fs + 7;
        });

        (spec.bands || []).forEach(b => {
            const a = X(b.x0), z = X(b.x1);
            ctx.globalAlpha = 0.16; ctx.fillStyle = b.color || C.yellow;
            ctx.fillRect(Math.min(a, z), m.t, Math.abs(z - a), ph);
            ctx.globalAlpha = 1;
            if (b.label) topLabel(ctx, b.label, (a + z) / 2, m.t - 9, w, m);
        });

        // Grid and ticks
        ctx.lineWidth = 1; ctx.strokeStyle = C.grid; ctx.fillStyle = C.muted;
        const xFmt = spec.x.fmt || defaultFmt;
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        yTicks.forEach(v => {
            const y = Math.round(Y(v)) + 0.5;
            ctx.strokeStyle = v === 0 ? C.axis : C.grid;
            ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(m.l + pw, y); ctx.stroke();
            if (!spec.y.hideTicks) ctx.fillText(yFmt(v), m.l - 6, y);
        });
        (spec.hbands || []).forEach(b => {              // on top of the grid lines; true height, a thin band is more opaque
            const top = Y(Math.min(y1, Math.max(b.y0, b.y1))), end = Y(Math.max(y0, Math.min(b.y0, b.y1)));
            if (end <= top) return;
            const tall = Math.max(2, end - top);
            ctx.globalAlpha = Math.max(0.55, 1.1 - 0.1 * tall); ctx.fillStyle = b.color || C.yellow;
            ctx.fillRect(m.l, (top + end - tall) / 2, pw, tall);
            ctx.globalAlpha = 1; ctx.fillStyle = C.muted;
        });
        const xTicks = spec.x.ticks || niceTicks(x0, x1, Math.max(2, Math.floor(pw / 78)));
        ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.strokeStyle = C.axis;
        ctx.beginPath(); ctx.moveTo(m.l, m.t + ph + 0.5); ctx.lineTo(m.l + pw, m.t + ph + 0.5); ctx.stroke();
        xTicks.forEach(v => {
            const x = X(v);
            ctx.beginPath(); ctx.moveTo(x, m.t + ph); ctx.lineTo(x, m.t + ph + 4); ctx.stroke();
            const text = xFmt(v), half = ctx.measureText(text).width / 2;
            ctx.fillText(text, Math.min(x, w - half - 2), m.t + ph + 7);
        });
        if (spec.x.label) ctx.fillText(say(spec.x.label), m.l + pw / 2, m.t + ph + 36 - fs);
        if (spec.y.label) {
            ctx.save();
            ctx.translate(9, m.t + ph / 2); ctx.rotate(-Math.PI / 2);
            ctx.textBaseline = 'middle'; ctx.fillText(say(spec.y.label), 0, 0);
            ctx.restore();
        }

        ctx.save();
        ctx.beginPath(); ctx.rect(m.l - 1, m.t - 3, pw + 2, ph + 6); ctx.clip();
        const labels = [];
        (spec.hlines || []).forEach(l => {
            ctx.strokeStyle = l.color || C.muted; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
            ctx.beginPath(); ctx.moveTo(m.l, Y(l.y)); ctx.lineTo(m.l + pw, Y(l.y)); ctx.stroke(); ctx.setLineDash([]);
            if (l.label) {
                const below = Y(l.y) - m.t < fs + 6;
                labels.push([say(l.label), m.l + pw - 4, Y(l.y) + (below ? 5 : -4), below ? 'top' : 'bottom']);
            }
        });
        spec.series.forEach(s => drawSeries(ctx, s, X, Y));
        labels.forEach(([text, x, y, base]) => {        // on top of the curves, with a dark rim
            ctx.textAlign = 'right'; ctx.textBaseline = base; ctx.lineJoin = 'round';
            ctx.strokeStyle = C.surface; ctx.lineWidth = 5; ctx.strokeText(text, x, y);
            ctx.fillStyle = C.ink; ctx.fillText(text, x, y);
        });
        (spec.hbands || []).filter(b => b.label).forEach(b => {
            const below = Y(Math.max(b.y0, b.y1)) - m.t < fs + 8;
            ctx.textAlign = 'left'; ctx.textBaseline = below ? 'top' : 'bottom'; ctx.lineJoin = 'round';
            const x = m.l + 6, y = below ? Y(Math.min(b.y0, b.y1)) + 5 : Y(Math.max(b.y0, b.y1)) - 4;
            ctx.strokeStyle = C.surface; ctx.lineWidth = 5; ctx.strokeText(say(b.label), x, y);
            ctx.fillStyle = C.ink; ctx.fillText(say(b.label), x, y);
        });
        ctx.restore();

        (spec.vlines || []).forEach(l => {
            if (l.x < x0 || l.x > x1) return;
            ctx.strokeStyle = l.color || C.muted; ctx.lineWidth = 1.5; ctx.setLineDash(l.dash || []);
            const up = (l.row || 0) * (fs + 3);
            ctx.beginPath(); ctx.moveTo(X(l.x), m.t - up); ctx.lineTo(X(l.x), m.t + ph); ctx.stroke(); ctx.setLineDash([]);
            if (l.label) topLabel(ctx, l.label, X(l.x), m.t - 9 - up, w, m);
        });
        // Names at the right end of the curves, kept apart
        let last = Infinity;
        (spec.endLabels || []).slice().sort((a, b) => a.y - b.y).forEach(l => {
            last = Math.min(Y(l.y), last - fs - 2);
            ctx.fillStyle = l.color || C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillText(say(l.text), m.l + pw + 8, last);
        });
        (spec.points || []).forEach((p, i, all) => {
            if (p.x < x0 || p.x > x1) return;
            // Two points close together: the label of the lower one goes below it, or the upper one moves up
            const wide = q => q.label ? ctx.measureText(say(q.label)).width : 0;
            const gap = q => Y(p.y) - Y(q.y), near = all.filter(q => q !== p && Math.abs(X(q.x) - X(p.x)) < Math.max(40, wide(p), wide(q)) && Math.abs(gap(q)) < fs + 12);
            const below = y => y + 11 + fs / 2 < m.t + ph;
            const upper = near.find(q => gap(q) > 0 || (gap(q) === 0 && all.indexOf(q) < i)), lower = near.find(q => q !== upper);
            const dy = p.dy ?? (upper && below(Y(p.y)) ? 11 : lower && !below(Y(lower.y)) ? Y(lower.y) - Y(p.y) - 12 - fs : -9);
            ctx.fillStyle = p.color || C.ink; ctx.strokeStyle = C.surface; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(X(p.x), Y(p.y), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
            if (p.label) {
                const text = say(p.label);
                ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
                const tw = ctx.measureText(text).width, x = X(p.x);
                const hit = all.some(q => X(q.x) > x && X(q.x) < x + 14 + tw && Math.abs(Y(q.y) - Y(p.y) - dy) < fs);      // would run over the next point
                const right = p.side ? p.side > 0 : x + 10 + tw < m.l + pw && !(hit && x - 12 - tw > m.l);
                ctx.textAlign = right ? 'left' : 'right';
                ctx.strokeStyle = C.surface; ctx.lineWidth = 5; ctx.strokeText(text, X(p.x) + (right ? 9 : -9), Y(p.y) + dy);
                ctx.fillStyle = C.ink; ctx.fillText(text, X(p.x) + (right ? 9 : -9), Y(p.y) + dy);
            }
        });
        if (spec.after) spec.after(ctx, { ...canvas._map, w, h, fs });
        drawHover(canvas, ctx, spec, w, h, fs, xFmt, yFmt);
    }

    function topLabel(ctx, text, x, y, w, m) {
        text = say(text);
        const half = ctx.measureText(text).width / 2;
        ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(text, Math.max(m.l + half, Math.min(w - half - 4, x)), y);
    }

    function drawSeries(ctx, s, X, Y) {
        const n = s.xs.length;
        if (!n) return;
        ctx.globalAlpha = s.alpha || 1;
        ctx.strokeStyle = s.color; ctx.lineWidth = s.width || 2;
        ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.setLineDash(s.dash || []);
        if (s.stems) {
            for (let i = 0; i < n; i++) {
                ctx.beginPath(); ctx.moveTo(X(s.xs[i]), Y(0)); ctx.lineTo(X(s.xs[i]), Y(s.ys[i])); ctx.stroke();
            }
        } else if (!s.dots) {
            ctx.beginPath();
            for (let i = 0; i < n; i++) {
                const x = X(s.xs[i]), y = Y(s.ys[i]);
                if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
            }
            ctx.stroke();
            if (s.fill) {
                ctx.lineTo(X(s.xs[n - 1]), Y(s.base || 0)); ctx.lineTo(X(s.xs[0]), Y(s.base || 0)); ctx.closePath();
                ctx.globalAlpha = 0.12; ctx.fillStyle = s.color; ctx.fill();
            }
        }
        ctx.setLineDash([]);
        if (s.dots || s.stems) {
            ctx.fillStyle = s.color;
            for (let i = 0; i < n; i++) {
                ctx.beginPath(); ctx.arc(X(s.xs[i]), Y(s.ys[i]), s.dotR || 4, 0, 2 * Math.PI); ctx.fill();
            }
        }
        if (s.end) {
            ctx.globalAlpha = 1; ctx.fillStyle = s.color; ctx.strokeStyle = C.surface; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(X(s.xs[n - 1]), Y(s.ys[n - 1]), 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }

    /** Index of the sample nearest to x (xs ascending) */
    function nearest(xs, x) {
        let lo = 0, hi = xs.length - 1;
        while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (xs[mid] < x) lo = mid; else hi = mid; }
        return Math.abs(xs[lo] - x) <= Math.abs(xs[hi] - x) ? lo : hi;
    }

    function drawHover(canvas, ctx, spec, w, h, fs, xFmt, yFmt) {
        const map = canvas._map;
        if (canvas._hoverX == null || spec.hover === false) return;
        const f = (canvas._hoverX - map.m.l) / map.pw;
        if (f < 0 || f > 1) return;
        const xv = map.reverse ? map.x1 - f * (map.x1 - map.x0) : map.x0 + f * (map.x1 - map.x0);
        const lines = [];
        spec.series.forEach(s => {
            if (!s.name || !s.xs.length || s.legend === false) return;
            const first = s.xs[0], last = s.xs[s.xs.length - 1];
            const slack = (map.x1 - map.x0) * 0.02;
            if (xv < Math.min(first, last) - slack || xv > Math.max(first, last) + slack) return;
            lines.push({ color: s.color, text: `${say(s.name)}: ${yFmt(+s.ys[nearest(s.xs, xv)].toPrecision(3))}` });
        });
        if (!lines.length) return;
        const head = `${say(spec.x.short || spec.x.label || 'x')}: ${xFmt(+xv.toPrecision(4))}`;
        const px = canvas._hoverX;
        ctx.strokeStyle = C.muted; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, map.m.t); ctx.lineTo(px, map.m.t + map.ph); ctx.stroke();
        const bw = Math.max(ctx.measureText(head).width, ...lines.map(l => ctx.measureText(l.text).width + 14)) + 16;
        const bh = (lines.length + 1) * (fs + 5) + 9;
        const bx = Math.max(2, px + 10 + bw > w ? px - 10 - bw : px + 10);
        const by = Math.max(2, Math.min(h - bh - 2, map.m.t + 6));
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)'; ctx.strokeStyle = C.axis;
        ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.muted;
        ctx.fillText(head, bx + 8, by + 6 + fs / 2);
        lines.forEach((l, i) => {
            const y = by + 6 + fs / 2 + (i + 1) * (fs + 5);
            ctx.fillStyle = l.color; ctx.fillRect(bx + 8, y - 4, 8, 8);
            ctx.fillStyle = C.ink; ctx.fillText(l.text, bx + 22, y);
        });
    }

    function attachHover(canvas) {
        if (canvas._hoverBound) return;
        canvas._hoverBound = true;
        canvas.style.touchAction = 'pan-y pinch-zoom';       // a finger moving sideways reads the values
        const show = e => { canvas._hoverX = e.clientX - canvas.getBoundingClientRect().left; draw(canvas, canvas._spec); };
        canvas.addEventListener('pointerdown', show);
        canvas.addEventListener('pointermove', show);
        canvas.addEventListener('pointerleave', () => { canvas._hoverX = null; draw(canvas, canvas._spec); });
    }

    /** Sample y = f(x) for a theory curve */
    function curve(f, min, max, n = 240) {
        const xs = new Float64Array(n + 1), ys = new Float64Array(n + 1);
        for (let i = 0; i <= n; i++) { xs[i] = min + (max - min) * i / n; ys[i] = f(xs[i]); }
        return { xs, ys };
    }

    /** Arrow from (x0, y0) to (x1, y1) in canvas pixels */
    function arrow(ctx, x0, y0, x1, y1, color, width = 2) {
        const a = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
        const head = Math.min(4 + width * 2.4, len * 0.6);
        ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = 'butt';
        ctx.beginPath(); ctx.moveTo(x0, y0);
        ctx.lineTo(x1 - Math.cos(a) * head * 0.8, y1 - Math.sin(a) * head * 0.8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x1, y1);
        ctx.lineTo(x1 - head * Math.cos(a - 0.45), y1 - head * Math.sin(a - 0.45));
        ctx.lineTo(x1 - head * Math.cos(a + 0.45), y1 - head * Math.sin(a + 0.45));
        ctx.closePath(); ctx.fill();
    }

    /** Centred text at (x, y), in a smaller font when it would be wider than the canvas */
    function fitText(ctx, text, x, y, px = 13, weight = 600) {
        ctx.font = `${weight} ${px}px ${FONT}`; ctx.textAlign = 'center';
        const room = ctx.canvas.clientWidth - 8, wide = ctx.measureText(text).width;
        if (wide > room) ctx.font = `${weight} ${px * room / wide}px ${FONT}`;
        ctx.fillText(text, x, y);
    }

    /**
     * Text with a dark rim, readable on top of a picture. Moved sideways where it would leave the canvas (keep: false = never).
     * Returns the x of its left end; ctx.font stays set.
     */
    function label(ctx, text, x, y, { align = 'left', color = C.ink, px = 12, weight = 600, rim = C.surface, keep = true } = {}) {
        const t = say(text);
        ctx.font = `${weight} ${px}px ${FONT}`;
        const width = ctx.measureText(t).width;
        let left = x - (align === 'center' ? width / 2 : align === 'right' ? width : 0);
        if (keep) left = Math.max(3, Math.min(ctx.canvas.clientWidth - 3 - width, left));
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
        if (rim) { ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.strokeText(t, left, y); }
        ctx.fillStyle = color; ctx.fillText(t, left, y);
        return left;
    }

    /** Paint an n×n array as a grey image, letterboxed into the canvas. Returns its rectangle. */
    function image(canvas, data, n, { min = 0, max = 1, smooth = false } = {}) {
        const { ctx, w, h } = prepare(canvas);
        const off = canvas._off || (canvas._off = document.createElement('canvas'));
        if (off.width !== n) { off.width = n; off.height = n; }
        const octx = off.getContext('2d');
        const img = octx.createImageData(n, n);
        for (let i = 0; i < n * n; i++) {
            const g = Math.max(0, Math.min(255, (data[i] - min) / (max - min) * 255));
            img.data[4 * i] = img.data[4 * i + 1] = img.data[4 * i + 2] = g;
            img.data[4 * i + 3] = 255;
        }
        octx.putImageData(img, 0, 0);
        const size = Math.min(w, h), x = (w - size) / 2, y = (h - size) / 2;
        ctx.imageSmoothingEnabled = smooth;
        ctx.drawImage(off, x, y, size, size);
        return { ctx, x, y, size, w, h };
    }

    return { C, FONT, speed, draw, prepare, curve, arrow, fitText, label, image };
})();
