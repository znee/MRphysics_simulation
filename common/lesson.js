/**
 * Sliders, chips and read-outs bound to a state object. Subclasses define changed(key).
 * A control: { type: 'range'|'select'|'check'|'presets'|'button'|'readout', key, label, when?, ... }
 * when(state) = false hides the control.
 */
class Controls {
    constructor(state) {
        this.S = state;
        this.widgets = [];
    }

    buildControl(c, parent) {
        const row = document.createElement('div');
        row.className = `control control-${c.type}`;
        const id = `ctl-${c.key || c.id || Math.random().toString(36).slice(2)}`;
        const S = this.S;
        const change = value => {
            if (c.key) S[c.key] = value;
            this.changed(c.key);
        };
        if (c.type === 'range') {
            row.innerHTML = `<label for="${id}"><span>${say(c.label)}</span><output for="${id}"></output></label>
                <input type="range" id="${id}" min="${c.min}" max="${c.max}" step="${c.step}">`;
            const input = row.querySelector('input'), out = row.querySelector('output');
            input.addEventListener('input', () => change(parseFloat(input.value)));
            this.widgets.push(() => { input.value = S[c.key]; out.textContent = c.fmt ? say(c.fmt(S[c.key], S)) : S[c.key]; });
        } else if (c.type === 'select') {
            row.innerHTML = `<label for="${id}">${say(c.label)}</label><select id="${id}">${
                c.options.map(([v, t]) => `<option value="${v}">${say(t)}</option>`).join('')}</select>`;
            const sel = row.querySelector('select');
            sel.addEventListener('change', () => change(typeof S[c.key] === 'number' ? parseFloat(sel.value) : sel.value));
            this.widgets.push(() => { sel.value = S[c.key]; });
        } else if (c.type === 'check') {
            row.innerHTML = `<label><input type="checkbox" id="${id}"> <span>${say(c.label)}</span></label>`;
            const box = row.querySelector('input');
            box.addEventListener('change', () => change(box.checked));
            this.widgets.push(() => { box.checked = S[c.key]; });
        } else if (c.type === 'presets') {
            row.innerHTML = `<span class="preset-label">${say(c.label)}</span><div class="preset-row"></div>`;
            c.items.forEach(item => {
                const b = document.createElement('button');
                b.className = 'chip'; b.textContent = say(item.label);
                b.addEventListener('click', () => {
                    Object.assign(S, item.set);
                    this.changed(c.id || 'preset');
                });
                row.lastElementChild.appendChild(b);
                this.widgets.push(() => {
                    const on = Object.keys(item.set).every(k => S[k] === item.set[k]);
                    b.classList.toggle('active', on);
                    b.setAttribute('aria-pressed', on);
                });
            });
        } else if (c.type === 'button') {
            row.innerHTML = `<button class="btn">${say(c.label)}</button>`;
            row.firstElementChild.addEventListener('click', () => { c.action(S); this.changed(c.id); });
        } else if (c.type === 'readout') {
            row.setAttribute('role', 'note');
            this.widgets.push(() => { const t = say(c.html(S)); if (row._t !== t) { row.innerHTML = t; row._t = t; } });
        }
        if (c.when) this.widgets.push(() => { row.hidden = !c.when(S); });
        parent.appendChild(row);
    }

    /** Bring every control and read-out in line with the state */
    refresh() { this.widgets.forEach(f => f()); }
}

/**
 * Shared lesson shell for the step-by-step pages (Parts 1, 2, 3, 4.1 and 6).
 *
 * Each step asks one question, lets the reader predict, then run or explore with
 * one or two controls. Everything else sits in "More controls" / "Explain more".
 *
 * A step: {
 *   id, nav, question, lead, explain (HTML),
 *   predict: { q, options, answer, feedback },
 *   controls: [], advanced: [],
 *   views: [panel], plots: [panel]     panel = { id, title, sub?, cls? } → one canvas each
 *   upright: true                      the views are upright pictures: the plots stand beside them, so that both get the full height
 *   tall: true                         more height for the views than for the plots
 *   portrait: true                     one upright picture (cls narrow) takes the full height at the right, a wide view and the plots stand beside it
 *   run (button label) + duration (ms) only for steps that play over time,
 *   atEnd: true                        before the run the panels show its end (runState 'idle'), and the scrubber stands there
 *   live: [key]                        controls that show the end of the run when they are moved before it
 *   setup(lesson)                      called once when the step opens
 *   draw(u, lesson) → caption | [caption, time]     u = progress 0..1
 *   extra (listed after the numbered steps), link: { label, href } (last step)
 * }
 * draw() must depend only on u and the state. That is what lets a reader pause,
 * scrub, or move a slider mid-run without the picture and the curves drifting apart.
 *
 * With fresh: true a step always opens with the first values of the state, and Reset returns to them.
 *
 * All text is written in English and translated here (see i18n.js). Only text with a
 * value in the middle needs a tag: say`Tone of ${f} Hz`.
 */
