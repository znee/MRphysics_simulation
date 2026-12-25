/**
 * Magnetization drawn in 3D on a plain canvas: B0 points up (+z), M is a thick
 * white arrow, individual spin groups stay faint. Drag to rotate; linked views turn together.
 * Coordinates are right-handed, in units of M0; the coil sits on the +x side.
 */
class SpinView {
    constructor(canvas, view = '3d') {
        this.canvas = canvas;
        this.setView(view);
        this.linked = [this];
        let last = null;
        canvas.style.touchAction = 'pan-y';
        canvas.addEventListener('pointerdown', e => {
            if (this.view === 'top') return;
            last = [e.clientX, e.clientY];
            canvas.setPointerCapture(e.pointerId);
        });
        canvas.addEventListener('pointermove', e => {
            if (!last) return;
            const az = this.az - (e.clientX - last[0]) * 0.01, el = Math.max(0, Math.min(1.5, this.el + (e.clientY - last[1]) * 0.01));
            last = [e.clientX, e.clientY];
            this.linked.forEach(v => { v.az = az; v.el = el; if (v.scene) v.draw(v.scene); });
        });
        const end = () => { last = null; };
        canvas.addEventListener('pointerup', end);
        canvas.addEventListener('pointercancel', end);
    }

    /** Views of the same scene keep one viewing direction: dragging one turns them all */
    static link(...views) { views.forEach(v => { v.linked = views; }); }

    setView(view) {
        this.view = view;
        this.az = view === 'top' ? 0 : -0.6;    // rotation about z
        this.el = view === 'top' ? Math.PI / 2 : 0.38;
    }

    /** World → screen. Depth grows toward the viewer. */
    project([x, y, z]) {
        const ca = Math.cos(this.az), sa = Math.sin(this.az);
        const u = x * ca + y * -sa, v = x * sa + y * ca;
        const se = Math.sin(this.el), ce = Math.cos(this.el);
        return { x: this.cx + u * this.r, y: this.cy - (z * ce + v * se) * this.r, d: z * se - v * ce };
    }

