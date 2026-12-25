# MR Physics Educational Tools

**[Live Demo](https://znee.github.io/MRphysics_simulation/)** · [English](https://znee.github.io/MRphysics_simulation/?lang=en) · [한국어](https://znee.github.io/MRphysics_simulation/?lang=ko)

Interactive web-based educational tools for understanding MRI physics fundamentals, from signal generation to image reconstruction and spectroscopy. Written for medical students and radiology residents.

## Course Overview

| Part | Lesson | Question |
|---|---|---|
| 1 Signal | [NMR signal](https://znee.github.io/MRphysics_simulation/part1/) | Where does the MR signal come from? |
| 2 Contrast | [2.1 Image weighting](https://znee.github.io/MRphysics_simulation/part2/weighting.html) | What decides how bright a tissue is? |
| | [2.2 Tissue contrast](https://znee.github.io/MRphysics_simulation/part2/) | Why is a tissue bright or dark? |
| 3 Encoding | [3.1 Fourier transform](https://znee.github.io/MRphysics_simulation/part3/fourier.html) | How do waves become a spectrum and an image? |
| | [3.2 Gradient encoding](https://znee.github.io/MRphysics_simulation/part3/) | How does the scanner know where a signal comes from? |
| 4 k-Space | [4.1 k-space geometry](https://znee.github.io/MRphysics_simulation/part4/geometry.html) | What is measured, and in which order? |
| | [4.2 Image quality & artifacts](https://znee.github.io/MRphysics_simulation/part4/) | What limits an image, and what goes wrong? |
| 5 Susceptibility | [Field maps & QSM](https://znee.github.io/MRphysics_simulation/part5/) | How do iron, blood and calcium change the field? |
| 6 Spectroscopy | [MR spectroscopy](https://znee.github.io/MRphysics_simulation/part6/) | What is the tissue made of? |

Every page has the same course bar, so the parts can be followed in order or opened one by one. The guided lessons (Parts 1, 2.1, 3, 4.1 and 6) share one layout: one question per step, an optional prediction before the answer, one or two main controls, a caption that explains the current state, and a scrubber to stop the animation at any moment.

---

## Part 1: NMR Signal

**[Launch Part 1](https://znee.github.io/MRphysics_simulation/part1/)**

Six short steps from the magnet to the first echoes, plus one advanced step.

### Steps
1. **Magnet**: protons precess about B₀; T1 relaxation builds the net magnetization M, compared side by side at 0.5, 1.5, 3 and 7 T (real surplus shown, ≈ 4.9 ppm at 1.5 T)
2. **RF pulse**: the flip angle turns M into transverse signal, S ∝ sin α
3. **Rotating frame**: the same pulse seen from the room and from a turntable that turns with the RF
4. **Decay**: groups of protons spread (T2′) while each arrow gets shorter (T2), with a look inside one arrow
5. **Spin echo**: the 180° pulse reverses the order of the groups; the echo follows T2
6. **Gradient echo**: a gradient is reversed instead; the uneven field stays, so the echo follows T2*
- **Advanced, Off resonance**: effect of a frequency mismatch between protons and RF

Colours keep one meaning throughout: white = M, the sum and the signal; blue, grey, orange = slower, average, faster precession; aqua = T2; yellow = T2*.

### Physics Model
- **Relaxation**: Mz(t) = M₀(1 − e^(−t/T1)); Mxy decays with T2 and, with field offsets, T2*
- **T2\***: Lorentzian spread of field offsets, 1/T2* = 1/T2 + 1/T2′. The curves use the formula; the 9 to 21 arrows drawn are a coarse sample of it
- **Spin echo**: the 180° pulse refocuses static offsets, so the echo follows T2
- **Gradient echo**: only the gradient's own dephasing is refocused, so the echo follows T2*
- **Resonance**: rotation about B_eff = (ω₁, 0, ω₀ − ω_RF) in the rotating frame
- Precession is slowed for display; relaxation times are real

---

## Part 2: Contrast

### 2.1 Image Weighting

**[Launch Part 2.1](https://znee.github.io/MRphysics_simulation/part2/weighting.html)**

1. **Brightness**: TR and TE decide the brightness of CSF, grey matter, white matter and fat in a brain slice
2. **Steady state**: spoiled GRE and bSSFP over many TRs, Ernst angle

- **Spoiled GRE**: S = sin α (1−E1)/(1−E1 cos α), maximum at the Ernst angle
- **bSSFP** on resonance: S = sin α (1−E1)/(1−(E1−E2)cos α−E1·E2), just after the pulse

### 2.2 Tissue Contrast

**[Launch Part 2.2](https://znee.github.io/MRphysics_simulation/part2/)**

Demonstrates how MRI sequences produce different tissue contrasts based on T1, T2, and proton density.

### Features
- **Three MRI Sequences**: Spin Echo (SE), Gradient Echo (GRE), Inversion Recovery (IR)
- **Real-time Visualization**: Brain phantom with dynamic signal calculations
- **Signal vs Parameter Charts**: Explore how TR, TE, TI affect tissue contrast (IR charts plot only valid timings, TR ≥ TI + TE)
- **Field Strength**: B₀ changes tissue T1 and R2′; tissue cards show the field-adjusted T1 (and T2* in GRE)
- **Sequence Mechanics Tab**: Phase wheel, T2/T2* decay curves, pulse diagrams for SE, spoiled GRE and IR-SE (echo centered in the readout, TE/TI interval bars)
- **Clinical Presets**: T1W, T2W, T2*W, FLAIR, STIR

### Physics Model
- **SE**: S = PD · (1 - e^(-TR/T1)) · e^(-TE/T2)
- **GRE**: spoiled steady state (Ernst), T2* = 1/(R2 + R2′); R2′ in s⁻¹ set at 1.5 T (default 5 → WM T2* ≈ 57 ms) and ∝ B₀
- **IR** (inversion-recovery spin echo, as in FLAIR/STIR): S = PD·sinα·|1 − 2e^(−TI/T1) + e^(−TR/T1)| / (1 − e^(−TR/T1)cosα) · e^(−TE/T2) (the refocusing 180° inverts the residual Mz·cosα); null point TI = T1·ln[2/(1 + e^(−TR/T1))]
- **B₀ dependence**: T1(B₀) ≈ T1(1.5 T)·(B₀/1.5)^b (b ≈ 0.38 WM/GM, approx. after Rooney et al., MRM 2007; ≈ 0.2 fat; ≈ 0 CSF); R2′ ∝ B₀; T2 field-independent (simplification); signal ∝ B₀

---

## Part 3: Encoding

### 3.1 Fourier Transform

**[Launch Part 3.1](https://znee.github.io/MRphysics_simulation/part3/fourier.html)**

1. **Waves add up**: mix three tones and compare the sum with its spectrum
2. **Find a frequency**: wind the signal around a circle at a test frequency; the average is the spectrum
3. **Short means broad**: linewidth = 1/(π·T2*)
4. **Sampling**: sampling rate sets the bandwidth (aliasing), duration sets the frequency resolution
5. **Images are waves**: rebuild a brain slice from stripe patterns, coarse to fine

### 3.2 Gradient Encoding

**[Launch Part 3.2](https://znee.github.io/MRphysics_simulation/part3/)**

How the three gradients turn position into frequency and phase. The tabs follow the pulse sequence.

> Reference: J Magn Reson Imaging 35:1038-1054 (2012) "Physics of MRI: A Primer"

### Features
- **1. Slice selection**: Gz makes the Larmor frequency vary with z; the RF bandwidth selects a slab of thickness Δz = BW/(γ̄Gz); sinc pulse ↔ slice profile Fourier pair
- **2. Frequency encoding**: Each position "sings its own pitch" (f = γ̄·Gx·x); the received signal is the chord; its Fourier transform is the 1D profile. FOV = BW/(γ̄Gx), Δx = FOV/N, and objects wider than the FOV alias (wrap)
  - Receiver noise per sample ∝ √BW: narrowing the bandwidth (longer readout) raises SNR (relative SNR ∝ Δx·√T_acq); optional "Lock FOV" rescales Gx as a scanner does
- **3. Phase and frequency gradients**: the phase of every voxel under Gx and Gy
- **4. Readout → k-space → image**: Watch every voxel's own signal during each readout, the coil summing them into one k-space sample at a time, k-space filling line by line — then the inverse Fourier transform rebuilding the image one spatial-frequency pattern at a time, centre-out (coarse → fine) or in scan order (the final image is the same; a scanner does it at once with an FFT)
  - Receiver noise (σ per k-space sample, averages/NEX): noise enters at the coil, so after the inverse FT it spreads evenly over all voxels and the background is no longer black; SNR = mean(object)/SD(background) is compared with the expected N·√NEX/σ
- **Explanations**: tabs 1, 2 and 4 each have a panel guide, "Try this" experiments, key points and a common misconception
- **Moon-Phase Spheres**: Each spin's phase is displayed as a moon-like illumination pattern
  - Phase 0 = Full moon (all white) → Phase π = New moon (all dark)
  - The illuminated area changes smoothly like lunar phases
- **Animate Readout**: Toggle to see phase evolution as kx sweeps from −N/2 to +N/2 during signal acquisition
- **Readout Signal**: Watch the signal graph form an echo (sinc-shaped peak at kx = 0) as spins rephase and dephase
- **Vector Sum**: Watch how individual spins combine into net signal

### Physics Model
- **Phase Equation**: φ(x,y) = γ · (Gx·x + Gy·y) · t
- **K-Space Units**: k in cycles per FOV — phase-encode step m puts m cycles of phase twist across the FOV; at k = N/2 neighboring voxels differ by π
- **Moon-Phase Visualization**: illumination = (1 + cos(φ)) / 2, with terminator ellipse width = |cos(φ)| · radius
- **K-Space Sampling**: S(kx,ky) = Σ ρ(x,y) · e^(-i2π(kx·x + ky·y)); reconstruction ρ = (1/N²) Σ S · e^(+i2π(kx·x + ky·y))
- **Frequency Encoding**: Applied during readout → continuous phase accumulation → oscillating signal
- **Phase Encoding**: Applied before readout → fixed phase imprint → constant magnitude shift
- **Slice Selection**: f(z) = γ̄·Gz·z; BW = TBW/T; Δz = BW/(γ̄Gz); profile ≈ |FT of B₁(t)| (small-tip approximation)

---

## Part 4: k-Space

### 4.1 k-Space Geometry

**[Launch Part 4.1](https://znee.github.io/MRphysics_simulation/part4/geometry.html)**

1. **One point**: click in k-space and see the stripe pattern on the patient, the sum of all voxels, and the stored value
2. **Trajectories**: line by line, EPI, radial and spiral, with the gradients that draw them
3. **FOV & pixel size**: Δk = 1/FOV and pixel = FOV/matrix; shrink the FOV to see wrap-around
4. **Centre & edge**: keep only the centre or the edge, or combine a T2-weighted centre with a T1-weighted edge

### 4.2 Image Quality & Artifacts

**[Launch Part 4.2](https://znee.github.io/MRphysics_simulation/part4/)**

The page opens with a finished image. Watch k-space fill line by line, change the protocol, or choose an artifact.

### Features
- **Artifact examples**, each with appearance, cause and remedy: wrap-around, motion ghosts, Gibbs ringing, chemical shift, susceptibility, EPI distortion, spike
- **Scan protocol**: matrix, averages (NEX), TR, echo train length and bandwidth, with scan time, relative SNR and pixel size
- **Fewer lines**: undersampling (R = 2-4) with or without parallel imaging, partial Fourier (6/8, 5/8) with symmetry filling or zero filling
- **k-space inspection**: hover over k-space to see the stripe pattern of a point
- **Objects**: head (brain, skull, scalp fat), brain, circle, square, and a hidden easter egg

### Physics Model
- **Scan time** = TR × phase-encoding lines × averages ÷ echo train length (single-shot EPI: TR × averages)
- **SNR** ∝ voxel area × √samples × √averages ÷ √bandwidth: doubling the matrix halves SNR
- **Off-resonance** moves a proton by f/BW of the FOV along frequency encoding, or by f × echo spacing along phase encoding in EPI (0.6 ms per line, divided by R with parallel imaging)
- **Fat** is 440 Hz below water (3.5 ppm at 3 T)
- **Clip or air pocket**: dipole field in the plane through its centre; in gradient echo, dephasing across a 5 mm slice at TE 20 ms
- **Partial Fourier** uses S(−k) = S*(k) for real images

### Simplifications
- The SNR shown follows the √samples rule. With symmetry-filled partial Fourier the simulated noise is about 5% higher than that rule predicts.
- TR and echo train length change only the scan time here; their effect on contrast is shown in Part 2.
- Parallel imaging is idealized: skipped lines are recovered exactly, and noise is raised so that SNR = SNR_full/(g·√R) with g = 1 + 0.1·(R − 1). A real SENSE or GRAPPA reconstruction uses coil sensitivities, leaves some residual aliasing, and has a g-factor that varies over the image.

---

## Part 5: QSM & Susceptibility

**[Launch Part 5](https://znee.github.io/MRphysics_simulation/part5/)**

Explores Quantitative Susceptibility Mapping (QSM) physics, including dipole field perturbation and solving the ill-posed inverse problem.

### Features
- **3D Phantom Visualization**: Interactive 3D view with slice plane navigation
- **Full 3D Simulation**: Complete 3D FFT with proper dipole kernel
- **B₀ Direction Control**: Adjustable B₀ angle (-90° to +90°) to visualize cone-of-silence rotation
- **Multiple Object Shapes**: Sphere, Cube, Cylinder, Ellipsoid with random orientations
- **Susceptibility Sources**: Paramagnetic (+χ, red) and Diamagnetic (-χ, blue) objects
- **Forward Model**: 3D dipole convolution generates realistic phase maps
- **Inverse Problem**: Tikhonov regularization and Truncated K-Space Division (TKD)
- **Realistic Artifacts**: Cone-of-silence streaking from ill-conditioned k-space regions

### Physics Model
- **3D Dipole Kernel**: D(k) = 1/3 - k_B₀²/|k|² where k_B₀ is the k-component along B₀
- **Forward Model**: field shift Δb = F⁻¹{D(k) · F{χ}} using 3D FFT (ppm); measured phase φ = γ·B₀·TE·Δb
- **Tikhonov**: χ = F⁻¹{D/(D² + λ) · F{Δb}}
- **TKD**: |D| below the threshold (slider value, typically 0.1–0.2) is clamped to the threshold before division
- **Cone of Silence**: Magic angle at θ ≈ 54.7° where D(k) = 0

### Volume Dimensions & Computational Notes
- **FOV**: 128×128×128 mm (isotropic physical space)
- **Resolution**: 128×128×64 voxels (fixed for performance)
- **3D FFT Complexity**: O(N³ log N) - full 3D simulation requires ~1M voxel operations
- **Why Z=64?**: Browser-based JavaScript has limited computational power. A 128³ volume would require 2M voxels and significantly longer processing time. The 128×128×64 configuration provides a good balance between realistic 3D dipole physics and interactive performance.
- **Anisotropic Voxels**: With Z=64, each Z voxel represents 2mm (vs 1mm in XY), simulating clinical thick-slice acquisitions. The dipole kernel uses physical k (cycles/mm), so the 2 mm slices do not distort the field pattern or the 54.7° cone

### Simplifications
Phase unwrapping, background field removal, and multi-echo combination are omitted.
See [QSM Consensus Organization Committee, MRM 2024](https://onlinelibrary.wiley.com/doi/full/10.1002/mrm.30006) for the complete clinical QSM pipeline.

---

## Part 6: MR Spectroscopy

**[Launch Part 6](https://znee.github.io/MRphysics_simulation/part6/)**

1. **Chemical shift**: electrons shield the nucleus; Hz grow with B₀, ppm stay the same
2. **FID to spectrum**: record the signal of one voxel and watch the spectrum sharpen
3. **Good or bad?**: water suppression, shimming, voxel size and averages
4. **Echo time**: short, 144 ms and 288 ms; lactate turns upside down at 144 ms
5. **Read a spectrum**: four cases to solve against normal white matter

### Physics Model
- ¹H PRESS at 3 T (field strength adjustable in step 1); each metabolite is an exponentially decaying signal with its own shift, T2 and proton number
- **Lactate** doublet, J ≈ 7 Hz: in phase at TE 288 ms, inverted at 144 ms
- **SNR** ∝ voxel volume × √averages
- Concentrations are typical textbook values and the four cases are synthetic teaching examples, not patient data

---

## How to Use

### Online
Visit the [Live Demo](https://znee.github.io/MRphysics_simulation/) and start with Part 1.

### Local
1. Clone this repository
2. Open `index.html` in a modern browser, or
3. Navigate directly to a lesson, for example `part1/index.html` or `part4/geometry.html`

### Language
The site is available in English and Korean. The Korean text explains in Korean and keeps the technical terms in English, as they are used in the reading room. A browser set to Korean opens the Korean version; the button in the course bar switches, and the choice is remembered, separately for each browser tab. Add `?lang=ko` or `?lang=en` to any address to share a page in one language.

### Editing the Korean text
The pages and scripts are written in English. The Korean is in the `ko.js` files next to them (`common/ko.js` for the course bar and buttons, `part1/ko.js`, `part3/fourier.ko.js` and so on), as pairs of the English text and its Korean.

- To improve a Korean sentence, edit its Korean line.
- After changing an English sentence, change the English line of its pair as well. Until then the page shows the new English sentence.
- To find texts without Korean, open the page in Korean, visit its steps, and type `I18N.missing` in the browser console.

## Technologies

- Pure HTML/CSS/JavaScript (no frameworks, no build step)
- `common/`: shared FFT, plots, lesson layout, spin view, brain phantom, course navigation and translation (`i18n.js`). To add a lesson, add it to `COURSE` in `common/course.js` and to `index.html`
- [Chart.js](https://www.chartjs.org/) for interactive plotting (Part 2)
- [Three.js](https://threejs.org/) for 3D visualization (Part 5)
- [MathJax](https://www.mathjax.org/) for LaTeX rendering (Parts 3.2 and 5)
- Canvas API for image processing
- SVG for anatomical visualization

## Browser Compatibility

Works best in modern browsers with ES6+ support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Safari Note
Safari's "Advanced Tracking and Fingerprinting Protection" adds noise to canvas elements, which may cause visible artifacts (stippling pattern) in the brain phantom visualization (Part 2). This is intentional browser behavior for privacy protection, not a bug. To disable: Safari → Settings → Advanced → set "Advanced Tracking and Fingerprinting Protection" to "Private Browsing" only. This protection is enabled by default in Private Browsing mode and will be enabled for all browsing in future macOS/iOS versions.

## License

Educational use permitted. Created for medical physics teaching.

## Author

Jinhee Jang, MD, PhD
Department of Radiology, Seoul St. Mary's Hospital

## Acknowledgment

This work was supported by the National Research Foundation of Korea (NRF) funded by the Korean government (MSIT) (RS-2023-00208409)