class Lesson extends Controls {
    constructor({ steps, state, onChange, fresh = false }) {
        super(state);
        this.steps = steps;
        this.S.speed = this.S.speed || 1;
        this.first = fresh ? { ...state } : null;
        this.onChange = onChange;
        this.answers = {};
        this.canvas = {};
        this.u = 0;
        this.runState = 'idle';
        this.numbered = steps.filter(s => !s.extra).length;
        document.getElementById('workspace').innerHTML = `
            <aside class="lesson" id="lesson" aria-label="${say('Current step')}"></aside>
            <section class="stage" aria-label="${say('Simulation')}">
                <div class="views" id="views"></div>
                <div class="caption">
                    <p id="caption-text" role="status"></p>
                    <div class="scrub"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="${say('Position in the animation')}"><span id="caption-time"></span></div>
                </div>
                <div class="plots" id="plots"></div>
            </section>`;
        this.root = document.getElementById('lesson');
        this.scrub = document.getElementById('scrub');
        this.scrub.addEventListener('input', () => {
            this.u = this.scrub.value / 1000;
            this.setRunState(this.u >= 1 ? 'done' : this.u > 0 || this.step.atEnd ? 'paused' : 'idle');
            this.redraw();
        });
        this.buildStepper();
        window.addEventListener('hashchange', () => this.go(this.indexFromHash(), false));
        window.addEventListener('resize', () => this.redraw());
        if (document.fonts) document.fonts.ready.then(() => this.redraw());
        this.go(this.indexFromHash(), false);
    }

    indexFromHash() {
        const i = parseInt(location.hash.slice(1), 10) - 1;
        return this.steps[i] ? i : 0;
    }

    buildStepper() {
        const nav = document.getElementById('stepper');
        nav.setAttribute('aria-label', say('Lesson steps'));
        this.steps.forEach((step, i) => {
            const b = document.createElement('button'), name = say(step.nav);
            b.className = 'step-btn' + (step.extra ? ' extra' : '');
            b.dataset.step = step.id;
            b.innerHTML = `<span class="step-num">${step.extra ? '+' : i + 1}</span><span class="step-name">${name}</span>`;
            b.setAttribute('aria-label', step.extra ? say`Advanced: ${name}` : say`Step ${i + 1}: ${name}`);
            b.addEventListener('click', () => this.go(i));
            nav.appendChild(b);
        });
        this.nav = nav;
    }

    go(i, updateHash = true) {
        cancelAnimationFrame(this.frame);
        this.index = i;
        this.step = this.steps[i];
        if (updateHash) {
            history.replaceState(null, '', `#${i + 1}`);
            window.scrollTo(0, 0);       // on a phone the Next button sits at the bottom
        }
        [...this.nav.children].forEach((b, j) => {
            b.classList.toggle('active', j === i);
            if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        });
        this.restore();
        this.renderPanel();
        this.renderStage();
        this.u = 0;
        this.setRunState('idle');
        if (this.step.setup) this.step.setup(this);
        this.redraw();
    }

    /** The first values again, only the playback speed stays */
    restore() {
        if (this.first) Object.assign(this.S, this.first, { speed: this.S.speed });
    }

    /** Has the reader changed a value that Reset would restore? */
    touched() { return !!this.first && Object.keys(this.first).some(k => k !== 'speed' && this.first[k] !== this.S[k]); }

    // ---------- Stage ----------

