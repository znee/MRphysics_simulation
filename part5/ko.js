/**
 * Korean text of Part 5. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 5: QSM & Susceptibility | MR Physics Simulation':
        'Part 5: QSM & Susceptibility | MR Physics 시뮬레이션',
    '<span class="highlight">QSM</span> Simulation':
        '<span class="highlight">QSM</span> 시뮬레이션',
    'Explore Magnetic Susceptibility, Dipole Fields, and Inverse Problems':
        'Magnetic susceptibility, dipole field, inverse problem을 직접 살펴보기',
    'Source Objects':
        'Source 물체',
    '+ Add Random Object':
        '+ 무작위 물체 추가',
    'Custom Object Settings':
        '물체 직접 설정',
    'Shape':
        '모양',
    'Sphere':
        '구',
    'Cube':
        '정육면체',
    'Cylinder (Random Orientation)':
        '원기둥 (무작위 방향)',
    'Ellipsoid':
        '타원체',
    'Size (Radius/Half-Width)':
        '크기 (반지름/너비의 절반)',
    'Add Custom Object':
        '설정한 물체 추가',
    'Clear All Objects':
        '모든 물체 지우기',
    'B₀ Field Direction':
        'B₀ 자기장 방향',
    'B₀ Tilt Angle from Z-axis':
        'B₀를 Z축에서 기울인 각도',
    '0° (Standard: B₀ ∥ Z)':
        '0° (표준: B₀ ∥ Z)',
    "0° = Standard (B₀ along S/I).<br> Tilting B₀ rotates the cone of silence (k-directions at 54.7° to B₀, where D = 0) and changes each structure's angle to B₀.<br> ±90° = B₀ perpendicular to Z.":
        '0° = 표준(B₀가 S/I 방향).<br> B₀를 기울이면 cone of silence(B₀와 54.7°를 이루고 D = 0인 k 방향)가 함께 돌아가고, 각 구조물이 B₀와 이루는 각도도 달라집니다.<br> ±90° = B₀가 Z에 수직.',
    'Reconstruction':
        '재구성',
    'Method:':
        '방법:',
    '3D Volume Simulation':
        '3D volume 시뮬레이션',
    '<strong>Reference</strong>: Ground Truth \\(\\chi\\) (3D volume).<br> <strong>Field</strong>: 3D dipole convolution \\(\\Delta b = \\mathcal{F}^{-1}\\{D \\cdot \\mathcal{F}\\{\\chi\\}\\}\\) (ppm); the measured phase is \\(\\phi = \\gamma B_0 \\mathrm{TE}\\cdot\\Delta b\\).<br> <strong>Recon</strong>: Regularized inverse, for Tikhonov \\(\\chi = \\mathcal{F}^{-1}\\{\\frac{D}{D^2+\\lambda} \\cdot \\mathcal{F}\\{\\Delta b\\}\\}\\).<br> <em style="font-size: 0.7rem; opacity: 0.8;">Full 3D dipole kernel: D(k) = 1/3 - k<sub>B₀</sub>²/|k|².</em>':
        '<strong>Reference</strong>: Ground truth \\(\\chi\\) (3D volume).<br> <strong>Field</strong>: 3D dipole convolution \\(\\Delta b = \\mathcal{F}^{-1}\\{D \\cdot \\mathcal{F}\\{\\chi\\}\\}\\) (ppm). 실제 측정값은 phase: \\(\\phi = \\gamma B_0 \\mathrm{TE}\\cdot\\Delta b\\).<br> <strong>Recon</strong>: Regularized inverse, Tikhonov의 경우 \\(\\chi = \\mathcal{F}^{-1}\\{\\frac{D}{D^2+\\lambda} \\cdot \\mathcal{F}\\{\\Delta b\\}\\}\\).<br> <em style="font-size: 0.7rem; opacity: 0.8;">전체 3D dipole kernel: D(k) = 1/3 - k<sub>B₀</sub>²/|k|².</em>',
    '<strong>Note:</strong> Phase unwrapping, background field removal, and multi-echo combination are omitted. See <a href="https://onlinelibrary.wiley.com/doi/full/10.1002/mrm.30006" target="_blank" style="color: var(--accent-color);">QSM Consensus Organization Committee, MRM 2024</a> for details.':
        '<strong>참고:</strong> Phase unwrapping, background field removal, multi-echo combination은 생략했습니다. 자세한 내용은 <a href="https://onlinelibrary.wiley.com/doi/full/10.1002/mrm.30006" target="_blank" style="color: var(--accent-color);">QSM Consensus Organization Committee, MRM 2024</a>를 참고하세요.',
    'Slice Position: <span id="slice-val">0</span> <span id="slice-axis-label">(Z)</span>':
        'Slice 위치: <span id="slice-val">0</span> <span id="slice-axis-label">(Z)</span>',
    'Left: Rotate | Right: Pan | Yellow: B₀':
        '왼쪽 버튼: 회전 | 오른쪽 버튼: 이동 | 노란색: B₀',
    'Reconstruction \\(\\chi_{recon}\\) [ppm]':
        '재구성 \\(\\chi_{recon}\\) [ppm]',
    'TKD threshold (|D| < threshold is clamped; typical 0.1-0.2)':
        'TKD threshold (|D| < threshold이면 threshold로 고정, 보통 0.1-0.2)',
    '(Standard: B₀ ∥ Z)':
        '(표준: B₀ ∥ Z)',
    '(Z-oriented structures at the magic angle)':
        '(Z 방향 구조물이 magic angle에 놓임)',
    '+1.0 ppm (paramagnetic: iron)':
        '+1.0 ppm (paramagnetic: 철)',
    '(paramagnetic: iron)':
        '(paramagnetic: 철)'
}, [
    'Slice Selection',
    'Scan Plane',
    'Axial (XY)',
    'Coronal (XZ)',
    'Sagittal (YZ)',
    'Susceptibility (\\(\\chi\\))',
    'Regularization (\\(\\lambda\\))',
    'Tikhonov Regularization',
    'Truncated K-Space (TKD)',
    'Jinhee Jang, MD, PhD',
    "Department of Radiology, Seoul St. Mary's Hospital",
    '3D Phantom',
    'Reference χ',
    'Field shift Δb',
    'Recon χ',
    'Field shift \\(\\Delta b\\) [ppm] <span style="font-size: 0.65rem; font-weight: 400; opacity: 0.75;">(phase \\(\\phi = \\gamma B_0 \\mathrm{TE}\\cdot\\Delta b\\))</span>',
    'Reference \\(\\chi\\) [ppm]',
    'Regularization λ',
    '(diamagnetic: calcium)'
]);