    /**
     * scene: { M: [x,y,z], Mlabel, spins: [{ v: [x,y,z], color }], trail: [[x,y,z]...],
     *          sum: text under a top view, B0, B1: [x,y,z], coil: voltage (-1..1) | undefined, axes: 'lab'|'rot'|'none', field: [x,y,z],
     *          turn: angle of the turntable (a disc with the axes x′, y′), trailColor, Mcolor, tall: room for a long M,
     *          besideCoil: same size as a view with a coil, time: text in the corner }
     */
    draw(scene) {
        this.scene = scene;
        const { ctx, w, h } = Plot.prepare(this.canvas);
        const C = Plot.C, top = this.view === 'top';
        this.ctx = ctx;
        const wide = (scene.coil !== undefined || scene.besideCoil) && !top;
        // Linked views share one size and one height above the lower edge, even if a longer title makes one canvas shorter
        const low = Math.min(...this.linked.map(v => v.canvas.clientHeight)), narrow = Math.min(...this.linked.map(v => v.canvas.clientWidth));
        this.r = Math.min(low * (top ? 0.38 : 0.36), narrow * (wide ? 0.25 : top ? 0.4 : 0.32));
        this.cx = w / 2;
        this.cy = h - low * (top ? 0.51 : 0.44);
        if (scene.tall) { this.r = Math.min(h * 0.3, w * 0.32); this.cy = h * 0.66; }
        this.fs = Math.max(11, Math.min(14, this.r * 0.11));

        this.drawFrame(scene);
        if (scene.coil !== undefined && !top) this.drawCoil(scene.coil);
        if (scene.time) this.text(scene.time, w - 6, this.fs, C.muted, 'right', 500);

        const O = this.project([0, 0, 0]);
        (scene.spins || []).map(s => ({ s, p: this.project(s.v) })).sort((a, b) => a.p.d - b.p.d).forEach(({ s, p }) => {
            ctx.globalAlpha = s.alpha ?? 0.5;
            if (s.arrow) Plot.arrow(ctx, O.x, O.y, p.x, p.y, s.color, s.width || 2);
            else {
                ctx.strokeStyle = s.color; ctx.lineWidth = s.width || 1.2;
                ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(p.x, p.y); ctx.stroke();
                ctx.fillStyle = s.color;
                ctx.beginPath(); ctx.arc(p.x, p.y, 1 + (s.width || 1.2), 0, 2 * Math.PI); ctx.fill();
            }
            ctx.globalAlpha = 1;
        });

        if (scene.trail && scene.trail.length > 1) {
            ctx.strokeStyle = scene.trailColor || C.muted; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.75;
            ctx.beginPath();
            scene.trail.forEach((p, i) => { const q = this.project(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); });
            ctx.stroke(); ctx.globalAlpha = 1;
        }
        if (scene.B1) this.vector(scene.B1, C.orange, 3, scene.B1label || 'B₁ (RF)');
        if (scene.sum) this.text(scene.sum, this.cx, this.cy + this.r + this.fs * 1.1, C.ink, 'center');
        if (scene.M) {
            const len = Math.hypot(...scene.M);
            if (len > 0.03) this.vector(scene.M, scene.Mcolor || '#ffffff', 6, scene.Mlabel ?? 'M');
            else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(O.x, O.y, 5, 0, 2 * Math.PI); ctx.fill(); if (scene.Mlabel !== '') this.text(scene.Mlabel ?? 'M ≈ 0', O.x + 12, O.y + 14, C.ink); }
        }
        if (scene.field) this.vector(scene.field, C.violet, 3, 'B_eff', scene.M);
    }

    /** Arrow with its name beyond the tip, or beside it when the tip of `other` is close */
    vector(v, color, width, label, other) {
        const O = this.project([0, 0, 0]), p = this.project(v);
        if (width > 5) Plot.arrow(this.ctx, O.x, O.y, p.x, p.y, Plot.C.surface, width + 3);     // dark rim
        Plot.arrow(this.ctx, O.x, O.y, p.x, p.y, color, width);
        if (!label) return;
        const m = other && this.project(other);
        if (m && Math.hypot(m.x - p.x, m.y - p.y) < 40) {
            const len = Math.hypot(m.x - O.x, m.y - O.y) || 1, nx = -(m.y - O.y) / len, ny = (m.x - O.x) / len;
            const side = (p.x - m.x) * nx + (p.y - m.y) * ny < 0 ? -1 : 1;
            this.text(label, p.x + side * nx * 14, p.y + side * ny * 14, Plot.C.ink, side * nx < 0 ? 'right' : 'left');
            return;
        }
        const a = Math.atan2(p.y - O.y, p.x - O.x), k = 14;
        this.text(label, p.x + Math.cos(a) * k, p.y + Math.sin(a) * k, Plot.C.ink, Math.cos(a) < -0.3 ? 'right' : Math.cos(a) > 0.3 ? 'left' : 'center');
    }

    text(t, x, y, color, align = 'left', weight = 600) {
        const { ctx } = this;
        t = say(t);
        ctx.font = `${weight} ${this.fs}px ${Plot.FONT}`;
        ctx.textAlign = align; ctx.textBaseline = 'middle';
        ctx.lineWidth = 4; ctx.strokeStyle = Plot.C.surface; ctx.lineJoin = 'round';
        ctx.strokeText(t, x, y);
        ctx.fillStyle = color; ctx.fillText(t, x, y);
    }

    ring(fn, color, width = 1) {
        const { ctx } = this;
        ctx.strokeStyle = color; ctx.lineWidth = width;
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
            const p = this.project(fn(i / 72 * 2 * Math.PI));
            if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y);
        }
        ctx.stroke();
    }

    drawFrame(scene) {
        const { ctx } = this, C = Plot.C;
        ctx.fillStyle = 'rgba(51, 140, 237, 0.05)';
        ctx.beginPath(); ctx.arc(this.cx, this.cy, this.r, 0, 2 * Math.PI); ctx.fill();
        if (scene.turn !== undefined) this.turntable(scene.turn);
        this.ring(a => [Math.cos(a), Math.sin(a), 0], this.view === 'top' ? C.muted : C.axis);
        if (this.view !== 'top') { ctx.strokeStyle = C.grid; ctx.beginPath(); ctx.arc(this.cx, this.cy, this.r, 0, 2 * Math.PI); ctx.stroke(); }

        const prime = scene.axes === 'rot' ? '′' : '';
        const axis = (v, name) => {
            if (scene.axes === 'none' || (scene.turn !== undefined && name !== 'z')) return;
            const a = this.project(v.map(c => -c * 0.0)), b = this.project(v.map(c => c * 1.12));
            ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            const t = this.project(v.map(c => c * 1.22));
            this.text(name, t.x - (name === 'z' ? 14 : 0), t.y, C.muted, 'center', 500);     // M often points along z
        };
        axis([1, 0, 0], 'x' + prime); axis([0, 1, 0], 'y' + prime);
        if (this.view !== 'top') axis([0, 0, 1], 'z');

        if (scene.B0 && this.view !== 'top') {
            const x = this.cx - this.r * 1.35, y0 = this.cy + this.r * 0.75, y1 = this.cy - this.r * 0.9;
            Plot.arrow(ctx, x, y0, x, y1, C.blue, 5);
            this.text('B₀', x - 10, y1 + 8, C.ink, 'right');
        }
    }

    /** The rotating frame as a disc with its axes x′ and y′ */
    turntable(angle) {
        const { ctx } = this, C = Plot.C, O = this.project([0, 0, 0]);
        ctx.globalAlpha = 0.13; ctx.fillStyle = C.muted; ctx.beginPath();
        for (let i = 0; i < 72; i++) { const p = this.project([Math.cos(i / 36 * Math.PI), Math.sin(i / 36 * Math.PI), 0]); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }
        ctx.fill(); ctx.globalAlpha = 1;
        const c = Math.cos(angle), s = Math.sin(angle);
        [[[c, s, 0], 'x′'], [[-s, c, 0], 'y′']].forEach(([v, name]) => {
            const p = this.project(v);
            ctx.strokeStyle = C.muted; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(p.x, p.y); ctx.stroke();
            const len = Math.hypot(p.x - O.x, p.y - O.y) || 1;      // beside the end of the axis: M often lies along it
            this.text(name, p.x - (p.y - O.y) / len * 18, p.y + (p.x - O.x) / len * 18, C.muted, 'center', 500);
        });
    }

    /** Receive coil on the +x side; it glows with the induced voltage */
    drawCoil(v) {
        const { ctx } = this, C = Plot.C, hot = Math.min(1, Math.abs(v));
        const coil = k => a => [1.45 + k * 0.05, 0.42 * Math.cos(a), 0.42 * Math.sin(a)];
        if (hot > 0.02) { ctx.shadowColor = C.yellow; ctx.shadowBlur = 24 * hot; }
        for (let k = 0; k < 4; k++) this.ring(coil(k), hot > 0.02 ? C.yellow : C.muted, 2.5);
        ctx.shadowBlur = 0;
        const p = this.project([1.6, 0, -0.62]);
        this.text('Receive coil', p.x, p.y + 6, C.ink, 'center');
    }
}