    renderStage() {
        this.canvas = {};
        const fill = (id, panels = []) => {
            const box = document.getElementById(id);
            box.hidden = !panels.length;
            box.innerHTML = panels.map(p => `
                <div class="panel ${p.cls || ''}">
                    <h3>${say(p.title)}${p.sub ? ` <small>${say(p.sub)}</small>` : ''}</h3>
                    <div class="canvas-box"><canvas id="cv-${p.id}" role="img" aria-label="${say(p.title).replace(/<[^>]*>/g, '')}"></canvas></div>
                </div>`).join('');
            panels.forEach(p => { this.canvas[p.id] = document.getElementById(`cv-${p.id}`); });
        };
        fill('views', this.step.views);
        fill('plots', this.step.plots);
        document.getElementById('views').classList.toggle('stack-mobile', (this.step.views || []).length > 1);
        ['upright', 'tall', 'portrait'].forEach(k => document.querySelector('.stage').classList.toggle(k, !!this.step[k]));
        document.querySelector('.scrub').hidden = !this.step.run;
    }

    /** Draw the current step at the current progress and refresh the read-outs */
    redraw() {
        if (!document.getElementById('workspace').offsetWidth) return;       // hidden page: a resize event follows when it is shown
        const box = document.querySelector('.caption'), before = box.offsetHeight;
        const out = this.step.draw(this.u, this);
        const [text, time] = Array.isArray(out) ? out : [out, ''];
        this.caption(say(text || ''), say(time));
        if (box.offsetHeight !== before) this.step.draw(this.u, this);     // the panels changed size with the caption
        this.scrub.value = this.step.atEnd && this.runState === 'idle' ? 1000 : Math.round(this.u * 1000);
        document.getElementById('btn-reset').disabled = this.runState === 'idle' && !this.touched();
        this.refresh();
    }

    caption(text, time = '') {
        const t = document.getElementById('caption-text');
        if (t.dataset.text !== text) { t.dataset.text = text; t.innerHTML = I18N.bind(text); }
        document.getElementById('caption-time').textContent = time;
    }

    // ---------- Playback ----------

