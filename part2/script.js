/**
 * MR Physics Simulation Logic
 */

// Shortest TI (ms) = TI slider minimum; IR timing needs TR ≥ TI + TE
const IR_MIN_TI = 10;

class MRPhysics {
    constructor() {
        // Fixed Tissues for Brain Schematic
        // t1/t2 are the 1.5 T reference values (ms). T1 lengthens with field, approximately as a
        // power law T1(B0) = T1(1.5 T)·(B0/1.5)^t1Exp (WM/GM b ≈ 0.38, after Rooney et al., MRM 2007;
        // fat ≈ 0.2; CSF ≈ 0). T2 is treated as field-independent (simplification).
        this.tissues = [
            { id: 'fat', name: 'Fat', t1: 250, t1Exp: 0.2, t2: 60, pd: 0.9, color: '#fbbf24', regionId: 'region-fat' },
            { id: 'gm', name: 'Gray Matter', t1: 950, t1Exp: 0.38, t2: 100, pd: 0.8, color: '#94a3b8', regionId: 'region-gm' },
            { id: 'wm', name: 'White Matter', t1: 600, t1Exp: 0.38, t2: 80, pd: 0.7, color: '#e2e8f0', regionId: 'region-wm' },
            { id: 'csf', name: 'CSF', t1: 4500, t1Exp: 0, t2: 2200, pd: 1.0, color: '#38bdf8', regionId: 'region-csf' }
        ];

        // Static-field (inhomogeneity) dephasing R2' at 1.5 T. 5 s^-1 gives brain-like T2*
        // (WM ≈ 57 ms, GM ≈ 67 ms at 1.5 T). R2' scales ∝ B0.
        this.defaultR2prime = 5;

        this.params = {
            sequence: 'SE',
            b0: 1.5,
            r2prime: this.defaultR2prime, // s^-1, referenced to 1.5 T (R2' = 2π·Δf)
            tr: 500,    // ms
            te: 20,     // ms
            ti: 0,      // ms (for IR)
            fa: 90      // degrees (for GRE/SE)
        };

        this.charts = {};

        // Phase Wheel State
        this.phaseWheelFrame = 0;
        this.phaseWheelPlaying = false;
        this.phaseWheelInterval = null;

        // Chart State
        this.showSigned = false;

        // Brain segmentation data
        this.brainSegData = null;
        this.canvasSize = 512;
    }

    init() {
        this.initUI();
        this.initCharts();
        this.initMechanicsVisualizations();
        this.renderParams();
        this.loadBrainSegmentation();

        // Help button
        document.getElementById('helpBtn').addEventListener('click', () => {
            document.getElementById('helpModal').style.display = 'flex';
        });

        document.getElementById('closeModal').addEventListener('click', () => {
            document.getElementById('helpModal').style.display = 'none';
        });
    }

    loadBrainSegmentation() {
        // Load the brain segmentation image
        const img = new Image();
        img.onload = () => {
            // Extract pixel data from segmentation at original size
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = this.canvasSize;
            tempCanvas.height = this.canvasSize;
            const tempCtx = tempCanvas.getContext('2d');
            tempCtx.imageSmoothingEnabled = false;
            tempCtx.drawImage(img, 0, 0, this.canvasSize, this.canvasSize);

            const imageData = tempCtx.getImageData(0, 0, this.canvasSize, this.canvasSize);
            this.brainSegData = new Uint8Array(this.canvasSize * this.canvasSize);

            // Extract tissue labels from red channel
            // The PNG stores grayscale values - need to map to discrete labels
            // First, collect all unique values to understand the encoding
            const uniqueValues = new Set();
            for (let i = 0; i < this.canvasSize * this.canvasSize; i++) {
                uniqueValues.add(imageData.data[i * 4]);
            }
            console.log('Unique pixel values in segmentation:', Array.from(uniqueValues).sort((a,b) => a-b));

            // Map raw grayscale values to tissue labels
            // Expected: 0=background, distinct values for CSF, GM, WM, Fat
            const sortedValues = Array.from(uniqueValues).sort((a, b) => a - b);
            const valueToLabel = {};
            sortedValues.forEach((val, idx) => {
                valueToLabel[val] = Math.min(idx, 4); // Map to 0-4
            });
            console.log('Value to label mapping:', valueToLabel);

            for (let i = 0; i < this.brainSegData.length; i++) {
                const rawValue = imageData.data[i * 4]; // Red channel
                // Map the raw grayscale value to a tissue label
                this.brainSegData[i] = valueToLabel[rawValue] !== undefined ? valueToLabel[rawValue] : 0;
            }

            console.log('Brain segmentation loaded');
            this.updateSimulation();
        };
        img.onerror = () => {
            console.error('Failed to load brain segmentation');
            this.updateSimulation();
        };
        img.src = brainSegBase64;
    }

