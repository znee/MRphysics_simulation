# MR Physics Educational Tools

**[Live Demo](https://znee.github.io/MRphysics_simulation/)** · [English](https://znee.github.io/MRphysics_simulation/?lang=en) · [한국어](https://znee.github.io/MRphysics_simulation/?lang=ko)

Interactive web-based educational tools for understanding MRI physics fundamentals, from signal generation to image reconstruction and spectroscopy. Written for medical students and radiology residents.

## Course Overview

| Part | Lesson | Question |
|---|---|---|
| 1 Signal | [NMR signal](https://znee.github.io/MRphysics_simulation/part1/) | Where does the MR signal come from? |
| 2 Contrast | [2.1 Tissue contrast](https://znee.github.io/MRphysics_simulation/part2/) | Why is a tissue bright or dark? |
| | [2.2 Inversion recovery](https://znee.github.io/MRphysics_simulation/part2/inversion.html) | How can one tissue be made to disappear? |
| | [2.3 Contrast agents](https://znee.github.io/MRphysics_simulation/part2/agent.html) | Why does a lesion light up after gadolinium? |
| | [2.4 Diffusion](https://znee.github.io/MRphysics_simulation/part2/diffusion.html) | How does moving water become contrast? |
| | [2.5 Flow](https://znee.github.io/MRphysics_simulation/part2/flow.html) | Why are vessels bright on one image and black on another? |
| 3 Encoding | [3.1 Fourier transform](https://znee.github.io/MRphysics_simulation/part3/fourier.html) | How do waves become a spectrum and an image? |
| | [3.2 Gradient encoding](https://znee.github.io/MRphysics_simulation/part3/) | How does the scanner know where a signal comes from? |
| 4 k-Space | [4.1 k-space geometry](https://znee.github.io/MRphysics_simulation/part4/geometry.html) | What is measured, and in which order? |
| | [4.2 Image quality & artifacts](https://znee.github.io/MRphysics_simulation/part4/) | What limits an image, and what goes wrong? |
| 5 Susceptibility | [Field maps & QSM](https://znee.github.io/MRphysics_simulation/part5/) | How do iron, blood and calcium change the field? |
| 6 Spectroscopy | [MR spectroscopy](https://znee.github.io/MRphysics_simulation/part6/) | What is the tissue made of? |

Every page has the same course bar, so the parts can be followed in order or opened one by one. The guided lessons (Parts 1, 2, 3, 4.1 and 6) share one layout: one question per step, an optional prediction before the answer, one or two main controls, a caption that explains the current state, and a scrubber to stop the animation at any moment.

---

## Part 1: NMR Signal

**[Launch Part 1](https://znee.github.io/MRphysics_simulation/part1/)**

Seven short steps from the magnet to echoes and the steady state, plus one advanced step.

### Steps
1. **Magnet**: protons precess about B₀; T1 relaxation builds the net magnetization M, compared side by side at 0.5, 1.5, 3 and 7 T (real surplus shown, ≈ 4.9 ppm at 1.5 T)
2. **RF pulse**: the flip angle turns M into transverse signal, S ∝ sin α
3. **Rotating frame**: the same pulse seen from the room and from a turntable that turns with the RF
4. **Decay**: groups of protons spread (T2′) while each arrow gets shorter (T2), with a look inside one arrow
5. **Spin echo**: the 180° pulse reverses the order of the groups; the echo follows T2
6. **Gradient echo**: a gradient is reversed instead; the effect of field inhomogeneity stays, so the echo follows T2*
7. **Steady state**: many pulses with a short TR; spoiled GRE and bSSFP settle where recovery balances tipping, Ernst angle
- **Advanced, Off resonance**: effect of a frequency mismatch between protons and RF

Colours keep one meaning throughout: white = M, the sum and the signal; blue, grey, orange = slower, average, faster precession; aqua = T2; yellow = T2*.

### Physics Model
- **Relaxation**: Mz(t) = M₀(1 − e^(−t/T1)); Mxy decays with T2 and, with field offsets, T2*
- **T2\***: Lorentzian spread of field offsets, 1/T2* = 1/T2 + 1/T2′. The curves use the formula; the 9 to 21 arrows drawn are a coarse sample of it
- **Spin echo**: the 180° pulse refocuses static offsets, so the echo follows T2
- **Gradient echo**: only the gradient's own dephasing is refocused, so the echo follows T2*
- **Spoiled GRE**: S = sin α (1−E1)/(1−E1 cos α), maximum at the Ernst angle
- **bSSFP** on resonance: S = sin α (1−E1)/(1−(E1−E2)cos α−E1·E2), just after the pulse
- **Resonance**: rotation about B_eff = (ω₁, 0, ω₀ − ω_RF) in the rotating frame
- Precession is slowed for display; relaxation times are real

---

## Part 2: Contrast

Five lessons. All of them use one table of tissues (`common/contrast.js`), so a tissue has the same values and the same colour everywhere. 2.1, 2.2 and 2.4 show the slice of a real head, 2.3 a segmented brain slice. Order of tissues: fat, white matter, grey matter, CSF (T1 gets longer). Colours: blue = T1, aqua = T2, yellow = T2*, orange = RF, violet = gradients, green = contrast agent; magenta = disease in 2.1 to 2.4 and blood in 2.5.

### 2.1 Tissue Contrast

**[Launch 2.1](https://znee.github.io/MRphysics_simulation/part2/)** · [Simulator with all settings](https://znee.github.io/MRphysics_simulation/part2/index.html#6)

1. **TR and T1**: how much of each tissue has grown back when the next pulse comes
2. **TE and T2**: how much signal is left at the echo
3. **Weighting**: a map of all TR and TE; protons × grown back × not faded = signal
4. **Lesion**: water makes T1 and T2 longer, so a lesion is dark on T1-weighted and bright on T2-weighted images
5. **T2\* and bleeds**: spin echo and gradient echo side by side, blooming
6. **All settings**: the free simulator. Presets T1, PD, T2, T1 GRE, T2* GRE; TR, TE, flip angle, B₀, R2′; curves against TR, TE and flip angle
- **Advanced, Flip angle**: why a short TR is not always T1-weighted

### 2.2 Inversion Recovery

**[Launch 2.2](https://znee.github.io/MRphysics_simulation/part2/inversion.html)**

1. **Null point**: after a 180° pulse every tissue passes through zero at its own time
2. **FLAIR**: CSF is black, lesions beside it become visible. T2-weighted image and FLAIR side by side at every TI, with M at the readout
3. **STIR**: fat is black, and so is everything with the T1 of fat
4. **PSIR**: magnitude image and PSIR side by side, in the brain and in a real heart with an infarct after gadolinium
- **Advanced, Double inversion**: CSF and white matter black at the same time

The anatomy is real, the signal is computed from the tissues in each voxel. `common/head_data.js` (also used by 2.1, 2.4, 3.1 and Part 4) was made from the 7 T head of a healthy volunteer, Lüsebrink et al., [OpenNeuro ds003563](https://doi.org/10.18112/openneuro.ds003563.v1.0.1) (CC0), split into white matter, grey matter, CSF and fat. `part2/heart_data.js` was made from a heart MRI of King's College London in the [Medical Segmentation Decathlon](http://medicaldecathlon.com/), Antonelli et al., [Nat Commun 2022](https://doi.org/10.1038/s41467-022-30695-9), and is therefore under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). All lesions and the infarct were added by hand.

### 2.3 Contrast Agents

**[Launch 2.3](https://znee.github.io/MRphysics_simulation/part2/agent.html)**

1. **Shorter T1**: water that meets gadolinium recovers sooner
2. **Leaky barrier**: why a lesion enhances and normal brain does not
3. **Before and after**: bright is not the same as enhancing; subtraction and head movement
4. **Too much agent**: at a high concentration T2 wins and the signal is lost

### 2.4 Diffusion

**[Launch 2.4](https://znee.github.io/MRphysics_simulation/part2/diffusion.html)**

1. **Random walk**: how far water gets in free fluid, normal tissue and swollen tissue
2. **Two gradients**: how a pair of gradient pulses turns movement into lost signal
3. **b-value & ADC**: from the lost signal to a number; image, ADC map and curves follow the slider
4. **Reading DWI**: restricted diffusion or T2 shine-through
- **Advanced, Fibre direction**: why white matter depends on the direction of the gradient

### 2.5 Flow

**[Launch 2.5](https://znee.github.io/MRphysics_simulation/part2/flow.html)**

1. **Inflow**: fresh blood is bright (time-of-flight MRA). Slab and maximum intensity projection of a real arterial tree
2. **Flow void**: blood that leaves the slice between the pulses gives no spin echo, shown in the carotid and vertebral arteries
3. **Phase contrast**: velocity from phase, VENC and aliasing in a slice through the neck

The anatomy is real, the signal of the blood is computed. `part2/flow_data.js` was made from public MRI data: head of a healthy volunteer, 7 T, Lüsebrink et al., [OpenNeuro ds003563](https://doi.org/10.18112/openneuro.ds003563.v1.0.1) (CC0); neck of a healthy volunteer, 3 T, Molinier et al., [OpenNeuro ds005616](https://doi.org/10.18112/openneuro.ds005616.v1.1.6) (CC0); axial T2 image of the neck, 1.5 T, [VAREPOP-APOLLO](https://doi.org/10.7937/ghkn-md15), The Cancer Imaging Archive, from the NCI Imaging Data Commons ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); evened out, noise around the neck removed).

### Physics Model
- **Spin echo**: S = PD · (1 − e^(−TR/T1)) · e^(−TE/T2)
- **Spoiled gradient echo**: steady state with the flip angle, T2* = 1/(R2 + R2′); R2′ in s⁻¹ set at 1.5 T (default 5) and ∝ B₀
- **Inversion recovery**: S = PD · (1 − 2e^(−TI/T1) + e^(−TR/T1)) · e^(−TE/T2) with its sign; null point TI = T1 · ln[2/(1 + e^(−TR/T1))]
- **Field strength**: T1(B₀) = T1(1.5 T) · (B₀/1.5)^b (b ≈ 0.38 WM and GM, after Rooney et al., MRM 2007; ≈ 0.2 fat; 0 CSF); T2 does not change (simplification)
- **Bleeds**: spheres with the field of a dipole; the signal is averaged over each voxel
- **Contrast agent**: 1/T1 and 1/T2 rise in proportion to the concentration (r1 4.5, r2 5.5 L/(mmol·s) at 1.5 T); leakage after Tofts, blood curve after Parker et al. (MRM 2006) with a slower tail
- **Diffusion**: random walk between cell walls that let little water through; signal e^(−b·ADC); short gradient pulses
- **Flow**: blood moves as a plug, in the phase image with a profile across the vessel; saturation pulse by pulse; phase = π · velocity / VENC
- T1, T2, proton density and ADC of lesions are typical values for teaching, not measurements

---

## Part 3: Encoding

### 3.1 Fourier Transform

**[Launch Part 3.1](https://znee.github.io/MRphysics_simulation/part3/fourier.html)**

1. **Waves add up**: mix three tones and compare the sum with its spectrum
2. **Find a frequency**: wind the signal around a circle at a test frequency; the average is the spectrum
3. **Short means broad**: linewidth = 1/(π·T2*)
4. **Sampling**: sampling rate sets the bandwidth (aliasing), duration sets the frequency resolution
5. **Images are waves**: rebuild the slice of a real head from stripe patterns, coarse to fine

### 3.2 Gradient Encoding

**[Launch Part 3.2](https://znee.github.io/MRphysics_simulation/part3/)**

Five steps that follow the pulse sequence.

1. **Slice selection**: Gz makes the precession frequency rise along the patient, so the RF pulse tips only one slice; thickness Δz = BW/(γ̄·Gz), and the pulse and the slice profile are a Fourier pair
2. **Frequency encoding**: while the signal is read, Gx gives every position its own frequency; the Fourier transform of the samples is the object along x. Wrap-around, pixel size, receiver bandwidth and noise
3. **Phase encoding**: Gy is on for a short time before the readout and leaves a fixed phase in every row; pulse sequence, phase of every voxel (full moon = in step) and path through k-space side by side
4. **Fill k-space**: the arrows of all voxels are added up to one sample at a time, line by line
5. **k-space to image**: the inverse Fourier transform adds one stripe pattern per sample, centre first or line by line; receiver noise and averages (NEX)

> Reference: J Magn Reson Imaging 35:1038-1054 (2012) "Physics of MRI: A Primer"

### Physics Model
- **Phase**: φ(x, y) = 2π(kx·x + ky·y), k in cycles per field of view, voxel positions from the middle of the field of view
- **Slice selection**: f(z) = γ̄·Gz·z; BW = TBW/T; the profile is |FT of B₁(t)| of a Hann-windowed sinc (small-tip approximation)
- **Readout (1D)**: analytic signal of the tubes, sampled every 1/BW; FOV = BW/(γ̄·Gx), Δx = FOV/N; noise per sample ∝ √BW, so SNR ∝ Δx·√(readout time)
- **k-space (2D)**: S(kx, ky) = Σ ρ·e^(−iφ); image ρ = (1/N²) Σ S·e^(+iφ), exact without noise
- **Noise (2D)**: standard deviation σ per sample and channel; image SNR = ρ·N·√NEX/σ
- Relaxation is left out in this lesson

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
- **Objects**: head (T1-weighted slice of a real head: brain, skull, scalp fat), brain, circle, square, and a hidden easter egg

### Physics Model
- **Scan time** = TR × phase-encoding lines × averages ÷ echo train length (single-shot EPI: TR × averages)
- **SNR** ∝ voxel area × √samples × √averages ÷ √bandwidth: doubling the matrix halves SNR
- **Off-resonance** moves a proton by f/BW of the FOV along frequency encoding, or by f × echo spacing along phase encoding in EPI (0.6 ms per line, divided by R with parallel imaging)
- **Fat** is 440 Hz below water (3.5 ppm at 3 T)
- **Clip or air pocket**: dipole field in the plane through its centre; in gradient echo, dephasing across a 5 mm slice at TE 20 ms
- **Partial Fourier** uses S(−k) = S*(k) for real images

### Simplifications
- The SNR shown follows the √samples rule. With symmetry-filled partial Fourier the simulated noise is about 5% higher than that rule predicts.
- TR and echo train length change only the scan time here. The effect of TR on contrast is shown in Part 2.1, that of the echo train (effective TE) in Part 4.1.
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
- `common/`: shared FFT, plots, lesson layout, spin view, slice of a real head (`head.js`), segmented brain slice (`brain.js`), tissue table, course navigation and translation (`i18n.js`). To add a lesson, add it to `COURSE` in `common/course.js` and to `index.html`
- [Three.js](https://threejs.org/) for 3D visualization (Part 5)
- [MathJax](https://www.mathjax.org/) for LaTeX rendering (Part 5)
- Canvas API for image processing
- SVG for anatomical visualization

## Browser Compatibility

Works best in modern browsers with ES6+ support:
- Chrome 90+
- Firefox 88+
- Safari 14+ (on a Mac: macOS 11 or later)
- Edge 90+

### Safari Note
Safari's "Advanced Tracking and Fingerprinting Protection" adds noise to canvas elements, which may cause visible artifacts (stippling pattern) in the brain images (Parts 2 to 4 and 6). This is intentional browser behavior for privacy protection, not a bug. To disable: Safari → Settings → Advanced → set "Advanced Tracking and Fingerprinting Protection" to "Private Browsing" only. This protection is enabled by default in Private Browsing mode and will be enabled for all browsing in future macOS/iOS versions.

## License

Educational use permitted. Created for medical physics teaching.

## Author

Jinhee Jang, MD, PhD
Department of Radiology, Seoul St. Mary's Hospital

## Acknowledgment

This work was supported by the National Research Foundation of Korea (NRF) funded by the Korean government (MSIT) (RS-2023-00208409)