    run() {
        this.u = 0;
        this.play();
        // On a phone the picture can sit below the button
        const views = document.getElementById('views');
        if (views.getBoundingClientRect().top > innerHeight * 0.4) views.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    play() {
        cancelAnimationFrame(this.frame);
        this.setRunState('running');
        let last = performance.now();
        const tick = now => {
            this.u = Math.min(1, this.u + clamp(now - last, 0, 100) * this.S.speed / this.step.duration);
            last = now;
            this.redraw();
            if (this.u >= 1) this.setRunState('done');
            else this.frame = requestAnimationFrame(tick);
        };
        this.frame = requestAnimationFrame(tick);
    }

    togglePause() {
        if (this.runState === 'running') this.setRunState('paused');
        else if (this.runState === 'paused') this.play();
    }

    reset() {
        this.restore();
        this.u = 0;
        this.setRunState('idle');
        this.redraw();
    }

    /** 'idle' | 'running' | 'paused' | 'done' */
    setRunState(state) {
        if (state !== 'running') cancelAnimationFrame(this.frame);
        this.runState = state;
        const run = document.getElementById('btn-run');
        const pause = document.getElementById('btn-pause');
        const reset = document.getElementById('btn-reset');
        run.textContent = state === 'idle' ? `▶ ${say(this.step.run)}` : `↻ ${say('Run again')}`;
        pause.textContent = say(state === 'paused' ? 'Resume' : 'Pause');
        pause.disabled = state === 'idle' || state === 'done';
        reset.disabled = state === 'idle';
        if (state === 'idle') { run.style.minHeight = ''; run.style.minHeight = `${run.offsetHeight}px`; }       // "Run again" may be a line shorter: the controls below stay in place
    }

    // ---------- Side panel ----------

    renderPanel() {
        const s = this.step;
        const advanced = [...(s.advanced || [])];
        if (s.run) advanced.push({ type: 'range', key: 'speed', label: 'Playback speed', min: 0.25, max: 3, step: 0.25, fmt: v => `${v}×` });
        this.widgets = [];
        this.root.innerHTML = `
            <section class="card question-card">
                <p class="kicker">${s.extra ? say('Advanced') : say`Step ${this.index + 1} of ${this.numbered}`}</p>
                <h2 tabindex="-1">${say(s.question)}</h2>
                <p class="lead">${I18N.bind(say(s.lead))}</p>
            </section>
            <section class="card predict-card" ${s.predict ? '' : 'hidden'}>
                <h3>${say('Predict first')}</h3>
                <p class="predict-q">${s.predict ? I18N.bind(say(s.predict.q)) : ''}</p>
                <div class="predict-options"></div>
                <p class="predict-feedback" role="status"></p>
            </section>
            <section class="card run-card" ${s.run ? '' : 'hidden'}>
                <button class="btn primary" id="btn-run"></button>
                <div class="transport">
                    <button class="btn" id="btn-pause"></button>
                    <button class="btn" id="btn-reset">${say('Reset')}</button>
                </div>
            </section>
            <section class="card control-card" ${(s.controls || []).length ? '' : 'hidden'}></section>
            <section class="more">
                <details class="card" ${advanced.length ? '' : 'hidden'}><summary>${say('More controls')}</summary><div class="adv"></div></details>
                <details class="card" ${s.explain ? '' : 'hidden'}><summary>${say('Explain more')}</summary><div class="explain">${I18N.lang === 'en' ? I18N.bind(s.explain || '') : s.explain || ''}</div></details>
                <div class="step-nav"></div>
                <p class="credit">Jinhee Jang, MD, PhD<br>Department of Radiology, Seoul St. Mary's Hospital</p>
            </section>`;

        I18N.page(this.root.querySelector('.explain'));
        if (s.predict) this.buildPrediction(s);
        (s.controls || []).forEach(c => this.buildControl(c, this.root.querySelector('.control-card')));
        advanced.forEach(c => this.buildControl(c, this.root.querySelector('.adv')));

        this.root.querySelector('#btn-run').addEventListener('click', () => this.run());
        this.root.querySelector('#btn-pause').addEventListener('click', () => this.togglePause());
        this.root.querySelector('#btn-reset').addEventListener('click', () => this.reset());

        const nav = this.root.querySelector('.step-nav');
        const turn = i => { this.go(i); this.root.querySelector('h2').focus({ preventScroll: true }); };      // the button is gone: go on reading at the new question
        const link = s.link || (s.extra && this.steps[this.numbered - 1].link);
        if (this.index > 0) nav.appendChild(this.navButton(`← ${say('Back')}`, () => turn(this.index - 1)));
        if (link) {
            const a = document.createElement('a');
            a.className = 'btn next'; a.href = link.href; a.textContent = say(link.label);
            nav.appendChild(a);
        } else if (this.steps[this.index + 1] && !s.extra) {
            const n = this.navButton(say`Next: ${say(this.steps[this.index + 1].nav)} →`, () => turn(this.index + 1));
            n.classList.add('next');
            nav.appendChild(n);
        }
        this.root.scrollTop = 0;
    }

    navButton(text, fn) {
        const b = document.createElement('button');
        b.className = 'btn'; b.textContent = text;
        b.addEventListener('click', fn);
        return b;
    }

    buildPrediction(s) {
        const box = this.root.querySelector('.predict-options');
        const feedback = this.root.querySelector('.predict-feedback');
        const show = () => {
            const pick = this.answers[s.id];
            if (pick == null) return;
            [...box.children].forEach((b, i) => {
                b.classList.toggle('right', i === s.predict.answer);
                b.classList.toggle('wrong', i === pick && pick !== s.predict.answer);
                b.setAttribute('aria-pressed', i === pick);
            });
            feedback.innerHTML = `<strong>${pick === s.predict.answer ? `✓ ${say('Yes.')}` : `✗ ${say('Not quite.')}`}</strong> ${I18N.bind(say(s.predict.feedback))}`;
        };
        s.predict.options.forEach((text, i) => {
            const b = document.createElement('button');
            b.className = 'option'; b.textContent = say(text);
            b.addEventListener('click', () => { this.answers[s.id] = i; show(); this.showControls(); });
            box.appendChild(b);
        });
        show();
    }

    /** The feedback pushes the controls down: scroll until they are in view, but keep the prediction there */
    showControls() {
        const box = this.root, card = box.querySelector('.control-card'), top = box.getBoundingClientRect().top;
        if (!box.clientHeight || card.hidden) return;                   // on a phone the whole page scrolls
        const below = card.getBoundingClientRect().bottom - top - box.clientHeight;
        if (below > 0) box.scrollTop += Math.min(below, box.querySelector('.predict-card').getBoundingClientRect().top - top);
    }

    changed(key) {
        if (this.runState === 'idle' && (this.step.live || []).includes(key)) { this.u = 1; this.setRunState('done'); }
        if (this.onChange) this.onChange(key, this);
        if (this.step.change) this.step.change(key, this);
        this.redraw();
    }
}

/** Shared helpers */
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
/** Progress inside a sub-interval of the animation */
const phase = (u, a, b) => clamp((u - a) / (b - a));
const DEG = Math.PI / 180;