    initUI() {
        // Tab Navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetTab = e.target.getAttribute('data-tab');

                // Update active tab button
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                // Update active tab content
                document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
                document.getElementById(`tab-${targetTab}`).classList.add('active');
            });
        });

        // Presets
        document.getElementById('preset-t1').addEventListener('click', () => this.applyPreset('T1'));
        document.getElementById('preset-t2').addEventListener('click', () => this.applyPreset('T2'));
        document.getElementById('preset-pd').addEventListener('click', () => this.applyPreset('PD'));
        document.getElementById('preset-t2star').addEventListener('click', () => this.applyPreset('T2*'));
        document.getElementById('preset-flair').addEventListener('click', () => this.applyPreset('FLAIR'));
        document.getElementById('preset-stir').addEventListener('click', () => this.applyPreset('STIR'));

        // Sequence Selector
        document.getElementById('sequenceType').addEventListener('change', (e) => {
            this.clearPreset();
            this.params.sequence = e.target.value;
            this.renderParams();
            this.updateSimulation();
            this.updateInhomogeneityVisibility();
        });

        // B0 Slider with frequency update
        const b0Slider = document.getElementById('b0Field');
        b0Slider.addEventListener('input', (e) => {
            this.params.b0 = parseFloat(e.target.value);
            if (document.getElementById('preset-stir').classList.contains('active')) this.clearPreset();   // its TI nulls fat at one field only
            document.getElementById('b0Value').textContent = `${this.params.b0} T`;
            this.updateB0Frequency();
            this.updateSimulation();
        });
        // Initialize frequency display
        this.updateB0Frequency();

        // Inhomogeneity Slider (R2' in s^-1, referenced to 1.5 T)
        const inhoSlider = document.getElementById('inhomogeneity');
        inhoSlider.value = this.params.r2prime;
        inhoSlider.addEventListener('input', (e) => {
            this.params.r2prime = parseFloat(e.target.value);
            this.clearPreset();
            document.getElementById('inhomogeneityValue').textContent = `${this.params.r2prime} s⁻¹`;
            this.updateSimulation();
        });

        // Help Modal
        const modal = document.getElementById('helpModal');
        const btn = document.getElementById('helpBtn');
        const span = document.getElementsByClassName('close-modal')[0];

        btn.onclick = () => modal.style.display = 'block';
        span.onclick = () => modal.style.display = 'none';
        window.onclick = (event) => {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }

        // Signed Signal Toggle
        const signedToggle = document.getElementById('signedSignalToggle');
        if (signedToggle) {
            signedToggle.addEventListener('change', (e) => {
                this.showSigned = e.target.checked;
                this.updateContrastCharts();
            });
        }

        this.renderParams();
    }

    applyPreset(type) {
        // R2' is a tissue/field property, so every preset restores the realistic default.
        // Only GRE is affected by it: the 180° refocusing pulse of SE/IR-SE cancels R2'.
        this.params.r2prime = this.defaultR2prime;

        if (type === 'T1') {
            this.params.sequence = 'SE';
            this.params.tr = 500;
            this.params.te = 20;
        } else if (type === 'T2') {
            this.params.sequence = 'SE';
            this.params.tr = 3000;
            this.params.te = 100;
        } else if (type === 'PD') {
            this.params.sequence = 'SE';
            this.params.tr = 4000;
            this.params.te = 15;
        } else if (type === 'T2*') {
            this.params.sequence = 'GRE';
            this.params.tr = 500;
            this.params.te = 20;
            this.params.fa = 20; // Low flip angle for GRE T2*
            // Default R2' = 5 s^-1 → T2* ≈ 57 ms (WM), 67 ms (GM) at 1.5 T: realistic brain values
        } else if (type === 'FLAIR') {
            this.params.sequence = 'IR';
            this.params.tr = 9000;
            this.params.te = 100;
            // CSF nulling with finite TR: TI = T1·ln[2/(1 + e^(-TR/T1))]
            // = 4500·ln[2/(1 + e^-2)] ≈ 2550 ms (T1·ln2 = 3120 ms only holds for TR ≫ T1)
            this.params.ti = 2550;
            this.params.fa = 90; // Standard readout
        } else if (type === 'STIR') {
            this.params.sequence = 'IR';
            this.params.tr = 4000;
            this.params.te = 50;
            // Null fat at the current B0 (fat T1 lengthens with field): 170 ms at 1.5 T, 200 ms at 3 T
            this.params.ti = this.getNullTI('fat', this.params.tr);
            this.params.fa = 90; // Standard readout
        }

        // Update UI - highlight active preset
        this.clearPreset();
        const presetMap = { 'T1': 'preset-t1', 'T2': 'preset-t2', 'PD': 'preset-pd', 'T2*': 'preset-t2star', 'FLAIR': 'preset-flair', 'STIR': 'preset-stir' };
        const activeBtn = document.getElementById(presetMap[type]);
        if (activeBtn) {
            activeBtn.classList.add('active');
            // Add pulse animation
            activeBtn.style.animation = 'pulse 0.3s ease-out';
            setTimeout(() => activeBtn.style.animation = '', 300);
        }

        document.getElementById('sequenceType').value = this.params.sequence;

        // Update sliders if they exist (need to re-render params first to create elements)
        this.renderParams();

        // Always sync inhomogeneity slider with current params
        const inhoSlider = document.getElementById('inhomogeneity');
        if (inhoSlider) {
            inhoSlider.value = this.params.r2prime;
            document.getElementById('inhomogeneityValue').textContent = `${this.params.r2prime} s⁻¹`;
        }

        this.updateSimulation();
        this.updateInhomogeneityVisibility();
    }

    updateInhomogeneityVisibility() {
        const inhoCtrl = document.getElementById('inhomogeneity-control');
        if (this.params.sequence === 'GRE') {
            inhoCtrl.style.display = 'block';
        } else {
            inhoCtrl.style.display = 'none';
        }
    }

    updateB0Frequency() {
        // Larmor frequency: f = gamma * B0
        // gamma for 1H = 42.576 MHz/T
        const gamma = 42.576;
        const freq = (gamma * this.params.b0).toFixed(2);
        const freqEl = document.getElementById('b0Freq');
        if (freqEl) {
            freqEl.textContent = `${freq} MHz`;
        }
    }

    renderParams() {
        const container = document.getElementById('params-container');
        container.innerHTML = '';

        const createInput = (id, label, value, min, max, step) => {
            const div = document.createElement('div');
            div.innerHTML = `
                <label for="${id}">${say(label)}</label>
                <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
                <span id="${id}-val">${value}</span>
            `;
            const input = div.querySelector('input');
            input.addEventListener('input', (e) => {
                let newValue = parseFloat(e.target.value);

                // Safeguard (IR): the echo at TI + TE must come before the next inversion → TI ≤ TR − TE
                if (id === 'ti' && newValue > this.getMaxTI()) {
                    newValue = this.getMaxTI();
                    e.target.value = newValue;
                }
                // ...and even the shortest TI must fit: TR ≥ TI_min + TE
                if (this.params.sequence === 'IR') {
                    if (id === 'tr' && newValue < this.getMinTR()) {
                        newValue = this.getMinTR();
                        e.target.value = newValue;
                    } else if (id === 'te' && newValue > this.params.tr - IR_MIN_TI) {
                        newValue = this.params.tr - IR_MIN_TI;
                        e.target.value = newValue;
                    }
                }

                this.params[id] = newValue;
                this.clearPreset();
                div.querySelector('span').textContent = newValue;

                // Also check when TR or TE changes - pull TI back if needed
                if (id === 'tr' || id === 'te') this.clampTI();

                this.updateSimulation();
            });
            return div;
        };

        // IR needs room for the shortest TI before the echo (e.g. after switching from SE with TE > TR)
        if (this.params.sequence === 'IR') this.params.tr = Math.max(this.params.tr, this.getMinTR());

        // TR and TE are common
        container.appendChild(createInput('tr', 'TR (ms)', this.params.tr, 10, 12000, 10));
        container.appendChild(createInput('te', 'TE (ms)', this.params.te, 1, 300, 1));

        if (this.params.sequence === 'IR') {
            // Extended TI range to 4000ms to support FLAIR (CSF nulling ~2550-3100ms depending on TR)
            this.params.ti = Math.min(this.params.ti || 150, this.getMaxTI());
            container.appendChild(createInput('ti', 'TI (ms)', this.params.ti, IR_MIN_TI, 4000, 10));
        }

        // FA only applies to GRE and IR (SE uses fixed 90°/180° pulses)
        if (this.params.sequence === 'GRE' || this.params.sequence === 'IR') {
            container.appendChild(createInput('fa', 'Flip Angle (°)', this.params.fa || 90, 1, 180, 1));
            this.params.fa = this.params.fa || 90;
        }
    }

    // Longest valid TI (IR): excitation at TI, echo at TI + TE, all before the next inversion at TR
    getMaxTI() {
        return Math.max(IR_MIN_TI, Math.floor((this.params.tr - this.params.te) / 10) * 10);
    }

    // Shortest valid TR (IR): TR ≥ TI_min + TE, rounded up to the TR slider step (10 ms)
    getMinTR() {
        return Math.ceil((IR_MIN_TI + this.params.te) / 10) * 10;
    }

    // Null TI of a tissue at the current B0 and TR: T1·ln[2/(1 + e^(-TR/T1))], on the 10 ms TI grid
    getNullTI(tissueId, tr) {
        const t1 = this.getFieldT1(this.tissues.find(t => t.id === tissueId));
        return Math.round(t1 * Math.log(2 / (1 + Math.exp(-tr / t1))) / 10) * 10;
    }

    // Keep TI ≤ TR − TE after TR/TE changes and sync the TI slider + label
    clampTI() {
        if (!this.params.ti || this.params.ti <= this.getMaxTI()) return;
        this.params.ti = this.getMaxTI();
        const tiInput = document.getElementById('ti');
        if (tiInput) {
            tiInput.value = this.params.ti;
            const tiSpan = document.getElementById('ti-val');
            if (tiSpan) tiSpan.textContent = this.params.ti;
        }
    }

    // ----- Field (B0) dependence of relaxation, 1.5 T reference -----
    // T1(B0) ≈ T1(1.5 T)·(B0/1.5)^b  (approximate power law; b per tissue, see this.tissues)
    getFieldT1(tissue) {
        return tissue.t1 * Math.pow(this.params.b0 / 1.5, tissue.t1Exp);
    }

    // R2' (static-field dephasing) scales ∝ B0: frequency offsets Δf = γ̄·ΔB0 grow with field
    getFieldR2prime(r2prime15 = this.params.r2prime) {
        return r2prime15 * this.params.b0 / 1.5;
    }

    // T2* = 1/(R2 + R2') in ms
    getT2star(t2, r2prime15 = this.params.r2prime) {
        return 1000 / (1000 / t2 + this.getFieldR2prime(r2prime15));
    }

    initCharts() {
        // Modern dark theme for charts
        const darkTheme = {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            elements: {
                point: { radius: 0 },
                line: { borderWidth: 2.5 }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#94a3b8',
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 15,
                        font: { size: 10 }
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)',
                        drawBorder: false
                    },
                    ticks: { color: '#94a3b8', font: { size: 10 } },
                    title: {
                        display: true,
                        color: '#94a3b8',
                        font: { size: 11, weight: '500' }
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(148, 163, 184, 0.1)',
                        drawBorder: false
                    },
                    ticks: { color: '#94a3b8', font: { size: 10 } },
                    title: {
                        display: true,
                        text: 'Signal',
                        color: '#94a3b8',
                        font: { size: 11, weight: '500' }
                    }
                }
            }
        };

        // Helper to create contrast charts with dark theme
        const createContrastChart = (id, xLabel) => {
            const ctx = document.getElementById(id).getContext('2d');
            const options = JSON.parse(JSON.stringify(darkTheme));
            options.scales.x.title.text = xLabel;
            // The line at the current value (and its glow, which has no name) is not a signal
            options.plugins.legend.labels.filter = item => item.text !== '';
            options.plugins.tooltip = { filter: item => item.dataset.label && item.dataset.label !== say('Current') };
            return new Chart(ctx, {
                type: 'line',
                data: { datasets: [] },
                options: options
            });
        };

        this.charts.tr = createContrastChart('chartTR', 'TR (ms)');
        this.charts.te = createContrastChart('chartTE', 'TE (ms)');
        this.charts.ti = createContrastChart('chartTI', 'TI (ms)');
        this.charts.fa = createContrastChart('chartFA', 'Flip Angle (°)');
    }

    /** The settings no longer match a preset */
    clearPreset() {
        document.querySelectorAll('.preset-buttons .btn').forEach(btn => btn.classList.remove('active'));
    }

    updateSimulation() {
        this.updatePhantom();
        this.updateContrastCharts();
        this.updateVisibility();
        this.updateEquation();
        this.updateExplanation();
        this.updateFieldDisplays();

        // Update mechanics visualizations
        this.updatePhaseWheel();
        this.updateR2Chart();
        this.updateRFTimeline();
    }

    updateVisibility() {
        const seq = this.params.sequence;

        // Helper to show/hide
        const setVisible = (id, visible) => {
            const el = document.getElementById(id);
            if (el) el.style.display = visible ? 'block' : 'none';
        };

        // TR and TE are always relevant
        setVisible('container-tr', true);
        setVisible('container-te', true);

        // TI only for IR
        setVisible('container-ti', seq === 'IR');

        // FA for GRE and IR only (not SE - we use fixed 90°/180°)
        setVisible('container-fa', seq === 'GRE' || seq === 'IR');
    }

    // Physics Equations
    // b0Factor: relative signal ∝ B0 (M0 ∝ B0; SNR ≈ ∝ B0). It is common to all tissues, so it
    // cancels in the auto-windowed phantom; the image changes with B0 through T1(B0) and R2'(B0).

    // Signal for one tissue at the current field (field-adjusted T1; R2' scaled inside GRE)
    getTissueSignal(tissue, p = this.params) {
        const t1 = this.getFieldT1(tissue);
        if (p.sequence === 'SE') {
            return this.getSignalSE(t1, tissue.t2, tissue.pd, p.tr, p.te, p.fa);
        } else if (p.sequence === 'GRE') {
            return this.getSignalGRE(t1, tissue.t2, tissue.pd, p.tr, p.te, p.fa, p.r2prime);
        }
        return this.getSignalIR(t1, tissue.t2, tissue.pd, p.tr, p.te, p.ti, p.fa);
    }

    getSignalSE(t1, t2, pd, tr, te, faDeg = 90) {
        const b0Factor = this.params.b0 / 1.5;

        // True 90°/180° Spin Echo
        // T1 recovery is INDEPENDENT of TE (no Ernst angle effects)
        // S = PD * (1 - exp(-TR/T1)) * exp(-TE/T2)
        const t1Factor = (1 - Math.exp(-tr / t1));
        const t2Factor = Math.exp(-te / t2);

        return b0Factor * pd * t1Factor * t2Factor;
    }

    getSignalGRE(t1, t2, pd, tr, te, faDeg, r2prime15 = this.params.r2prime) {
        const fa = faDeg * Math.PI / 180;
        const e1 = Math.exp(-tr / t1);

        // T2* calculation
        // R2* = R2 + R2'   (R2' = 2π·Δf, Δf = Lorentzian half-width of the off-resonance spread)
        // R2' is given at 1.5 T and scaled ∝ B0
        const t2star = this.getT2star(t2, r2prime15); // ms

        const b0Factor = this.params.b0 / 1.5;

        // Steady state GRE (SPGR/FLASH)
        // S = PD * sin(α) * (1-E1) / (1 - E1*cos(α)) * exp(-TE/T2*)
        const t1Factor = (1 - e1) / (1 - e1 * Math.cos(fa));
        const t2starFactor = Math.exp(-te / t2star);

        return b0Factor * pd * Math.sin(fa) * t1Factor * t2starFactor;
    }

    getSignalIR(t1, t2, pd, tr, te, ti, faDeg = 90) {
        const b0Factor = this.params.b0 / 1.5;
        const fa = faDeg * Math.PI / 180;

        // General Steady State IR with readout alpha (IR spin echo: 180 -> TI -> alpha -> 180 -> echo)
        // Sequence: 180 -> TI -> alpha -> 180 refocus -> (recovery to TR)
        // The refocusing 180° inverts the residual Mz·cos(alpha) (relaxation during TE/2 neglected, TE << T1)
        // Closed form: Mz(TI) = (1 - 2e^(-TI/T1) + e^(-TR/T1)) / (1 - e^(-TR/T1)·cos(alpha))
        // (valid only for TR >= TI + TE)
        const e_ti = Math.exp(-ti / t1);
        const e_rem = Math.exp(-(tr - ti) / t1);
        const e1 = Math.exp(-tr / t1); // e_ti * e_rem

        // M_ss (just before the inversion 180)
        // M_ss = M0 * [1 - E_rem - (E_rem - E1)*cos(alpha)] / (1 - E1*cos(alpha))
        const num = 1 - e_rem - (e_rem - e1) * Math.cos(fa);
        const den = 1 - e1 * Math.cos(fa);
        const m_ss_start = num / den;

        // M(TI) just before readout
        // M(TI) = M0*(1 - E_ti) - M_ss_start * E_ti
        const mz_ti = (1 - e_ti) - m_ss_start * e_ti;

        // Return SIGNED value (caller handles magnitude if needed)
        return b0Factor * pd * mz_ti * Math.sin(fa) * Math.exp(-te / t2);
    }

    updatePhantom() {
        // Calculate signal for each tissue
        // Tissue mapping: segmentation label -> tissue
        // 0=background, 1=CSF, 2=GM, 3=WM, 4=Fat
        const tissueByLabel = {
            1: this.tissues.find(t => t.id === 'csf'),
            2: this.tissues.find(t => t.id === 'gm'),
            3: this.tissues.find(t => t.id === 'wm'),
            4: this.tissues.find(t => t.id === 'fat')
        };

        // Calculate signal for each tissue type
        const signals = {};
        const signalDebug = {};
        for (const [label, tissue] of Object.entries(tissueByLabel)) {
            if (!tissue) continue;
            const s = this.getTissueSignal(tissue);
            signalDebug[tissue.id] = { raw: s, abs: Math.abs(s) };
            signals[label] = Math.abs(s);

            // Update signal display in tissue card
            const signalEl = document.getElementById(`signal-${tissue.id}`);
            if (signalEl) {
                const absSignal = Math.abs(s);
                const b0Factor = this.params.b0 / 1.5;
                signalEl.textContent = `S: ${absSignal.toFixed(3)}` + (b0Factor === 1 ? '' : ` (B₀ ×${b0Factor.toFixed(2)})`);
                // Also update the color intensity based on signal
                signalEl.style.opacity = Math.max(0.5, Math.min(1, absSignal + 0.3));
            }
        }
        console.log('Tissue signals:', signalDebug, 'Params:', this.params);

        // Find max signal for auto-scaling (Windowing)
        const maxSignal = Math.max(...Object.values(signals));

        // Update tissue card border brightness based on scaled signal
        for (const [label, tissue] of Object.entries(tissueByLabel)) {
            if (!tissue) continue;
            const scaledBrightness = maxSignal > 0.001 ? Math.round((signals[label] / maxSignal) * 255) : 0;
            const tissueCard = document.querySelector(`.tissue-card[data-tissue="${tissue.id}"]`);
            if (tissueCard) {
                tissueCard.style.setProperty('--signal-brightness', `rgb(${scaledBrightness}, ${scaledBrightness}, ${scaledBrightness})`);
            }
        }
        const scaleFactor = maxSignal > 0.001 ? (255 / maxSignal) : 0;

        // Render to canvas
        this.renderBrainCanvas(signals, scaleFactor);
    }

    renderBrainCanvas(signals, scaleFactor) {
        const canvas = document.getElementById('brain-canvas');
        if (!canvas) return;

        const srcSize = this.canvasSize; // 512

        // If segmentation not loaded yet, show loading
        if (!this.brainSegData) {
            canvas.width = srcSize;
            canvas.height = srcSize;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, srcSize, srcSize);
            ctx.fillStyle = '#333';
            ctx.font = '16px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(say('Loading brain...'), srcSize / 2, srcSize / 2);
            return;
        }

        // Create/reuse offscreen canvas at native 512×512
        if (!this.offscreenCanvas) {
            this.offscreenCanvas = document.createElement('canvas');
            this.offscreenCanvas.width = srcSize;
            this.offscreenCanvas.height = srcSize;
        }

        // Render grayscale image at native resolution
        const offCtx = this.offscreenCanvas.getContext('2d');
        const imageData = offCtx.createImageData(srcSize, srcSize);
        const data = imageData.data;

        for (let i = 0; i < this.brainSegData.length; i++) {
            const label = this.brainSegData[i]; // Already mapped to 0-4 in loadBrainSegmentation
            const signal = signals[label] || 0;
            const grayVal = Math.floor(Math.min(signal * scaleFactor, 255));
            const idx = i * 4;
            data[idx] = grayVal;
            data[idx + 1] = grayVal;
            data[idx + 2] = grayVal;
            data[idx + 3] = 255;
        }
        offCtx.putImageData(imageData, 0, 0);

        // Set display canvas to fixed 512×512 - let browser handle scaling with CSS
        canvas.width = srcSize;
        canvas.height = srcSize;

        // Draw offscreen canvas to display canvas
        const ctx = canvas.getContext('2d');
        ctx.drawImage(this.offscreenCanvas, 0, 0);
    }

    updateContrastCharts() {
        // We need to update ALL visible charts
        // Helper to generate data for a specific varying parameter
        const generateData = (paramKey, min, max, step) => {
            return this.tissues.map(tissue => {
                const data = [];
                for (let x = min; x <= max + step * 1e-6; x += step) {
                    let p = { ...this.params };
                    p[paramKey] = x; // Override

                    let s = this.getTissueSignal(tissue, p);

                    // Apply magnitude unless "Show Signed" is enabled (only relevant for IR)
                    if (!this.showSigned) {
                        s = Math.abs(s);
                    }

                    data.push({ x: x, y: Math.abs(s) < 1e-9 ? 0 : s });      // sin 180° is not exactly 0
                }
                // Create semi-transparent version of color for fill
                const hexToRgba = (hex, alpha) => {
                    const r = parseInt(hex.slice(1, 3), 16);
                    const g = parseInt(hex.slice(3, 5), 16);
                    const b = parseInt(hex.slice(5, 7), 16);
                    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
                };

                return {
                    label: say(tissue.name),
                    data: data,
                    borderColor: tissue.color,
                    backgroundColor: hexToRgba(tissue.color, 0.1),
                    borderWidth: 2.5,
                    pointRadius: 0,
                    fill: true,
                    tension: 0.1
                };
            });
        };

        // Helper to add vertical indicator line with glow effect
        const addIndicator = (chart, value, color = '#ef4444') => {
            // Find max Y in current datasets to scale the indicator
            let maxY = 0;
            chart.data.datasets.forEach(ds => {
                if (ds.data) {
                    const dsMax = Math.max(...ds.data.map(p => p.y));
                    if (dsMax > maxY) maxY = dsMax;
                }
            });

            // If no data or max is 0, default to 1.0
            if (maxY === 0) maxY = 1.0;

            // Add a margin (e.g. 10%)
            const indicatorHeight = maxY * 1.1;

            // Add glow line (thicker, semi-transparent)
            chart.data.datasets.push({
                label: '',
                data: [{ x: value, y: 0 }, { x: value, y: indicatorHeight }],
                borderColor: 'rgba(239, 68, 68, 0.3)',
                borderWidth: 8,
                pointRadius: 0,
                showLine: true,
                order: -1,
                fill: false
            });

            // Add main indicator line
            chart.data.datasets.push({
                label: say('Current'),
                data: [{ x: value, y: 0 }, { x: value, y: indicatorHeight }],
                borderColor: color,
                borderWidth: 2,
                borderDash: [6, 4],
                pointRadius: 0,
                showLine: true,
                order: 0,
                fill: false
            });
        };

        const isIR = this.params.sequence === 'IR';

        // Update TR Chart
        // IR: the inversion repeats every TR, so the excitation (at TI) and echo (at TI + TE) must fit
        // inside it. TR < TI + TE is impossible (and gives e^(-(TR-TI)/T1) > 1), so it is not plotted.
        const maxTR = Math.max(5000, Math.round(this.params.tr * 1.1));
        const minTR = isIR ? this.params.ti + this.params.te : 0;
        this.charts.tr.data.datasets = generateData('tr', minTR, maxTR, (maxTR - minTR) / 100);
        addIndicator(this.charts.tr, this.params.tr);
        // Update scale to match data
        this.charts.tr.options.scales.x.min = isIR ? Math.min(minTR, this.params.tr) : undefined;
        this.charts.tr.options.scales.x.max = maxTR;
        this.charts.tr.options.scales.x.title.text = isIR ? say('TR (ms) — IR needs TR ≥ TI + TE') : 'TR (ms)';
        this.charts.tr.update();

        // Update TE Chart
        this.charts.te.data.datasets = generateData('te', 0, 300, 5);

        // If GRE, add T2 reference curve (dotted) for White Matter
        const refTissue = this.tissues.find(t => t.id === 'wm');
        if (this.params.sequence === 'GRE' && refTissue) {
            const data = [];
            for (let x = 0; x <= 300; x += 5) {
                // Pure T2 decay: PD * exp(-TE/T2) * (saturation term)
                // Saturation term depends on TR/T1/FA.
                // S_GRE_steady = M0 * sin(a)*(1-E1)/(1-E1*cos(a)) * exp(-TE/T2)
                // We use T2 instead of T2*
                const s = this.getSignalGRE(this.getFieldT1(refTissue), refTissue.t2, refTissue.pd, this.params.tr, x, this.params.fa, 0); // R2' = 0
                data.push({ x: x, y: Math.abs(s) < 1e-9 ? 0 : s });      // sin 180° is not exactly 0
            }
            this.charts.te.data.datasets.push({
                label: say`${say(refTissue.name)} (Pure T2, dashed)`,
                data: data,
                borderColor: refTissue.color,
                borderWidth: 2,
                borderDash: [2, 2], // Dotted
                pointRadius: 0
            });
        }

        addIndicator(this.charts.te, this.params.te);
        this.charts.te.update();

        // Update TI Chart (only if IR)
        // Same timing rule: TI ≤ TR − TE, so the axis never runs past the longest valid TI
        if (isIR) {
            const maxTI = Math.min(Math.max(10, this.params.tr - this.params.te),
                                   Math.max(2000, Math.round(this.params.ti * 1.1)));
            this.charts.ti.data.datasets = generateData('ti', 0, maxTI, maxTI / 100);
            addIndicator(this.charts.ti, this.params.ti);
            // Update scale to match data
            this.charts.ti.options.scales.x.max = maxTI;
            this.charts.ti.options.scales.x.title.text = say('TI (ms) — limited to TI ≤ TR − TE');
            this.charts.ti.update();
        }

        // Update FA Chart (for all sequences)
        this.charts.fa.data.datasets = generateData('fa', 0, 180, 1);
        addIndicator(this.charts.fa, this.params.fa);
        this.charts.fa.update();
    }

    updateEquation() {
        const el = document.getElementById('equation-overlay');
        let approxHtml = '';
        let exactHtml = '';

        if (this.params.sequence === 'SE') {
            approxHtml = `S &approx; PD &middot;
        <span style="color: #3b82f6;">(T1 Recovery)</span> &middot;
        <span style="color: #ef4444;">(T2 Decay)</span>`;
            exactHtml = `S = PD &middot;
        <span style="color: #3b82f6;">(1 - e<sup>-TR/T1</sup>)</span> &middot;
        <span style="color: #ef4444;">e<sup>-TE/T2</sup></span>`;
        } else if (this.params.sequence === 'GRE') {
            approxHtml = `S &approx; PD &middot;
        <span style="color: #3b82f6;">(Steady State)</span> &middot;
        <span style="color: #ef4444;">(T2* Decay)</span>`;
            exactHtml = `S = PD &middot; sin&alpha; &middot;
        <span style="color: #3b82f6;">(1-E<sub>1</sub>)/(1-E<sub>1</sub>cos&alpha;)</span> &middot;
        <span style="color: #ef4444;">e<sup>-TE/T2*</sup></span>`;
        } else if (this.params.sequence === 'IR') {
            approxHtml = `S &approx; PD &middot;
        <span style="color: #3b82f6;">(Inversion Recovery)</span> &middot;
        <span style="color: #ef4444;">(T2 Decay)</span>`;
            // Same closed form as getSignalIR(); with α = 90° it reduces to the familiar
            // PD·|1 - 2e^(-TI/T1) + e^(-TR/T1)|·e^(-TE/T2)
            if (Math.round(this.params.fa) === 90) {
                exactHtml = `S = PD &middot;
        <span style="color: #3b82f6;">|1 - 2e<sup>-TI/T1</sup> + e<sup>-TR/T1</sup>|</span> &middot;
        <span style="color: #ef4444;">e<sup>-TE/T2</sup></span>
        <span style="color: #94a3b8; font-size: 0.85em;">(&alpha; = 90&deg;)</span>`;
            } else {
                exactHtml = `S = PD &middot; sin&alpha; &middot;
        <span style="color: #3b82f6;">|1 - 2e<sup>-TI/T1</sup> + e<sup>-TR/T1</sup>| / (1 - e<sup>-TR/T1</sup>cos&alpha;)</span> &middot;
        <span style="color: #ef4444;">e<sup>-TE/T2</sup></span>`;
            }
        }

        el.innerHTML = `
            <div class="equation-approx">${approxHtml}</div>
            <div class="equation-exact">${exactHtml}</div>
        `;
    }

    /** The factors of the equation for one tissue: S = B0 factor · pd · sin · |mz| · decay.
     *  mz is M along B0 just before the readout pulse, in units of its maximum (negative after an inversion) */
    getSignalFactors(tissue) {
        const p = this.params, sin = p.sequence === 'SE' ? 1 : Math.sin(p.fa * Math.PI / 180);
        const mz = this.getTissueSignal({ ...tissue, pd: 1 }, { ...p, te: 0 }) / (sin * p.b0 / 1.5);
        const t2 = p.sequence === 'GRE' ? this.getT2star(tissue.t2) : tissue.t2;
        return { pd: tissue.pd, sin, mz, decay: Math.exp(-p.te / t2) };
    }

    /** The numbers behind the image: factors on the tissue cards, and what they mean in words */
    updateExplanation() {
        const { sequence } = this.params, f = {};
        this.tissues.forEach(t => {
            const { pd, sin, mz, decay } = f[t.id] = this.getSignalFactors(t);
            const el = document.getElementById(`factors-${t.id}`);
            const flip = sequence === 'SE' || Math.round(this.params.fa) === 90 ? '' : ` × ${sin.toFixed(2)}`;
            el.innerHTML = `${pd.toFixed(1)}${flip} × <span class="recovery">${Math.abs(mz).toFixed(2)}</span> × <span class="decay">${decay.toFixed(2)}</span>`;
        });
        const pct = v => `${Math.round(v * 100) || 0}%`.replace('-', '−'), { wm, csf, fat } = f;
        const show = (id, html) => { document.getElementById(id).innerHTML = html; };

        show('why-recovery', sequence === 'SE' ? say`<b>Between the pulses (TR)</b> M grows back along B₀ with T1: white matter to ${pct(wm.mz)} of its maximum, CSF to ${pct(csf.mz)}.`
            : sequence === 'GRE' ? say`<b>Between the pulses (TR)</b> M grows back with T1 and settles in a steady state (Part 1): white matter at ${pct(wm.mz)} of its maximum, CSF at ${pct(csf.mz)}.`
            : say`<b>After the 180° pulse (TI)</b> M grows back with T1, from below zero to above: white matter is at ${pct(wm.mz)} of its maximum, CSF at ${pct(csf.mz)}, fat at ${pct(fat.mz)}.`);
        show('why-decay', sequence === 'GRE' ? say`<b>Until the signal is read (TE)</b> it fades with T2*: white matter keeps ${pct(wm.decay)}, CSF ${pct(csf.decay)}.`
            : say`<b>Until the signal is read (TE)</b> it fades with T2: white matter keeps ${pct(wm.decay)}, CSF ${pct(csf.decay)}.`);
        show('why-result', this.getExplanation(f));

        // The text only grows while a slider moves, so that the charts below stay in place
        const column = document.querySelector('.why-column'), key = sequence + innerWidth;
        if (this.whyKey !== key) { this.whyKey = key; column.style.minHeight = ''; }
        column.style.minHeight = `${column.offsetHeight}px`;
    }

    /** One sentence on the result; f: factors per tissue */
    getExplanation(f) {
        const { sequence, b0 } = this.params, { wm, gm, csf } = f, size = q => q.pd * q.sin * Math.abs(q.mz) * q.decay;
        if (sequence !== 'SE' && this.params.fa === 180) return say('<strong>No signal.</strong> A flip angle of 180° only turns M over and leaves nothing in the transverse plane.');
        if (csf.decay < 0.05) return say('<strong>Almost no signal is left.</strong> At this TE every tissue has faded, so a real image would show mostly noise.');   // CSF fades least
        const top = Math.max(...this.tissues.map(t => size(f[t.id])));
        if (top * b0 / 1.5 <= 0.001) return say('<strong>Almost no signal.</strong> The signal of every tissue is close to zero, so the image is black.');   // same limit as updatePhantom
        if (sequence === 'IR') {
            // Nulled: black in the image (scaled to the brightest tissue) because of M, not because of T2 decay
            const nulled = this.tissues.filter(t => Math.abs(f[t.id].mz) < 0.1 && size(f[t.id]) < 0.1 * top);
            const below = this.tissues.some(t => f[t.id].mz <= -0.05 && !nulled.includes(t));
            const magnitude = below ? ' ' + say('M below zero gives signal too, because the image shows only its size.') : '';
            if (!nulled.length) return say('<strong>No tissue is nulled.</strong> A tissue turns black when TI falls where its curve in "Signal vs TI" touches zero.') + magnitude;
            const use = nulled.length > 1 ? '' : nulled[0].id === 'csf' ? ' ' + say('FLAIR uses this to darken CSF in a T2-weighted image.') : nulled[0].id === 'fat' ? ' ' + say('STIR uses this to remove fat.') : '';
            return say`<strong>Nulled: ${nulled.map(t => say(t.name)).join(', ')}.</strong> There M is close to zero at this TI, so the pulse finds almost nothing to tip.` + use + magnitude;
        }
        const a = size(wm), b = size(csf);
        if (a > 1.15 * b) return say(a > size(gm)
            ? '<strong>T1 weighting: white matter is brighter than CSF.</strong> The TR is too short for CSF, which grows back slowly, so the next pulse finds little M to tip.'
            : '<strong>White matter is brighter than CSF.</strong> CSF grows back slowly, so the next pulse finds less M to tip. Gray matter is brighter still, so this is not a T1-weighted image.');
        if (b > 1.15 * a) return csf.decay / wm.decay > csf.pd / wm.pd
            ? say(sequence === 'GRE' ? '<strong>T2* weighting: CSF is brighter than white matter.</strong> The TE is long enough for white matter to fade much more than CSF.' : '<strong>T2 weighting: CSF is brighter than white matter.</strong> The TE is long enough for white matter to fade much more than CSF.')
            : say('<strong>CSF is brighter than white matter.</strong> It has the most protons and fades least. This outweighs its slow recovery.');
        if (gm.mz > 0.9 && wm.decay > 0.7) return say(sequence === 'GRE' ? '<strong>Mostly proton density.</strong> Little T1 or T2* contrast is left between gray and white matter.' : '<strong>Mostly proton density.</strong> A long TR and a short TE leave little T1 or T2 contrast between gray and white matter.')
            + ' ' + say`CSF has the most protons but is only back to ${Math.round(csf.mz * 100)}%, so it does not stand out.`;
        return say('<strong>CSF and white matter look alike.</strong> CSF grows back slowly but also fades slowly, and here the two roughly cancel.');
    }

    // Field-adjusted tissue parameters (cards), B0 note and R2' readout
    updateFieldDisplays() {
        const b0 = this.params.b0;
        const isGRE = this.params.sequence === 'GRE';

        // Tissue cards: show T1 at the current field (T2 field-independent in this model)
        this.tissues.forEach(tissue => {
            const card = document.querySelector(`.tissue-card[data-tissue="${tissue.id}"]`);
            if (!card) return;
            const paramsEl = card.querySelector('.tissue-params');
            if (paramsEl) {
                paramsEl.textContent = `T1:${Math.round(this.getFieldT1(tissue))} T2:${tissue.t2} PD:${tissue.pd.toFixed(1)}`;
                paramsEl.title = say`T1 at ${b0} T ≈ ${tissue.t1} ms (1.5 T) × (B0/1.5)^${tissue.t1Exp}; T2 held field-independent`;
            }
            // T2* = 1/(R2 + R2') only matters for GRE (SE/IR-SE refocus R2')
            const t2starEl = card.querySelector('.tissue-t2star');
            if (t2starEl) {
                t2starEl.style.display = isGRE ? 'block' : 'none';
                t2starEl.textContent = `T2*:${this.getT2star(tissue.t2).toFixed(0)} ms`;
            }
        });

        // One-line note on what B0 does to the image
        const note = document.getElementById('b0Note');
        if (note) {
            const k = (exp) => Math.pow(b0 / 1.5, exp).toFixed(2);
            if (b0 === 1.5) {
                note.textContent = say('1.5 T = reference values. Higher B0 → longer T1 (WM/GM ≈ ∝ B0^0.38) and larger R2′ (shorter T2*).');
            } else {
                const effect = say(b0 > 1.5
                    ? 'at the same TR, less T1 recovery; STIR fat-null TI lengthens'
                    : 'at the same TR, more T1 recovery; STIR fat-null TI shortens');
                note.textContent = say`${b0} T: T1 ×${k(0.38)} (WM/GM), ×${k(0.2)} (fat), CSF ≈ same → ${effect}. R2′ ×${(b0 / 1.5).toFixed(2)} → ${say(b0 > 1.5 ? 'shorter T2*' : 'longer T2*')}. S ∝ B0.`;
            }
            note.title = say('Approximate model: T1(B0) ≈ T1(1.5 T)·(B0/1.5)^b, b ≈ 0.38 WM/GM (after Rooney et al., MRM 2007), ≈ 0.2 fat, ≈ 0 CSF. R2′ ∝ B0. T2 treated as field-independent (simplification). Signal scaled ∝ B0 (≈ SNR), which cancels in the auto-windowed image.');
        }

        // R2' readout: units/convention, value at the current field and resulting T2*
        const r2pEl = document.getElementById('r2primeReadout');
        if (r2pEl) {
            const wm = this.tissues.find(t => t.id === 'wm');
            const gm = this.tissues.find(t => t.id === 'gm');
            const r2pField = this.getFieldR2prime();
            const deltaF = this.params.r2prime / (2 * Math.PI);
            r2pEl.innerHTML = say`R2′ = 2π·Δf (Δf ≈ ${deltaF.toFixed(1)} Hz at 1.5 T), ∝ B0 → ${r2pField.toFixed(1)} s⁻¹ at ${b0} T<br>`
                + `T2* = 1/(R2 + R2′): WM ${this.getT2star(wm.t2).toFixed(0)} ms, GM ${this.getT2star(gm.t2).toFixed(0)} ms`;
        }
    }

    // ========================================
    // Sequence Mechanics Visualizations
    // ========================================

    initMechanicsVisualizations() {
        // Initialize R2 Chart as line chart showing decay curves
        const r2Ctx = document.getElementById('r2Chart').getContext('2d');
        this.r2Chart = new Chart(r2Ctx, {
            type: 'line',
            data: {
                datasets: [
                    {
                        label: say('T2 Decay (SE)'),
                        data: [],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: say('T2* Decay (GRE)'),
                        data: [],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: { size: 11 },
                            color: '#94a3b8'
                        }
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: { display: true, text: say('Time (ms)'), font: { size: 11 }, color: '#94a3b8' },
                        grid: { color: 'rgba(148, 163, 184, 0.1)' },
                        ticks: { color: '#94a3b8' }
                    },
                    y: {
                        title: { display: true, text: 'Signal', font: { size: 11 }, color: '#94a3b8' },
                        min: 0,
                        max: 1,
                        grid: { color: 'rgba(148, 163, 184, 0.1)' },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });

        // Phase Wheel Controls - 16 frames for smooth animation
        this.totalFrames = 16;

        document.getElementById('prev-frame').addEventListener('click', () => {
            this.phaseWheelFrame = (this.phaseWheelFrame - 1 + this.totalFrames) % this.totalFrames;
            this.updatePhaseWheel();
            this.updateRFTimeline(); // Sync timeline
        });

        document.getElementById('next-frame').addEventListener('click', () => {
            this.phaseWheelFrame = (this.phaseWheelFrame + 1) % this.totalFrames;
            this.updatePhaseWheel();
            this.updateRFTimeline(); // Sync timeline
        });

        document.getElementById('play-animation').addEventListener('click', () => {
            if (this.phaseWheelPlaying) {
                clearInterval(this.phaseWheelInterval);
                this.phaseWheelPlaying = false;
                document.getElementById('play-animation').textContent = say('▶ Play');
            } else {
                this.phaseWheelPlaying = true;
                document.getElementById('play-animation').textContent = say('⏸ Pause');
                this.phaseWheelInterval = setInterval(() => {
                    this.phaseWheelFrame = (this.phaseWheelFrame + 1) % this.totalFrames;
                    this.updatePhaseWheel();
                    this.updateRFTimeline(); // Sync timeline
                }, 400); // Faster for 16 frames
            }
        });

        // Initial render
        this.updatePhaseWheel();
        this.updateR2Chart();
        this.updateRFTimeline();
    }

    updatePhaseWheel() {
        const svg = document.getElementById('phase-wheel');
        const seq = this.params.sequence;
        const frame = this.phaseWheelFrame;
        const t = frame / (this.totalFrames - 1); // Normalized time 0-1

        // Update sequence-specific styling
        this.updateMechanicsColors(seq);

        // Sequence colors
        const seqColors = {
            'SE': { primary: '#3b82f6', secondary: '#93c5fd' },
            'GRE': { primary: '#10b981', secondary: '#6ee7b7' },
            'IR': { primary: '#a855f7', secondary: '#c4b5fd' }
        };
        const colors = seqColors[seq] || seqColors['SE'];

        // Get step info for current frame
        const stepInfo = this.getStepInfo(seq, frame);
        document.getElementById('frame-label').textContent = `${frame + 1}/${this.totalFrames}: ${say(stepInfo.label)}`;

        // Clear SVG
        svg.innerHTML = '';
        const ns = 'http://www.w3.org/2000/svg';

        // Add gradient definitions
        const defs = document.createElementNS(ns, 'defs');

        // Dark gradient background
        const bgGrad = document.createElementNS(ns, 'radialGradient');
        bgGrad.setAttribute('id', 'bgGradient');
        bgGrad.innerHTML = `
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0f172a"/>
        `;
        defs.appendChild(bgGrad);

        // Glow filter
        const glowFilter = document.createElementNS(ns, 'filter');
        glowFilter.setAttribute('id', 'glow');
        glowFilter.innerHTML = `
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        `;
        defs.appendChild(glowFilter);

        // Arrow markers
        ['spin', 'net', 'mz'].forEach((type, idx) => {
            const markerColors = [colors.secondary, '#ef4444', '#22c55e'];
            const marker = document.createElementNS(ns, 'marker');
            marker.setAttribute('id', `arrow-${type}`);
            marker.setAttribute('markerWidth', '8');
            marker.setAttribute('markerHeight', '8');
            marker.setAttribute('refX', '6');
            marker.setAttribute('refY', '3');
            marker.setAttribute('orient', 'auto');
            const polygon = document.createElementNS(ns, 'polygon');
            polygon.setAttribute('points', '0 0, 8 3, 0 6');
            polygon.setAttribute('fill', markerColors[idx]);
            marker.appendChild(polygon);
            defs.appendChild(marker);
        });

        svg.appendChild(defs);

        // Background
        const bg = document.createElementNS(ns, 'rect');
        bg.setAttribute('width', '300');
        bg.setAttribute('height', '300');
        bg.setAttribute('fill', 'url(#bgGradient)');
        bg.setAttribute('rx', '12');
        svg.appendChild(bg);

        // --- DUAL VIEW: Transverse (Mxy) on left, Longitudinal (Mz) on right ---
        const leftCx = 100, leftCy = 130; // Transverse plane center
        const rightCx = 220, rightCy = 130; // Longitudinal view center
        const radius = 60;

        // Labels
        this.addSvgText(svg, leftCx, 30, 'Mxy (Transverse)', 'middle', '10px', '#94a3b8', '600');
        this.addSvgText(svg, rightCx, 30, 'Mz (Longitudinal)', 'middle', '10px', '#94a3b8', '600');

        // --- Transverse Plane View ---
        // Reference circle
        const refCircle = document.createElementNS(ns, 'circle');
        refCircle.setAttribute('cx', leftCx);
        refCircle.setAttribute('cy', leftCy);
        refCircle.setAttribute('r', radius);
        refCircle.setAttribute('fill', 'none');
        refCircle.setAttribute('stroke', 'rgba(148, 163, 184, 0.3)');
        refCircle.setAttribute('stroke-width', '1');
        refCircle.setAttribute('stroke-dasharray', '4,4');
        svg.appendChild(refCircle);

        // Center dot
        const centerDot = document.createElementNS(ns, 'circle');
        centerDot.setAttribute('cx', leftCx);
        centerDot.setAttribute('cy', leftCy);
        centerDot.setAttribute('r', '3');
        centerDot.setAttribute('fill', '#64748b');
        svg.appendChild(centerDot);

        // Axis labels for transverse
        this.addSvgText(svg, leftCx + radius + 10, leftCy + 4, "x'", 'start', '10px', '#64748b');
        this.addSvgText(svg, leftCx, leftCy - radius - 8, "y'", 'middle', '10px', '#64748b');

        // --- Longitudinal View (Mz bar) ---
        const barX = rightCx - 15;
        const barW = 30;
        const barH = 100;
        const barTop = rightCy - barH / 2;

        // Background bar
        const mzBg = document.createElementNS(ns, 'rect');
        mzBg.setAttribute('x', barX);
        mzBg.setAttribute('y', barTop);
        mzBg.setAttribute('width', barW);
        mzBg.setAttribute('height', barH);
        mzBg.setAttribute('fill', 'rgba(148, 163, 184, 0.1)');
        mzBg.setAttribute('stroke', 'rgba(148, 163, 184, 0.3)');
        mzBg.setAttribute('rx', '4');
        svg.appendChild(mzBg);

        // Zero line
        const zeroLine = document.createElementNS(ns, 'line');
        zeroLine.setAttribute('x1', barX - 5);
        zeroLine.setAttribute('y1', rightCy);
        zeroLine.setAttribute('x2', barX + barW + 5);
        zeroLine.setAttribute('y2', rightCy);
        zeroLine.setAttribute('stroke', '#64748b');
        zeroLine.setAttribute('stroke-width', '1');
        zeroLine.setAttribute('stroke-dasharray', '2,2');
        svg.appendChild(zeroLine);

        // Mz labels
        this.addSvgText(svg, barX - 10, barTop + 5, '+M₀', 'end', '9px', '#22c55e');
        this.addSvgText(svg, barX - 10, barTop + barH - 2, '-M₀', 'end', '9px', '#ef4444');
        this.addSvgText(svg, barX - 10, rightCy + 3, '0', 'end', '9px', '#64748b');

        // Get magnetization state
        const state = this.getMagnetizationState(seq, frame);
        const numSpins = 12;
        const spinLen = 40;

        // Draw individual spins in transverse plane
        for (let i = 0; i < numSpins; i++) {
            const spreadAngle = state.spread * Math.PI * 2;
            const baseAngle = state.baseAngle + (i - numSpins / 2) * (spreadAngle / numSpins);
            const spinMxy = state.mxy * 0.8; // Scale for visibility

            if (spinMxy > 0.05) {
                const x2 = leftCx + spinLen * spinMxy * Math.cos(baseAngle);
                const y2 = leftCy - spinLen * spinMxy * Math.sin(baseAngle);

                const line = document.createElementNS(ns, 'line');
                line.setAttribute('x1', leftCx);
                line.setAttribute('y1', leftCy);
                line.setAttribute('x2', x2);
                line.setAttribute('y2', y2);
                line.setAttribute('stroke', colors.secondary);
                line.setAttribute('stroke-width', '2');
                line.setAttribute('stroke-linecap', 'round');
                line.setAttribute('opacity', '0.6');
                svg.appendChild(line);
            }
        }

        // Net Mxy vector
        if (state.mxy > 0.05) {
            const netLen = radius * 0.85 * state.mxy * state.coherence;
            const netX = leftCx + netLen * Math.cos(state.baseAngle);
            const netY = leftCy - netLen * Math.sin(state.baseAngle);

            // Glow
            const glow = document.createElementNS(ns, 'line');
            glow.setAttribute('x1', leftCx);
            glow.setAttribute('y1', leftCy);
            glow.setAttribute('x2', netX);
            glow.setAttribute('y2', netY);
            glow.setAttribute('stroke', '#ef4444');
            glow.setAttribute('stroke-width', '8');
            glow.setAttribute('stroke-linecap', 'round');
            glow.setAttribute('opacity', '0.3');
            glow.setAttribute('filter', 'url(#glow)');
            svg.appendChild(glow);

            // Main vector
            const netLine = document.createElementNS(ns, 'line');
            netLine.setAttribute('x1', leftCx);
            netLine.setAttribute('y1', leftCy);
            netLine.setAttribute('x2', netX);
            netLine.setAttribute('y2', netY);
            netLine.setAttribute('stroke', '#ef4444');
            netLine.setAttribute('stroke-width', '4');
            netLine.setAttribute('stroke-linecap', 'round');
            svg.appendChild(netLine);

            // Tip circle
            const tip = document.createElementNS(ns, 'circle');
            tip.setAttribute('cx', netX);
            tip.setAttribute('cy', netY);
            tip.setAttribute('r', '5');
            tip.setAttribute('fill', '#ef4444');
            tip.setAttribute('filter', 'url(#glow)');
            svg.appendChild(tip);

            // Label
            this.addSvgText(svg, netX + 10, netY - 8, 'Mxy', 'start', '10px', '#ef4444', '600');
        }

        // --- Mz bar fill ---
        const mzValue = state.mz; // -1 to +1
        const mzHeight = Math.abs(mzValue) * (barH / 2);
        const mzY = mzValue >= 0 ? rightCy - mzHeight : rightCy;
        const mzColor = mzValue >= 0 ? '#22c55e' : '#ef4444';

        const mzFill = document.createElementNS(ns, 'rect');
        mzFill.setAttribute('x', barX + 2);
        mzFill.setAttribute('y', mzY);
        mzFill.setAttribute('width', barW - 4);
        mzFill.setAttribute('height', mzHeight);
        mzFill.setAttribute('fill', mzColor);
        mzFill.setAttribute('opacity', '0.7');
        mzFill.setAttribute('rx', '2');
        svg.appendChild(mzFill);

        // Mz value indicator line
        const mzIndicatorY = rightCy - mzValue * (barH / 2);
        const mzIndicator = document.createElementNS(ns, 'line');
        mzIndicator.setAttribute('x1', barX - 3);
        mzIndicator.setAttribute('y1', mzIndicatorY);
        mzIndicator.setAttribute('x2', barX + barW + 3);
        mzIndicator.setAttribute('y2', mzIndicatorY);
        mzIndicator.setAttribute('stroke', mzColor);
        mzIndicator.setAttribute('stroke-width', '3');
        mzIndicator.setAttribute('filter', 'url(#glow)');
        svg.appendChild(mzIndicator);

        // Mz value text
        this.addSvgText(svg, rightCx + 30, mzIndicatorY + 4, `${(mzValue * 100).toFixed(0)}%`, 'start', '10px', mzColor, '600');

        // --- Signal Bar (bottom) ---
        const signalBarY = 250;
        const signalBarW = 200;
        const signalValue = state.mxy * state.coherence;

        // Background
        const sigBg = document.createElementNS(ns, 'rect');
        sigBg.setAttribute('x', 50);
        sigBg.setAttribute('y', signalBarY);
        sigBg.setAttribute('width', signalBarW);
        sigBg.setAttribute('height', '8');
        sigBg.setAttribute('rx', '4');
        sigBg.setAttribute('fill', 'rgba(148, 163, 184, 0.2)');
        svg.appendChild(sigBg);

        // Fill
        const sigFill = document.createElementNS(ns, 'rect');
        sigFill.setAttribute('x', 50);
        sigFill.setAttribute('y', signalBarY);
        sigFill.setAttribute('width', signalBarW * signalValue);
        sigFill.setAttribute('height', '8');
        sigFill.setAttribute('rx', '4');
        sigFill.setAttribute('fill', colors.primary);
        sigFill.setAttribute('filter', 'url(#glow)');
        svg.appendChild(sigFill);

        // Signal label
        this.addSvgText(svg, 150, signalBarY + 22, say`Signal: ${Math.round(signalValue * 100)}%`, 'middle', '11px', '#f1f5f9', '500');

        // --- Educational Info Box ---
        const infoBox = document.getElementById('phase-info');
        if (infoBox) {
            infoBox.innerHTML = `<strong>${say(stepInfo.label)}</strong><br>${say(stepInfo.description)}`;
        }

        // Update parameter badge
        const phaseBadge = document.getElementById('phase-params');
        if (phaseBadge) {
            phaseBadge.textContent = `${seq}: TE=${this.params.te}ms, TR=${this.params.tr}ms${seq === 'IR' ? `, TI=${this.params.ti}ms` : ''}`;
        }
    }

    addSvgText(svg, x, y, text, anchor = 'middle', size = '11px', fill = '#f1f5f9', weight = '400') {
        const ns = 'http://www.w3.org/2000/svg';
        const textEl = document.createElementNS(ns, 'text');
        textEl.setAttribute('x', x);
        textEl.setAttribute('y', y);
        textEl.setAttribute('text-anchor', anchor);
        textEl.setAttribute('font-size', size);
        textEl.setAttribute('font-weight', weight);
        textEl.setAttribute('fill', fill);
        textEl.setAttribute('font-family', 'Inter, sans-serif');
        textEl.textContent = say(text);
        svg.appendChild(textEl);
    }

    getMagnetizationState(seq, frame) {
        const t = frame / (this.totalFrames - 1);

        if (seq === 'SE') {
            // Spin Echo: 16 frames
            // 0-1: 90° pulse (Mz->Mxy)
            // 2-7: Dephasing (T2* decay + spread)
            // 8: 180° pulse (flip phase)
            // 9-14: Rephasing
            // 15: Echo peak
            if (frame === 0) {
                return { mz: 1, mxy: 0, spread: 0, coherence: 1, baseAngle: 0 };
            } else if (frame === 1) {
                return { mz: 0, mxy: 1, spread: 0, coherence: 1, baseAngle: 0 };
            } else if (frame <= 7) {
                const dephaseT = (frame - 1) / 6;
                const spread = dephaseT * 0.8;
                const decay = Math.exp(-dephaseT * 1.5);
                return { mz: 0, mxy: 1, spread: spread, coherence: decay, baseAngle: dephaseT * Math.PI * 0.5 };
            } else if (frame === 8) {
                // 180° pulse - flip phases
                return { mz: 0, mxy: 1, spread: 0.8, coherence: 0.3, baseAngle: -Math.PI * 0.25 };
            } else if (frame <= 14) {
                const rephaseT = (frame - 8) / 6;
                const spread = 0.8 * (1 - rephaseT);
                const recovery = 0.3 + rephaseT * 0.65;
                return { mz: 0, mxy: 1, spread: spread, coherence: recovery, baseAngle: -Math.PI * 0.25 * (1 - rephaseT) };
            } else {
                // Echo
                return { mz: 0, mxy: 1, spread: 0.05, coherence: 0.95, baseAngle: 0 };
            }
        } else if (seq === 'GRE') {
            // Gradient Echo: 16 frames
            // 0: Equilibrium
            // 1: α° pulse
            // 2-7: Dephasing (gradient + T2*)
            // 8-14: Rephasing (gradient reversal) - partial
            // 15: Echo (partial refocus)
            const fa = this.params.fa * Math.PI / 180;
            const mxyMax = Math.sin(fa);
            const mzAfter = Math.cos(fa);

            if (frame === 0) {
                return { mz: 1, mxy: 0, spread: 0, coherence: 1, baseAngle: 0 };
            } else if (frame === 1) {
                return { mz: mzAfter, mxy: mxyMax, spread: 0, coherence: 1, baseAngle: 0 };
            } else if (frame <= 7) {
                const dephaseT = (frame - 1) / 6;
                const spread = dephaseT * 1.0;
                const decay = Math.exp(-dephaseT * 2);
                return { mz: mzAfter, mxy: mxyMax, spread: spread, coherence: decay, baseAngle: dephaseT * Math.PI * 0.7 };
            } else if (frame <= 14) {
                const rephaseT = (frame - 7) / 7;
                const spread = 1.0 * (1 - rephaseT * 0.7); // Partial rephase
                const recovery = 0.15 + rephaseT * 0.45;
                return { mz: mzAfter, mxy: mxyMax, spread: spread, coherence: recovery, baseAngle: Math.PI * 0.7 * (1 - rephaseT) };
            } else {
                return { mz: mzAfter, mxy: mxyMax, spread: 0.3, coherence: 0.6, baseAngle: 0 };
            }
        } else { // IR
            // Inversion Recovery: 16 frames
            // 0: Equilibrium
            // 1: 180° inversion (Mz = -1)
            // 2-9: T1 recovery (Mz: -1 -> varies based on TI)
            // 10: excitation pulse at TI
            // 11: Dephasing
            // 12: 180° refocusing pulse (at TI + TE/2, as in the timeline)
            // 13-14: Rephasing
            // 15: Spin echo at TI + TE
            const ti = this.params.ti;
            const t1 = 1000; // Approximate T1 for visualization
            const mzAtTI = 1 - 2 * Math.exp(-ti / t1);

            if (frame === 0) {
                return { mz: 1, mxy: 0, spread: 0, coherence: 1, baseAngle: 0 };
            } else if (frame === 1) {
                return { mz: -1, mxy: 0, spread: 0, coherence: 0, baseAngle: 0 };
            } else if (frame <= 9) {
                const recoveryT = (frame - 1) / 8;
                const mz = -1 + (1 + mzAtTI) * recoveryT * recoveryT; // Curved recovery
                return { mz: Math.max(-1, Math.min(1, mz)), mxy: 0, spread: 0, coherence: 0, baseAngle: 0 };
            } else if (frame === 10) {
                // 90° readout - Mz goes to Mxy
                return { mz: 0, mxy: Math.abs(mzAtTI), spread: 0, coherence: 1, baseAngle: 0 };
            } else if (frame === 11) {
                // Dephasing
                return { mz: 0, mxy: Math.abs(mzAtTI), spread: 0.5, coherence: 0.45, baseAngle: Math.PI * 0.25 };
            } else if (frame === 12) {
                // 180° refocusing pulse - flip phases
                return { mz: 0, mxy: Math.abs(mzAtTI), spread: 0.5, coherence: 0.45, baseAngle: -Math.PI * 0.25 };
            } else if (frame <= 14) {
                const rephaseT = (frame - 12) / 3;
                return { mz: 0, mxy: Math.abs(mzAtTI), spread: 0.5 * (1 - rephaseT), coherence: 0.45 + rephaseT * 0.5, baseAngle: -Math.PI * 0.25 * (1 - rephaseT) };
            } else {
                // Spin echo (static dephasing refocused; only T2 decay remains)
                return { mz: 0, mxy: Math.abs(mzAtTI), spread: 0.05, coherence: 0.95, baseAngle: 0 };
            }
        }
    }

    getStepInfo(seq, frame) {
        const steps = {
            'SE': [
                { label: 'Equilibrium', description: 'Mz aligned with B0, no transverse magnetization' },
                { label: '90° Excitation', description: 'RF pulse tips Mz into transverse plane (Mxy)' },
                { label: 'Free Precession', description: 'Spins precess, begin to dephase due to T2* effects' },
                { label: 'Dephasing', description: 'Field inhomogeneities cause progressive phase spread' },
                { label: 'Dephasing', description: 'Signal decreases as spins lose coherence' },
                { label: 'Dephasing', description: 'T2* decay continues, spins spread across phase wheel' },
                { label: 'Max Dephase', description: 'Dephasing close to its maximum before the 180° pulse' },
                { label: 'Pre-180° Pulse', description: 'Preparing for refocusing pulse' },
                { label: '180° Refocus', description: 'Refocusing pulse flips spin phases - fast spins now behind' },
                { label: 'Rephasing', description: 'Spins begin to reconverge as fast ones catch up' },
                { label: 'Rephasing', description: 'Phase coherence increasing' },
                { label: 'Rephasing', description: 'Spins approaching alignment' },
                { label: 'Rephasing', description: 'Nearly rephased - signal recovering' },
                { label: 'Rephasing', description: 'Almost at echo peak' },
                { label: 'Near Echo', description: 'Spins nearly fully rephased' },
                { label: 'Spin Echo!', description: 'Maximum signal - field inhomogeneity refocused, only T2 decay remains' }
            ],
            'GRE': [
                { label: 'Equilibrium', description: 'Mz aligned with B0, ready for excitation' },
                { label: 'α° Excitation', description: say`${this.params.fa}° pulse tips partial Mz into Mxy` },
                { label: 'Free Precession', description: 'Spins precess and dephase due to gradients + T2*' },
                { label: 'Dephasing', description: 'Gradient dephasing + field inhomogeneity effects' },
                { label: 'Dephasing', description: 'Rapid signal loss from gradient and T2*' },
                { label: 'Dephasing', description: 'Continued dephasing - low signal' },
                { label: 'Max Dephase', description: 'Gradient-induced dephasing close to its maximum' },
                { label: 'Gradient Reversal', description: 'Readout gradient polarity reversed' },
                { label: 'Rephasing', description: 'Gradient rephasing begins - spins reconverging' },
                { label: 'Rephasing', description: 'Partial recovery of phase coherence' },
                { label: 'Rephasing', description: 'T2* effects remain - incomplete refocus' },
                { label: 'Rephasing', description: 'Approaching gradient echo' },
                { label: 'Rephasing', description: 'Nearly at echo center' },
                { label: 'Near Echo', description: 'Gradient-induced dephasing cancelled' },
                { label: 'Near Echo', description: 'T2* effects persist - lower signal than SE' },
                { label: 'Gradient Echo', description: 'Partial refocus - T2* decay remains (no 180° pulse)' }
            ],
            'IR': [
                { label: 'Equilibrium', description: 'Mz at maximum (+M0), aligned with B0' },
                { label: '180° Inversion', description: 'Inversion pulse flips Mz to -M0' },
                { label: 'T1 Recovery', description: 'Mz recovering toward +M0 via T1 relaxation' },
                { label: 'T1 Recovery', description: 'Longitudinal magnetization increasing' },
                { label: 'T1 Recovery', description: 'Mz approaching null point' },
                { label: 'T1 Recovery', description: 'Recovery continues - Mz may cross zero' },
                { label: 'T1 Recovery', description: 'Tissue-specific recovery rates create contrast' },
                { label: 'T1 Recovery', description: 'Near TI - time for readout' },
                { label: 'T1 Recovery', description: 'Mz value determines signal magnitude' },
                { label: 'At TI', description: say`TI=${this.params.ti}ms reached - readout pulse applied` },
                { label: say`${Math.round(this.params.fa)}° Excitation`, description: 'Excitation converts Mz to Mxy; a 180° refocusing pulse follows (IR spin echo)' },
                { label: 'Dephasing', description: 'Spins dephase (field inhomogeneity + T2)' },
                { label: '180° Refocus', description: 'Refocusing pulse at TI + TE/2 flips spin phases' },
                { label: 'Rephasing', description: 'Spins reconverge as fast ones catch up' },
                { label: 'Near Echo', description: 'Spins nearly fully rephased' },
                { label: 'Spin Echo', description: 'Echo at TI + TE: IR (T1) contrast with T2 decay, inhomogeneity refocused' }
            ]
        };
        return steps[seq][frame] || { label: 'Unknown', description: '' };
    }


    updateR2Chart() {
        // Calculate T2 and T2* decay curves
        const t2 = this.tissues.find(t => t.id === 'wm').t2; // White matter T2 (ms)
        const r2prime = this.getFieldR2prime(); // s^-1 at the current B0
        const t2star = this.getT2star(t2); // ms, 1/(R2 + R2')

        // Generate decay curve data
        const t2Data = [];
        const t2starData = [];
        const maxTime = 200; // ms

        for (let t = 0; t <= maxTime; t += 2) {
            t2Data.push({ x: t, y: Math.exp(-t / t2) });
            t2starData.push({ x: t, y: Math.exp(-t / t2star) });
        }

        // Update chart data
        this.r2Chart.data.datasets[0].data = t2Data;
        this.r2Chart.data.datasets[1].data = t2starData;

        // Highlight current sequence's curve
        const isSE = this.params.sequence !== 'GRE';     // the IR sequence here reads out a spin echo
        this.r2Chart.data.datasets[0].borderWidth = isSE ? 4 : 2;
        this.r2Chart.data.datasets[1].borderWidth = isSE ? 2 : 4;
        this.r2Chart.data.datasets[0].borderDash = isSE ? [] : [5, 5];
        this.r2Chart.data.datasets[1].borderDash = isSE ? [5, 5] : [];

        // Add TE indicator line
        if (this.r2Chart.data.datasets.length > 2) {
            this.r2Chart.data.datasets.pop();
        }
        this.r2Chart.data.datasets.push({
            label: say('Current TE'),
            data: [{ x: this.params.te, y: 0 }, { x: this.params.te, y: 1 }],
            borderColor: '#ef4444',
            borderWidth: 2,
            borderDash: [3, 3],
            pointRadius: 0,
            fill: false
        });

        this.r2Chart.update();

        // Update annotations
        const seAnnotation = document.getElementById('se-annotation');
        const greAnnotation = document.getElementById('gre-annotation');
        if (this.params.sequence === 'SE' || this.params.sequence === 'IR') {
            seAnnotation.style.display = 'block';
            greAnnotation.style.display = 'none';
        } else {
            seAnnotation.style.display = 'none';
            greAnnotation.style.display = 'block';
        }

        // Update parameter badge with T2 values
        const r2Badge = document.getElementById('r2-params');
        if (r2Badge) {
            r2Badge.textContent = say`WM: T2=${t2}ms → T2*=${t2star.toFixed(0)}ms (R2′=${r2prime.toFixed(1)} s⁻¹ at ${this.params.b0} T)`;
        }
    }

    updateRFTimeline() {
        const svg = document.getElementById('rf-gradient-timeline');
        const seq = this.params.sequence;
        const frame = this.phaseWheelFrame;
        const ns = 'http://www.w3.org/2000/svg';

        // Sequence colors
        const seqColors = {
            'SE': '#3b82f6',
            'GRE': '#10b981',
            'IR': '#a855f7'
        };
        const seqColor = seqColors[seq];

        // Clear SVG
        svg.innerHTML = '';

        // Dark background with gradient
        const defs = document.createElementNS(ns, 'defs');
        const bgGrad = document.createElementNS(ns, 'linearGradient');
        bgGrad.setAttribute('id', 'timelineBg');
        bgGrad.setAttribute('x1', '0%');
        bgGrad.setAttribute('y1', '0%');
        bgGrad.setAttribute('x2', '0%');
        bgGrad.setAttribute('y2', '100%');
        bgGrad.innerHTML = `
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0f172a"/>
        `;
        defs.appendChild(bgGrad);

        // Glow filter
        const glowFilter = document.createElementNS(ns, 'filter');
        glowFilter.setAttribute('id', 'timelineGlow');
        glowFilter.innerHTML = `
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        `;
        defs.appendChild(glowFilter);
        svg.appendChild(defs);

        const bg = document.createElementNS(ns, 'rect');
        bg.setAttribute('width', '800');
        bg.setAttribute('height', '200');
        bg.setAttribute('fill', 'url(#timelineBg)');
        bg.setAttribute('rx', '8');
        svg.appendChild(bg);

        // Row configuration - 5 rows now: RF, Gz, Gy, Gx, Signal
        const rfY = 30;
        const gzY = 60;
        const gyY = 95;
        const gxY = 130;
        const signalY = 160;
        const axisY = 185;

        // Row labels
        this.addTimelineLabel(svg, 25, rfY, 'RF', seqColor);
        this.addTimelineLabel(svg, 25, gzY, 'Gz', '#22c55e');  // Slice select
        this.addTimelineLabel(svg, 25, gyY, 'Gy', '#eab308');  // Phase encode
        this.addTimelineLabel(svg, 25, gxY, 'Gx', '#60a5fa');  // Frequency encode
        this.addTimelineLabel(svg, 25, signalY, 'Sig', '#ef4444');

        // Horizontal guide lines
        [rfY, gzY, gyY, gxY, signalY].forEach(y => {
            const line = document.createElementNS(ns, 'line');
            line.setAttribute('x1', '50');
            line.setAttribute('y1', y);
            line.setAttribute('x2', '780');
            line.setAttribute('y2', y);
            line.setAttribute('stroke', 'rgba(148, 163, 184, 0.2)');
            line.setAttribute('stroke-width', '1');
            svg.appendChild(line);
        });

        const startX = 70;
        const endX = 760;
        const totalWidth = endX - startX;

        // Schematic event positions (x = centre of each pulse/echo). Time 0 = centre of the first RF pulse.
        // Every echo sits at the centre of its readout lobe; the readout prephaser has half the readout area.
        const t0 = startX + 15; // RF pulses are drawn 30 px wide starting at x
        const layout = {
            // SE: 90° — TE/2 — 180° — TE/2 — echo
            SE: { c180: t0 + 200, echo: t0 + 400 },
            // GRE (spoiled): α — prephaser (−) — readout (+), echo where the two areas cancel
            GRE: { readStart: t0 + 125, echo: t0 + 185 },
            // IR-SE (FLAIR/STIR): 180° inversion — TI — 90° — TE/2 — 180° — TE/2 — echo
            IR: { exc: t0 + 300, c180: t0 + 430, echo: t0 + 560 }
        }[seq];

        // Map phase-wheel frames to the matching event on the timeline (piecewise linear)
        const keyframes = {
            SE: [[0, startX], [1, t0], [8, layout.c180], [15, layout.echo]],
            GRE: [[0, startX], [1, t0], [7, layout.readStart], [15, layout.echo]],
            IR: [[0, startX], [1, t0], [9, layout.exc - 8], [10, layout.exc + 8], [12, layout.c180], [15, layout.echo]]
        }[seq];
        let currentTimeX = keyframes[keyframes.length - 1][1];
        for (let i = 1; i < keyframes.length; i++) {
            const [f0, x0] = keyframes[i - 1];
            const [f1, x1] = keyframes[i];
            if (frame <= f1) {
                currentTimeX = x0 + (x1 - x0) * (frame - f0) / (f1 - f0);
                break;
            }
        }

        // Draw current time indicator (vertical line synced with phase wheel)
        const timeIndicator = document.createElementNS(ns, 'line');
        timeIndicator.setAttribute('x1', currentTimeX);
        timeIndicator.setAttribute('y1', 15);
        timeIndicator.setAttribute('x2', currentTimeX);
        timeIndicator.setAttribute('y2', axisY);
        timeIndicator.setAttribute('stroke', '#ef4444');
        timeIndicator.setAttribute('stroke-width', '2');
        timeIndicator.setAttribute('stroke-dasharray', '4,2');
        timeIndicator.setAttribute('filter', 'url(#timelineGlow)');
        svg.appendChild(timeIndicator);

        // Time indicator dot
        const timeDot = document.createElementNS(ns, 'circle');
        timeDot.setAttribute('cx', currentTimeX);
        timeDot.setAttribute('cy', axisY);
        timeDot.setAttribute('r', '5');
        timeDot.setAttribute('fill', '#ef4444');
        timeDot.setAttribute('filter', 'url(#timelineGlow)');
        svg.appendChild(timeDot);

        // Helpers: place RF pulses / gradient lobes by their centre
        const rf = (c, h, label, color) => this.addRFPulseDark(svg, c - 15, rfY, h, label, color);
        const lobe = (c, y, w, h, color, dir) => this.addGradientLobeDark(svg, c - w / 2, y, w, h, color, dir);

        if (seq === 'SE') {
            // Spin Echo timing
            const { c180, echo } = layout;

            // RF: 90° excitation
            rf(t0, 20, '90°', '#f59e0b');
            // RF: 180° refocusing at TE/2
            rf(c180, 28, '180°', '#a855f7');

            // Gz: Slice select during RF pulses
            lobe(t0, gzY, 40, 18, '#22c55e', 'up');
            lobe(t0 + 30, gzY, 20, 10, '#22c55e', 'down'); // Rephaser
            lobe(c180, gzY, 40, 18, '#22c55e', 'up');

            // Gy: Phase encoding (short blip)
            lobe(t0 + 100, gyY, 30, 15, '#eab308', 'up');

            // Gx: Frequency encode (prephase + readout)
            // The prephaser comes BEFORE the 180°, which inverts its phase → same polarity as the readout
            lobe(t0 + 100, gxY, 60, 18, '#60a5fa', 'up');   // Prephaser (half the readout area)
            lobe(echo, gxY, 120, 18, '#60a5fa', 'up');      // Readout, centred on the echo

            // Signal echo
            this.addSignalEchoDark(svg, echo, signalY, seqColor);

            // TE/2 and TE markers (180° exactly midway between 90° and echo)
            this.addTimeMarkerDark(svg, c180, 12, axisY, '');
            this.addTimeMarkerDark(svg, echo, 12, axisY, 'TE', seqColor);
            this.addTimeSpanDark(svg, t0, c180, 176, 'TE/2');
            this.addTimeSpanDark(svg, c180, echo, 176, 'TE/2');

        } else if (seq === 'GRE') {
            // Gradient Echo timing
            const { readStart, echo } = layout;
            const readWidth = 2 * (echo - readStart);

            // RF: α excitation
            const pulseHeight = 12 + (this.params.fa / 180) * 16;
            rf(t0, pulseHeight, `${Math.round(this.params.fa)}°`, '#f59e0b');

            // Gz: Slice select
            lobe(t0, gzY, 40, 16, '#22c55e', 'up');
            lobe(t0 + 30, gzY, 20, 8, '#22c55e', 'down');

            // Gy: Phase encoding
            lobe(readStart - 30, gyY, 40, 12, '#eab308', 'up');

            // Gx: Bipolar (dephase then rephase) - no 180°, so the prephaser is negative
            lobe(readStart - 30, gxY, readWidth / 2, 16, '#60a5fa', 'down'); // Prephaser (half area)
            lobe(echo, gxY, readWidth, 16, '#60a5fa', 'up');                  // Readout, centred on the echo

            // Gz: Spoiler after the readout (spoiled GRE / FLASH, as in the signal model)
            lobe(echo + readWidth / 2 + 40, gzY, 40, 16, '#22c55e', 'up');
            this.addTimelineText(svg, echo + readWidth / 2 + 40, gzY + 12, 'spoiler', 'middle', '12px', '#22c55e');

            // Signal echo (smaller due to T2*)
            this.addSignalEchoDark(svg, echo, signalY, seqColor, 0.7);

            // TE marker
            this.addTimeMarkerDark(svg, echo, 12, axisY, 'TE', seqColor);
            this.addTimeSpanDark(svg, t0, echo, 176, 'TE', seqColor);

        } else { // IR
            // Inversion Recovery timing: IR spin echo (how FLAIR/STIR are acquired), consistent
            // with the signal model's e^(-TE/T2) (the 180° refocuses static dephasing)
            const { exc, c180, echo } = layout;

            // RF: 180° inversion
            rf(t0, 28, '180° inv', '#ef4444');

            // RF: excitation at TI, then 180° refocusing at TI + TE/2
            rf(exc, 20, `${Math.round(this.params.fa)}°`, '#f59e0b');
            rf(c180, 28, '180°', '#a855f7');

            // Gz: Slice select during inversion, excitation and refocusing
            lobe(t0, gzY, 40, 16, '#22c55e', 'up');
            lobe(exc, gzY, 40, 14, '#22c55e', 'up');
            lobe(exc + 29, gzY, 18, 7, '#22c55e', 'down'); // Rephaser
            lobe(c180, gzY, 40, 14, '#22c55e', 'up');

            // Gy: Phase encoding after excitation
            lobe(exc + 65, gyY, 40, 12, '#eab308', 'up');

            // Gx: Prephaser before the 180° (same polarity as readout) + readout centred on the echo
            lobe(exc + 65, gxY, 50, 14, '#60a5fa', 'up');
            lobe(echo, gxY, 100, 14, '#60a5fa', 'up');

            // Signal echo
            this.addSignalEchoDark(svg, echo, signalY, seqColor);

            // TI and TE markers (TI from inversion to excitation, TE from excitation to echo)
            this.addTimeMarkerDark(svg, exc, 12, axisY, '', '#a855f7');
            this.addTimeMarkerDark(svg, c180, 12, axisY, '');
            this.addTimeMarkerDark(svg, echo, 12, axisY, 'TI + TE', seqColor);
            this.addTimeSpanDark(svg, t0, exc, 176, 'TI', '#a855f7');
            this.addTimeSpanDark(svg, exc, c180, 176, 'TE/2');
            this.addTimeSpanDark(svg, c180, echo, 176, 'TE/2');
        }

        // Time axis
        const axis = document.createElementNS(ns, 'line');
        axis.setAttribute('x1', startX - 10);
        axis.setAttribute('y1', axisY);
        axis.setAttribute('x2', endX + 10);
        axis.setAttribute('y2', axisY);
        axis.setAttribute('stroke', '#64748b');
        axis.setAttribute('stroke-width', '1');
        svg.appendChild(axis);

        // Arrow at end
        const arrow = document.createElementNS(ns, 'polygon');
        arrow.setAttribute('points', `${endX + 10},${axisY} ${endX + 5},${axisY - 3} ${endX + 5},${axisY + 3}`);
        arrow.setAttribute('fill', '#64748b');
        svg.appendChild(arrow);

        // Time labels
        this.addTimelineText(svg, startX + 15, axisY + 12, '0', 'middle', '12px', '#64748b');
        this.addTimelineText(svg, endX - 20, axisY + 12, 'TR', 'middle', '12px', '#64748b');

        // Update parameter badge
        const timelineBadge = document.getElementById('timeline-params');
        if (timelineBadge) {
            const params = [`TR=${this.params.tr}ms`, `TE=${this.params.te}ms`];
            if (seq === 'IR') params.push(`TI=${this.params.ti}ms`);
            if (seq === 'GRE' || seq === 'IR') params.push(`FA=${Math.round(this.params.fa)}°`);
            timelineBadge.textContent = params.join(' | ');
        }
    }

    // Dark theme versions of timeline helpers
    addRFPulseDark(svg, x, y, height, label, color) {
        const ns = 'http://www.w3.org/2000/svg';
        const width = 30;

        // Sinc-like pulse shape
        const path = document.createElementNS(ns, 'path');
        const d = `M ${x} ${y} Q ${x + width * 0.25} ${y - height} ${x + width * 0.5} ${y - height} Q ${x + width * 0.75} ${y - height} ${x + width} ${y}`;
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '3');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('filter', 'url(#timelineGlow)');
        svg.appendChild(path);

        // Label
        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', x + width / 2);
        text.setAttribute('y', y - height - 5);
        text.setAttribute('font-size', '12');
        text.setAttribute('font-weight', '600');
        text.setAttribute('fill', color);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-family', 'Inter, sans-serif');
        text.textContent = label;
        svg.appendChild(text);
    }

    addGradientLobeDark(svg, x, y, w, h, color, direction) {
        const ns = 'http://www.w3.org/2000/svg';
        const yOffset = direction === 'up' ? -h : 0;
        const points = direction === 'up'
            ? `${x},${y} ${x + w * 0.15},${y + yOffset} ${x + w * 0.85},${y + yOffset} ${x + w},${y}`
            : `${x},${y} ${x + w * 0.15},${y + h} ${x + w * 0.85},${y + h} ${x + w},${y}`;

        const polygon = document.createElementNS(ns, 'polygon');
        polygon.setAttribute('points', points);
        polygon.setAttribute('fill', color);
        polygon.setAttribute('fill-opacity', '0.3');
        polygon.setAttribute('stroke', color);
        polygon.setAttribute('stroke-width', '1.5');
        svg.appendChild(polygon);
    }

    addSignalEchoDark(svg, x, y, color, scale = 1) {
        const ns = 'http://www.w3.org/2000/svg';
        const width = 50 * scale;
        const height = 18 * scale;

        // Echo shape
        const path = document.createElementNS(ns, 'path');
        const d = `M ${x - width / 2} ${y} Q ${x - width / 4} ${y - height * 0.3} ${x} ${y - height} Q ${x + width / 4} ${y - height * 0.3} ${x + width / 2} ${y}`;
        path.setAttribute('d', d);
        path.setAttribute('fill', color);
        path.setAttribute('fill-opacity', '0.4');
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '2');
        path.setAttribute('filter', 'url(#timelineGlow)');
        svg.appendChild(path);
    }

    addTimeMarkerDark(svg, x, y1, y2, label, color = '#94a3b8') {
        const ns = 'http://www.w3.org/2000/svg';

        // Vertical dashed line
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', x);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', '1');
        line.setAttribute('stroke-dasharray', '3,2');
        line.setAttribute('opacity', '0.6');
        svg.appendChild(line);

        // Label (optional)
        if (!label) return;
        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y1 - 3);
        text.setAttribute('font-size', '12');
        text.setAttribute('font-weight', '500');
        text.setAttribute('fill', color);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-family', 'Inter, sans-serif');
        text.textContent = label;
        svg.appendChild(text);
    }

    // Horizontal interval bar |←label→| showing where a timing parameter is measured from/to
    addTimeSpanDark(svg, x1, x2, y, label, color = '#94a3b8') {
        const ns = 'http://www.w3.org/2000/svg';
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', `M ${x1} ${y - 3} V ${y + 3} M ${x1} ${y} H ${x2} M ${x2} ${y - 3} V ${y + 3}`);
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '1');
        path.setAttribute('fill', 'none');
        path.setAttribute('opacity', '0.8');
        svg.appendChild(path);

        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', (x1 + x2) / 2);
        text.setAttribute('y', y - 3);
        text.setAttribute('font-size', '12');
        text.setAttribute('font-weight', '600');
        text.setAttribute('fill', color);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-family', 'Inter, sans-serif');
        text.textContent = label;
        svg.appendChild(text);
    }

    addTimelineLabel(svg, x, y, text, color) {
        const ns = 'http://www.w3.org/2000/svg';
        const label = document.createElementNS(ns, 'text');
        label.setAttribute('x', x);
        label.setAttribute('y', y + 4);
        label.setAttribute('font-size', '14');
        label.setAttribute('font-weight', '600');
        label.setAttribute('fill', color);
        label.textContent = text;
        svg.appendChild(label);
    }

    addRFPulse(svg, x, y, height, label, color) {
        const ns = 'http://www.w3.org/2000/svg';
        const width = 35;

        // Sinc-like pulse shape
        const path = document.createElementNS(ns, 'path');
        const d = `M ${x} ${y}
                   Q ${x + width * 0.25} ${y - height} ${x + width * 0.5} ${y - height}
                   Q ${x + width * 0.75} ${y - height} ${x + width} ${y}`;
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '4');
        path.setAttribute('stroke-linecap', 'round');
        svg.appendChild(path);

        // Label
        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', x + width / 2);
        text.setAttribute('y', y - height - 8);
        text.setAttribute('font-size', '12');
        text.setAttribute('font-weight', '700');
        text.setAttribute('fill', color);
        text.setAttribute('text-anchor', 'middle');
        text.textContent = label;
        svg.appendChild(text);
    }

    addSignalEcho(svg, x, y, color, scale = 1) {
        const ns = 'http://www.w3.org/2000/svg';
        const width = 60 * scale;
        const height = 25 * scale;

        // Echo shape (Gaussian-like)
        const path = document.createElementNS(ns, 'path');
        const d = `M ${x - width / 2} ${y}
                   Q ${x - width / 4} ${y - height * 0.3} ${x} ${y - height}
                   Q ${x + width / 4} ${y - height * 0.3} ${x + width / 2} ${y}`;
        path.setAttribute('d', d);
        path.setAttribute('fill', color);
        path.setAttribute('fill-opacity', '0.3');
        path.setAttribute('stroke', color);
        path.setAttribute('stroke-width', '2');
        svg.appendChild(path);
    }

    addTimeMarker(svg, x, y1, y2, label, color = '#64748b') {
        const ns = 'http://www.w3.org/2000/svg';

        // Vertical dashed line
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', x);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', '1.5');
        line.setAttribute('stroke-dasharray', '4,3');
        svg.appendChild(line);

        // Label
        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y1 - 5);
        text.setAttribute('font-size', '10');
        text.setAttribute('font-weight', '600');
        text.setAttribute('fill', color);
        text.setAttribute('text-anchor', 'middle');
        text.textContent = label;
        svg.appendChild(text);
    }

    updateMechanicsColors(seq) {
        // Set sequence-specific colors for mechanics tab
        const colors = {
            'SE': '#3b82f6',   // Blue
            'GRE': '#10b981',  // Green
            'IR': '#a855f7'    // Purple
        };
        const color = colors[seq] || '#3b82f6';

        // Update panel title colors via CSS custom property
        document.documentElement.style.setProperty('--seq-color', color);
    }

    addRFBlock(svg, x, y, w, h, color, label) {
        const ns = 'http://www.w3.org/2000/svg';
        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', x);
        rect.setAttribute('y', y);
        rect.setAttribute('width', w);
        rect.setAttribute('height', h);
        rect.setAttribute('fill', color);
        rect.setAttribute('stroke', '#1e293b');
        rect.setAttribute('stroke-width', '1');
        rect.setAttribute('rx', '4');
        svg.appendChild(rect);

        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', x + w / 2);
        text.setAttribute('y', y + h / 2 + 4);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('fill', '#fff');
        text.textContent = label;
        svg.appendChild(text);
    }

    addGradientLobe(svg, x, y, w, h, color, direction) {
        const ns = 'http://www.w3.org/2000/svg';
        const points = direction === 'down'
            ? `${x},${y} ${x + w / 2},${y + h} ${x + w},${y}`
            : `${x},${y + h} ${x + w / 2},${y} ${x + w},${y + h}`;

        const polygon = document.createElementNS(ns, 'polygon');
        polygon.setAttribute('points', points);
        polygon.setAttribute('fill', color);
        polygon.setAttribute('stroke', '#1e40af');
        polygon.setAttribute('stroke-width', '1.5');
        svg.appendChild(polygon);
    }

    addEchoMarker(svg, x, y1, y2, label) {
        const ns = 'http://www.w3.org/2000/svg';
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', x);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', '#ef4444');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-dasharray', '5,5');
        svg.appendChild(line);

        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y1 - 5);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '13');
        text.setAttribute('font-weight', '600');
        text.setAttribute('fill', '#ef4444');
        text.textContent = label;
        svg.appendChild(text);
    }

    addTimelineText(svg, x, y, text, anchor = 'start', size = '14px', color = '#475569') {
        const ns = 'http://www.w3.org/2000/svg';
        const textEl = document.createElementNS(ns, 'text');
        textEl.setAttribute('x', x);
        textEl.setAttribute('y', y);
        textEl.setAttribute('text-anchor', anchor);
        textEl.setAttribute('font-size', size);
        textEl.setAttribute('fill', color);
        textEl.textContent = say(text);
        svg.appendChild(textEl);
    }
}

// Initialize
const app = new MRPhysics();
app.init();
