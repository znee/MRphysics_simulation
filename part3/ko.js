/**
 * Korean text of Part 3.2. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 3.2: Gradient Encoding | MR Physics Simulation':
        'Part 3.2: Gradient Encoding | MR Physics 시뮬레이션',
    'How three gradients turn position into frequency and phase':
        '세 가지 gradient가 위치를 frequency와 phase로 바꾸는 원리',
    'Gradient Controls':
        'Gradient 조절',
    'Grid Size':
        '격자 크기',
    'Random signal per voxel':
        'Voxel별 무작위 signal',
    'Reshuffle':
        '다시 섞기',
    'Animate Readout (kx sweep over time)':
        'Readout 애니메이션 (시간에 따라 kx 이동)',
    "What You're Seeing":
        '화면 설명',
    'Without gradients, all spins have the same phase (pointing same direction). Toggle gradients to see how they create position-dependent phase patterns.':
        'Gradient가 없으면 모든 spin의 phase가 같아 모두 같은 방향을 가리킵니다. Gradient를 켜고 끄면서 위치에 따라 달라지는 phase 패턴이 어떻게 생기는지 확인해 보세요.',
    'Key Difference':
        '핵심 차이',
    '<strong>G<sub>x</sub> (Frequency)</strong>: ON during readout → phase accumulates continuously → oscillating signal<br> <strong>G<sub>y</sub> (Phase)</strong>: ON before readout, then OFF → fixed phase imprint → constant magnitude':
        '<strong>G<sub>x</sub> (Frequency)</strong>: readout 동안 켜짐 → phase가 계속 쌓임 → signal이 진동<br> <strong>G<sub>y</sub> (Phase)</strong>: readout 전에 켰다가 끔 → 새겨진 phase가 그대로 유지됨 → magnitude 일정',
    'Object':
        '물체',
    'Letter "L" (asymmetric)':
        '글자 "L" (비대칭)',
    'Single voxel':
        'Voxel 하나',
    'Circle':
        '원',
    'Vertical line':
        '세로선',
    'Reconstruction Order (row ②)':
        '재구성 순서 (②번 줄)',
    'Centre-out (rings, coarse → fine)':
        '중심부터 (고리 모양, 큰 구조 → 세부)',
    'Scan order (line by line, as acquired)':
        '획득 순서 (측정한 순서대로 한 줄씩)',
    'Step':
        '한 단계',
    'Speed':
        '속도',
    'New noise':
        '새 noise',
    "What you're seeing (panel guide)":
        '화면 설명 (패널 안내)',
    '<b>Pulse sequence</b>: the G<sub>y</sub> step sets k<sub>y</sub>; the cursor marks the sample being taken.':
        '<b>Pulse sequence</b>: G<sub>y</sub> step이 k<sub>y</sub>를 정합니다. 커서는 지금 측정 중인 sample을 가리킵니다.',
    '<b>Phasor sum</b>: voxel arrows head-to-tail; white = their sum, magenta = noise, cyan = what is measured.':
        '<b>Phasor 합</b>: Voxel 화살표를 차례로 이어 붙인 그림입니다. 흰색 = 화살표의 합, 분홍색 = noise, 하늘색 = 실제 측정값.',
    '<b>Reconstructed image</b>: the sum of all patterns added so far, with the true object, counter and SNR.':
        '<b>재구성 영상</b>: 지금까지 더한 모든 줄무늬의 합입니다. 실제 물체, 더한 성분 수, SNR도 함께 나옵니다.',
    '<b>Order</b>: <i>Centre-out</i> adds low k first so the image sharpens from coarse to fine; <i>Scan order</i> adds the lines in the order they were acquired in row ①.':
        '<b>순서</b>: <i>중심부터</i>를 고르면 낮은 k를 먼저 더하므로 흐릿하던 영상이 점점 선명해집니다. <i>획득 순서</i>를 고르면 ①번 줄에서 획득한 순서대로 선을 더합니다.',
    '<b>Component weight</b>: size + phase of the current pattern (= that k-space value).':
        '<b>성분 weight</b>: 지금 더하는 줄무늬의 magnitude + phase (= 그 k-space 값).',
    'Try this':
        '직접 해 보기',
    '<b>Step</b> through the first line: when the voxel arrows line up the sum is big; when they fan out they cancel.':
        '<b>한 단계</b> 버튼으로 첫 번째 k-space 선을 한 sample씩 따라가 보세요. Voxel 화살표가 나란하면 합이 크고, 부채처럼 벌어지면 서로 상쇄됩니다.',
    'Pick <b>Single voxel</b>: |S| is the same in every k-space cell, only the phase changes — a point contains all spatial frequencies.':
        '<b>Voxel 하나</b>를 골라 보세요. 모든 k-space 칸에서 |S|가 같고 phase만 달라집니다. 점 하나에는 모든 spatial frequency가 들어 있기 때문입니다.',
    '<b>Skip to decompose</b> (centre-out): the first ~10 components give a blurry blob; the last ones sharpen the edges (and, with noise, add mostly noise).':
        '<b>분해로 건너뛰기</b> (중심부터): 처음 10개 정도의 성분으로는 흐릿한 덩어리만 보입니다. 마지막 성분들은 윤곽을 선명하게 합니다. Noise가 있으면 이때 더해지는 것은 대부분 noise입니다.',
    'Switch the order to <b>Scan order</b> (Letter "L"): the outer k<sub>y</sub> lines come first and show only the horizontal edges (where ρ changes along y); the vertical bar fills in once the central lines (k<sub>y</sub> ≈ 0) are added. The final image is identical.':
        '순서를 <b>획득 순서</b>로 바꿔 보세요(글자 "L"). 바깥쪽 k<sub>y</sub> 선부터 더하므로 처음에는 가로 윤곽(ρ가 y 방향으로 변하는 곳)만 보입니다. 세로 막대는 가운데 선(k<sub>y</sub> ≈ 0)을 더할 때 채워집니다. 최종 영상은 똑같습니다.',
    'Key points':
        '핵심 정리',
    'The coil measures only the <b>sum</b> of all voxels: one sum = one k-space sample, one readout = one k<sub>y</sub> line.':
        'Coil은 모든 voxel의 <b>합</b>만 측정합니다. 합 하나 = k-space sample 하나, readout 한 번 = k<sub>y</sub> 선 하나입니다.',
    'Each k-space value is the weight (amplitude + phase) of one stripe pattern; the inverse FT adds them back.':
        'k-space 값 하나는 줄무늬 하나의 weight(amplitude + phase)입니다. Inverse FT는 이 줄무늬를 모두 다시 더합니다.',
    'The order of the additions is only for display: a sum does not depend on order, and a real scanner computes the whole inverse FT at once with an FFT after the scan. (Centric ordering in a real scan, e.g. contrast-enhanced MRA, changes the <i>acquisition</i> order instead, to time the k-space centre to peak contrast.)':
        '더하는 순서는 보여 주기 위한 것일 뿐입니다. 합은 순서와 상관없고, 실제 스캐너는 검사가 끝난 뒤 FFT로 inverse FT 전체를 한 번에 계산합니다. (실제 검사에서 쓰는 centric ordering은 다릅니다. 예를 들어 contrast-enhanced MRA에서는 <i>획득</i> 순서 자체를 바꿔, contrast가 가장 높을 때 k-space 중심을 측정합니다.)',
    'Noise is added to every sample at the receiver, so after the inverse FT it spreads evenly over the whole image. Image SNR = ρ·N·√NEX/σ here (more samples → more averaging).':
        'Noise는 receiver에서 모든 sample에 더해집니다. 그래서 inverse FT를 하면 영상 전체에 고르게 퍼집니다. 여기서 영상 SNR = ρ·N·√NEX/σ입니다(sample이 많아짐 → 평균 효과가 커짐).',
    'Common misconception':
        '흔한 오해',
    '<b>"A k-space point is a pixel."</b> No: every k-space sample contains signal from every voxel, and every pixel is built from every k-space sample.':
        '<b>"k-space의 점 하나가 pixel 하나다."</b> 아닙니다. 모든 k-space sample에는 모든 voxel의 signal이 들어 있고, 모든 pixel은 모든 k-space sample로 만들어집니다.',
    'RF Pulse Duration T (ms)':
        'RF pulse 길이 T (ms)',
    'Sinc Lobes (Time-Bandwidth Product)':
        'Sinc lobe 수 (time-bandwidth product)',
    'RF Center Frequency Offset Δf<sub>c</sub> (kHz)':
        'RF 중심 frequency offset Δf<sub>c</sub> (kHz)',
    'Off':
        '끔',
    'Resulting Slice':
        '선택된 slice',
    '<b>Panel 1</b> (top-left): cyan line = Larmor frequency along z with G<sub>z</sub> on, f(z) = γ̄·G<sub>z</sub>·z. Orange band = frequencies in the RF pulse. Where they cross is the slice (green). The arrows below are spins: only those in the slice are tipped.':
        '<b>패널 1</b> (왼쪽 위): 하늘색 선 = G<sub>z</sub>를 켰을 때 z에 따른 Larmor frequency, f(z) = γ̄·G<sub>z</sub>·z. 주황색 띠 = RF pulse에 들어 있는 frequency. 둘이 만나는 곳이 slice입니다(초록색). 아래 화살표는 spin이며, slice 안의 spin만 기울어집니다.',
    "<b>Panel 1</b> (top-left): tissue tubes along x. The coloured strip is the spin phase at the current readout time; each clock is one tube's net signal (thin hand = phase at its centre), spinning at its own pitch f = γ̄G<sub>x</sub>x.":
        '<b>패널 1</b> (왼쪽 위): x 방향으로 늘어놓은 조직 튜브입니다. 색 띠는 현재 readout 시점의 spin phase입니다. 시계 하나는 튜브 하나의 signal 합을 나타냅니다(가는 바늘 = 튜브 중심의 phase). 시계마다 자기 위치에 맞는 음, 곧 frequency f = γ̄G<sub>x</sub>x로 돕니다.',
    '<b>Panel 2</b>: the sinc RF pulse plays during the G<sub>z</sub> lobe, followed by a negative rephaser lobe.':
        '<b>패널 2</b>: G<sub>z</sub> lobe가 켜진 동안 sinc RF pulse가 나가고, 이어서 반대 방향의 rephaser lobe가 나옵니다.',
    '<b>Panel 3</b>: RF envelope in time (left) and its Fourier transform = the slice profile (right, small-tip approximation).':
        '<b>패널 3</b>: 시간에 따른 RF envelope(왼쪽)와 그 Fourier transform = slice profile(오른쪽, small-tip approximation).',
    '<b>Panel 4</b>: the numbers: BW = TBW/T, Δz = BW/(γ̄G<sub>z</sub>), z<sub>c</sub> = Δf<sub>c</sub>/(γ̄G<sub>z</sub>).':
        '<b>패널 4</b>: 계산값입니다. BW = TBW/T, Δz = BW/(γ̄G<sub>z</sub>), z<sub>c</sub> = Δf<sub>c</sub>/(γ̄G<sub>z</sub>).',
    '<b>Double G<sub>z</sub></b> (10 → 20 mT/m): the line gets steeper and Δz halves.':
        '<b>G<sub>z</sub>를 두 배로</b> (10 → 20 mT/m): 선이 더 가팔라지고 Δz는 절반이 됩니다.',
    '<b>Halve the pulse</b> (2 → 1 ms): BW doubles → the slice is twice as thick.':
        '<b>Pulse 길이를 절반으로</b> (2 → 1 ms): BW가 두 배 → slice 두께도 두 배가 됩니다.',
    '<b>TBW 2 vs 8</b>: few lobes give rounded slice edges; more lobes give a sharper, more rectangular profile.':
        '<b>TBW 2와 8 비교</b>: Lobe가 적으면 slice 가장자리가 둥글고, 많으면 가장자리가 선명해져 직사각형에 더 가까운 profile이 됩니다.',
    'Spins are tipped only where their Larmor frequency matches the RF (resonance).':
        'Spin은 Larmor frequency가 RF와 일치하는 곳에서만 기울어집니다(resonance).',
    'Thinner slice: stronger G<sub>z</sub> or narrower BW (longer pulse). Moving the slice = shifting the RF frequency.':
        'Slice를 얇게 하려면 G<sub>z</sub>를 키우거나 BW를 좁힙니다(pulse를 길게). Slice를 옮기려면 RF frequency를 바꿉니다.',
    "<b>\"The rephaser lobe is optional.\"</b> During the pulse, G<sub>z</sub> also spreads phase across the slice thickness. The negative lobe (about half the area) rewinds it; without it the slice's own signal would cancel.":
        '<b>"Rephaser lobe는 없어도 된다."</b> Pulse가 나가는 동안 G<sub>z</sub>는 slice 두께 방향으로 phase도 벌려 놓습니다. 반대 방향의 lobe(면적은 약 절반)가 이것을 되돌립니다. 이 lobe가 없으면 slice 안의 signal이 서로 상쇄됩니다.',
    'Object (1D)':
        '물체 (1D)',
    'Two tubes':
        '튜브 2개',
    'One wide block':
        '넓은 블록 하나',
    'Object wider than FOV':
        'FOV보다 넓은 물체',
    'Number of Samples N':
        'Sample 수 N',
    'Low':
        '낮음',
    'High':
        '높음',
    'Lock FOV (scanner rescales G<sub>x</sub> when BW changes)':
        'FOV 고정 (BW가 바뀌면 스캐너가 G<sub>x</sub>를 다시 맞춤)',
    'Readout Time (scrub)':
        'Readout 시점 (끌어서 이동)',
    't = start':
        't = 시작',
    '<b>Panel 2</b>: G<sub>x</sub> dephaser + readout; the ticks are the ADC samples, spaced Δt = 1/BW.':
        '<b>패널 2</b>: G<sub>x</sub> dephaser + readout. 눈금은 ADC sample이며 간격은 Δt = 1/BW입니다.',
    '<b>Panel 3</b>: top = received signal (thin = each tube, white = total, dots = samples). Bottom = FFT of the samples = profile along x (bars), dashed = true object.':
        '<b>패널 3</b>: 위 = 수신된 signal (가는 선 = 튜브별, 흰색 = 전체, 점 = sample). 아래 = sample의 FFT = x 방향 profile (막대), 점선 = 실제 물체.',
    "<b>Panel 4</b>: the tubes' arrows added head-to-tail = the signal the coil receives at this moment.":
        '<b>패널 4</b>: 튜브의 화살표를 차례로 이어 붙인 것 = 이 순간 coil이 받는 signal.',
    '<b>Play</b> the readout: at the echo (t = 0) all clocks line up → the biggest signal.':
        'Readout을 <b>재생</b>해 보세요. Echo(t = 0)에서 모든 시계가 같은 방향을 가리킵니다 → 이때 signal이 가장 큽니다.',
    'Raise <b>N</b> (longer readout, more k coverage) → finer Δx and sharper edges.':
        '<b>N</b>을 늘려 보세요(readout이 길어지고 k 범위가 넓어짐) → Δx가 작아지고 윤곽이 선명해집니다.',
    'Choose <b>Object wider than FOV</b>: tubes outside the dashed FOV reappear on the opposite side (aliasing). Raise BW or lower G<sub>x</sub> to widen the FOV.':
        '<b>FOV보다 넓은 물체</b>를 골라 보세요. 점선으로 표시한 FOV 밖의 튜브가 반대쪽에 다시 나타납니다(aliasing). BW를 올리거나 G<sub>x</sub>를 낮추면 FOV가 넓어집니다.',
    'Noise <b>on</b> + <b>Lock FOV</b>, then lower BW: the noise floor drops (SNR ∝ 1/√BW) but T<sub>acq</sub> gets longer.':
        'Noise를 <b>켜고</b> <b>FOV 고정</b>도 켠 다음 BW를 낮춰 보세요. Noise floor는 내려가지만(SNR ∝ 1/√BW) T<sub>acq</sub>가 길어집니다.',
    'Noise on <b>without</b> Lock FOV: lowering BW shrinks FOV and Δx, so the smaller voxels get noisier.':
        'Noise를 켜고 FOV 고정은 <b>끈 채로</b> BW를 낮춰 보세요. FOV와 Δx가 함께 줄어들고, 작아진 voxel에서는 noise가 더 심해집니다.',
    'Frequency encodes position: f = γ̄·G<sub>x</sub>·x; the FFT turns frequencies back into positions.':
        'Frequency가 위치를 나타냅니다: f = γ̄·G<sub>x</sub>·x. FFT는 frequency를 다시 위치로 바꿉니다.',
    'What is held fixed: without Lock FOV, G<sub>x</sub> stays fixed (BW changes the FOV). With Lock FOV, G<sub>x</sub> is rescaled with BW as a scanner does, so FOV and Δx stay fixed.':
        '무엇이 고정되는지 구분하세요. FOV 고정을 끄면 G<sub>x</sub>가 그대로이고, BW를 바꾸면 FOV가 달라집니다. FOV 고정을 켜면 실제 스캐너처럼 BW에 맞춰 G<sub>x</sub>를 조정하므로 FOV와 Δx가 그대로입니다.',
    '<b>"More bandwidth gives more resolution."</b> No: N and FOV set Δx. A wider BW mainly shortens the readout — less time to average noise (lower SNR), but smaller chemical-shift/off-resonance shifts.':
        '<b>"Bandwidth를 넓히면 resolution이 좋아진다."</b> 아닙니다. Δx는 N과 FOV가 정합니다. BW를 넓히면 주로 readout이 짧아집니다. Noise를 평균할 시간이 줄어 SNR은 낮아지지만, chemical shift/off-resonance로 위치가 어긋나는 정도는 작아집니다.',
    'Based on: J Magn Reson Imaging 35:1038-1054 (2012)':
        '참고 문헌: J Magn Reson Imaging 35:1038-1054 (2012)',
    'Phase Pattern':
        'Phase 패턴',
    'Signal Over Time':
        '시간에 따른 signal',
    'One readout':
        'Readout 1회',
    'Phasor Sum = S(k<sub>x</sub>, k<sub>y</sub>)':
        'Phasor 합 = S(k<sub>x</sub>, k<sub>y</sub>)',
    'Builds up':
        '점점 완성',
    '<b>4</b> Readout → k-space → image':
        '<b>4</b> Readout → k-space → 영상',
    'Readout → K-Space → Image':
        'Readout → k-space → 영상',
    'Two dots (different ρ)':
        '점 2개 (ρ가 다름)',
    '▶ Play':
        '▶ 재생',
    'Skip to decompose ⏩':
        '분해로 건너뛰기 ⏩',
    'Receiver Noise σ (per k-space sample)':
        'Receiver noise σ (k-space sample당)',
    '<b>Row ① Acquire (top)</b> — runs during the scan, then stays frozen in its final state:':
        '<b>① 획득 (윗줄)</b>: 검사하는 동안 진행되고, 끝나면 마지막 상태로 멈춰 있습니다.',
    "<b>Voxel signals → Σ</b>: each voxel's own signal during this readout (wiggle speed ∝ x, starting phase ∝ k<sub>y</sub>·y, height ∝ ρ). All of them flow into Σ = the coil, where noise is added.":
        '<b>Voxel signal → Σ</b>: 이번 readout 동안 voxel 하나하나가 내는 signal입니다(진동 속도 ∝ x, 시작 phase ∝ k<sub>y</sub>·y, 높이 ∝ ρ). 모두 Σ(= coil)로 모이고, 여기서 noise가 더해집니다.',
    "<b>Summed readout → k-space</b>: white = real part, amber = imaginary part of the complex coil signal (the receiver's two quadrature channels); line = noiseless sum, dots = measured samples (sum + noise). Each dot is written into one k-space cell; one readout fills one k<sub>y</sub> line.":
        '<b>Readout 합 → k-space</b>: 흰색 = complex coil signal의 real part, 주황색 = imaginary part (receiver의 두 quadrature channel). 선 = noise 없는 합, 점 = 측정한 sample (합 + noise). 점 하나가 k-space 한 칸에 기록되고, readout 한 번이 k<sub>y</sub> 선 하나를 채웁니다.',
    '<b>Row ② Reconstruct (bottom)</b> — starts when k-space is full; the cyan ring in row ① marks the k-space value being used:':
        '<b>② 재구성 (아랫줄)</b>: k-space가 다 차면 시작합니다. ①번 줄의 하늘색 테두리는 지금 사용 중인 k-space 값을 가리킵니다.',
    '<b>K-space → patterns</b>: components used so far (bright) and the stripe pattern of the current one.':
        '<b>K-space → 줄무늬</b>: 지금까지 사용한 성분(밝은 칸)과 지금 더하는 성분의 줄무늬입니다.',
    'Set <b>noise to 0</b> → the background turns black. Raise it → speckle appears everywhere, even far from the object.':
        '<b>Noise를 0으로</b> 낮춰 보세요 → 배경이 검어집니다. 다시 올려 보세요 → 물체에서 먼 곳까지 영상 전체에 자글자글한 noise가 나타납니다.',
    '<b>NEX 1 → 4</b>: SNR doubles (√4) but the scan takes 4× longer.':
        '<b>NEX 1 → 4</b>: SNR은 두 배(√4)가 되지만 scan time은 4배로 길어집니다.',
    'This demo keeps ρ = 1 per voxel when N changes. In a real scan at the same FOV, 16×16 voxels hold ¼ of the signal, so SNR drops (see Part 4).':
        '이 시뮬레이션에서는 N을 바꿔도 voxel당 ρ = 1로 둡니다. 실제 검사에서 FOV가 같으면 16×16에서는 voxel 하나에 담기는 signal이 ¼이므로 SNR이 떨어집니다(Part 4 참고).',
    'Change <b>Δf<sub>c</sub></b>: the slice moves but keeps its thickness.':
        '<b>Δf<sub>c</sub></b>를 바꿔 보세요. Slice 위치는 움직이지만 두께는 그대로입니다.',
    'Slice profile ≈ Fourier transform of the RF envelope: sinc pulse → rectangular slab.':
        'Slice profile ≈ RF envelope의 Fourier transform: sinc pulse → 직사각형 slab.',
    'Frequency Encoding → Image':
        'Frequency encoding → 영상',
    'Three tubes (different ρ)':
        '튜브 3개 (ρ가 다름)',
    '▶ Play Readout':
        '▶ Readout 재생',
    'Relative SNR 1.00× (∝ Δx·√T<sub>acq</sub>; ref. 32 kHz, 5 mT/m, N = 64)':
        '상대 SNR 1.00× (∝ Δx·√T<sub>acq</sub>; 기준 32 kHz, 5 mT/m, N = 64)',
    "FOV = BW/(γ̄G<sub>x</sub>) is set by the sampling rate and G<sub>x</sub>; Δx = FOV/N by the readout's total k coverage.":
        'FOV = BW/(γ̄G<sub>x</sub>)는 sampling 속도와 G<sub>x</sub>가 정합니다. Δx = FOV/N은 readout이 지나간 전체 k 범위가 정합니다.',
    'Noise per sample ∝ √BW, so at fixed voxel size SNR ∝ 1/√BW ∝ √T<sub>acq</sub>.':
        'Sample당 noise ∝ √BW입니다. 따라서 voxel 크기가 같으면 SNR ∝ 1/√BW ∝ √T<sub>acq</sub>입니다.',
    '① Acquire (scan)':
        '① 획득 (검사)',
    '② Reconstruct (inverse FT)':
        '② 재구성 (inverse FT)',
    '{0} mT/m (auto)':
        '{0} mT/m (자동)',
    '2D Spin Array':
        '2D spin 배열',
    'Voxel Signals → Σ (Coil)':
        'Voxel signal → Σ (coil)',
    'Stage 1: Acquire':
        '1단계: 획득',
    'Summed Readout → K-Space':
        'Readout 합 → k-space',
    'One sample per Σ':
        'Σ마다 sample 1개',
    'Phasor Sum = S(kx, ky)':
        'Phasor 합 = S(kx, ky)',
    'Reconstructed Image':
        '재구성 영상',
    'Stage 2: Decompose':
        '2단계: 분해',
    'Done':
        '완료',
    'K-Space → Spatial-Frequency Patterns':
        'K-space → spatial frequency 줄무늬',
    'Component Weight':
        '성분 weight',
    'Object & Spin Phase':
        '물체와 spin phase',
    '1D Imaging':
        '1D 영상',
    'Phasor Sum':
        'Phasor 합',
    'Resonance vs Position':
        '위치별 resonance',
    'Phase Pattern (1D View)':
        'Phase 패턴 (1D)',
    'Gradient Effect':
        'Gradient 효과',
    'Vector Sum':
        'Vector 합',
    'Phase Spheres':
        'Phase 구슬',
    '<strong>No gradient:</strong> All spheres show the same phase (full moon = phase 0). Toggle gradients to see position-dependent phase encoding.':
        '<strong>Gradient 없음:</strong> 모든 구슬의 phase가 같습니다(보름달 = phase 0). Gradient를 켜서 위치에 따라 달라지는 phase encoding을 확인해 보세요.',
    '<strong>Gx (Frequency) active:</strong> Phase varies with x-position. Toggle "Animate Readout" to see phases evolve as kx sweeps during signal acquisition.':
        '<strong>Gx (Frequency) 켜짐:</strong> x 위치에 따라 phase가 달라집니다. "Readout 애니메이션"을 켜면 signal을 획득하는 동안 kx가 이동하면서 phase가 변하는 모습이 보입니다.',
    '<strong>Gy (Phase) active:</strong> Each row gets a fixed phase offset (applied before readout). This creates horizontal stripe patterns - different ky lines in k-space.':
        '<strong>Gy (Phase) 켜짐:</strong> 행마다 정해진 만큼 phase가 달라집니다(readout 전에 적용). 그래서 가로 줄무늬가 생깁니다. 줄무늬가 다르면 k-space의 ky 선도 다릅니다.',
    '<strong>Both gradients:</strong> Gy sets the ky line (phase encode step), Gx creates x-dependent phase during readout. Together they fill 2D k-space.':
        '<strong>두 gradient 모두 켜짐:</strong> Gy는 ky 선을 정하고(phase encoding step), Gx는 readout 동안 x에 따라 다른 phase를 만듭니다. 둘이 함께 2D k-space를 채웁니다.',
    'No gradient active':
        '켜진 gradient 없음',
    'X (Frequency Direction)':
        'X (frequency 방향)',
    'Y (Phase Direction)':
        'Y (phase 방향)',
    'time':
        '시간',
    '1D Phase Pattern (middle row)':
        '1D phase 패턴 (가운데 행)',
    'No gradient - all spins aligned':
        'Gradient 없음 - 모든 spin이 나란함',
    'Gx creates x-dependent phase':
        'Gx: x에 따라 다른 phase',
    'Gy creates y-dependent phase (rows)':
        'Gy: y에 따라 다른 phase',
    '(scaled ×{0})':
        '(×{0} 확대)',
    'Toggle "Animate Readout" to sweep kx →':
        '"Readout 애니메이션"을 켜면 kx 이동 →',
    'kx (time during readout)':
        'kx (readout 중 시간)',
    'Why Signal Changes':
        'Signal이 변하는 이유',
    'Signal Strength':
        'Signal 세기',
    'Arrows aligned → Strong signal':
        '화살표가 나란함 → 강한 signal',
    'Arrows spread → Weak signal (cancel)':
        '화살표가 벌어짐 → 약한 signal (상쇄)',
    'Partial alignment → Medium signal':
        '일부만 나란함 → 중간 signal',
    'σ = 0 → noiseless (black background)':
        'σ = 0 → noise 없음 (검은 배경)',
    'σ = {0}{1} → expected image SNR ≈ {2} (ρ = 1)':
        'σ = {0}{1} → 예상 영상 SNR ≈ {2} (ρ = 1)',
    'Replay':
        '처음부터',
    'Play':
        '재생',
    'fast-forward':
        '빨리 감기',
    'Ready: press Play to acquire line k<sub>y</sub> = {0}':
        '준비됨: 재생을 누르면 k<sub>y</sub> = {0}인 선을 획득합니다',
    'K-space full: {0} samples from {1} readouts. Next: decompose':
        'K-space 완성: readout {1}회로 sample {0}개. 다음: 분해',
    'Acquiring line k<sub>y</sub> = {0} ({1}/{2})<br>sample k<sub>x</sub> = {3} ({4}/{5}){6}':
        '획득 중: k<sub>y</sub> = {0} 선 ({1}/{2})<br>sample k<sub>x</sub> = {3} ({4}/{5}){6}',
    'centre-out':
        '중심부터',
    'scan order':
        '획득 순서',
    'Decomposing ({0}): inverse FT, 0 / {1} components':
        '분해 중 ({0}): inverse FT, 성분 0 / {1}',
    'Decomposing ({0}): {1} / {2} components<br>adding k = ({3}, {4}){5}':
        '분해 중 ({0}): 성분 {1} / {2}<br>k = ({3}, {4}) 더하는 중{5}',
    '&#10003; Done: image rebuilt from all {0} k-space components':
        '&#10003; 완료: k-space 성분 {0}개를 모두 더해 영상 재구성',
    "every voxel's signal is summed by the coil; each sum is one k-space sample":
        '모든 voxel의 signal이 coil에서 합쳐집니다. 합 하나가 k-space sample 하나입니다',
    'scan finished ✓ (frozen: full k-space, last readout line, last phasor sum)':
        '검사 완료 ✓ (정지 화면: 다 찬 k-space, 마지막 readout, 마지막 phasor 합)',
    'starts when k-space is full':
        'k-space가 다 차면 시작',
    'the k-space filled above is decomposed here, centre first (ring above = component being added)':
        '위에서 채운 k-space를 중심부터 차례로 분해합니다(위쪽 테두리 = 지금 더하는 성분)',
    'the k-space filled above is decomposed here, line by line in scan order (ring above = component being added)':
        '위에서 채운 k-space를 획득 순서대로 한 줄씩 분해합니다(위쪽 테두리 = 지금 더하는 성분)',
    'Reconstruction starts when k-space is full':
        'k-space가 다 차면 재구성을 시작합니다',
    'each k-space sample will become':
        'k-space sample 하나하나가',
    'one stripe pattern (spatial frequency)':
        '줄무늬(spatial frequency) 하나가 됩니다',
    'The image is rebuilt here':
        '여기서 영상을 재구성합니다',
    'by adding the stripe patterns':
        '줄무늬를 하나씩 더해 갑니다',
    'centre of k-space first':
        'k-space 중심부터',
    'line by line, in scan order':
        '획득 순서대로 한 줄씩',
    "Each pattern's weight":
        '각 줄무늬의 weight',
    '= one k-space value':
        '= k-space 값 하나',
    'k-space: {0} / {1} samples acquired':
        'k-space: sample {0} / {1} 획득',
    'target (true object)':
        '목표 (실제 물체)',
    "Each voxel's signal (ky = {0})":
        'Voxel별 signal (ky = {0})',
    "Each voxel's own signal during this readout (Re part), line ky = {0}":
        '이번 readout 동안 각 voxel의 signal (real part), ky = {0} 선',
    '(body + coil)':
        '(몸 + coil)',
    '(body + electronics, every sample)':
        '(몸 + 전자회로, sample마다)',
    'coil = sum only':
        'coil은 합만 기록',
    'coil records':
        'coil은',
    'only the sum':
        '합만 기록',
    '→ one measured k-space sample':
        '→ 측정된 k-space sample 1개',
    '→ one sample':
        '→ sample 1개',
    'press Play':
        '재생 누르기',
    'traces: clean voxel signals (noise is added at Σ)':
        '곡선: noise 없는 voxel signal (noise는 Σ에서 더함)',
    '−x … +x: frequency ∝ x · starting phase ∝ ky·y · amplitude ∝ ρ · traces are noise-free (noise is added at Σ)':
        '−x … +x: frequency ∝ x · 시작 phase ∝ ky·y · amplitude ∝ ρ · 곡선에는 noise 없음 (noise는 Σ에서 더함)',
    '2D Cartesian Acquisition':
        '2D Cartesian 획득',
    'Scan done: the computer runs':
        '검사 완료: 이제 컴퓨터가',
    'the inverse Fourier transform':
        'inverse Fourier transform을 계산',
    'Coil signal, line ky = {0}':
        'Coil signal, ky = {0} 선',
    'Coil signal for line ky = {0} = sum of all voxel signals':
        'ky = {0}인 선의 coil signal = 모든 voxel signal의 합',
    'sample kx (time →)':
        'sample kx (시간 →)',
    'readout sample kx (time →)':
        'readout sample kx (시간 →)',
    'line: clean · dots: measured':
        '선: noise 없음 · 점: 측정값',
    'faint line = noiseless sum · dots = measured samples (sum + noise)':
        '옅은 선 = noise 없는 합 · 점 = 측정한 sample (합 + noise)',
    '↓ decomposed below: k = ({0}, {1})':
        '↓ 아래에서 분해: k = ({0}, {1})',
    '↓ decomposed below':
        '↓ 아래에서 분해',
    'write':
        '기록',
    'Σ voxel phasors (head-to-tail)':
        'Σ voxel phasor (이어 붙임)',
    '= {0}% of max':
        '= 최댓값의 {0}%',
    'white: Σ voxels':
        '흰색: Σ voxel',
    'magenta: noise':
        '분홍색: noise',
    'cyan: measured':
        '하늘색: 측정값',
    'white: this k-space':
        '흰색 화살표 =',
    'value':
        '이 k-space 값',
    'aligned → big |S|':
        '나란함 → |S| 큼',
    '|S({0}, {1})| = {2}% of max':
        '|S({0}, {1})| = 최댓값의 {2}%',
    'white = Σ voxels (clean)':
        '흰색 = Σ voxel (noise 없음)',
    'magenta = noise':
        '분홍색 = noise',
    'cyan = measured k-space value':
        '하늘색 = 측정한 k-space 값',
    'white arrow = this k-space value':
        '흰색 화살표 = 이 k-space 값',
    'cursor at the start of the readout':
        '커서: readout 시작 위치',
    'aligned phasors → big |S|':
        'phasor가 나란함 → |S| 큼',
    'spread phasors → they cancel':
        'phasor가 벌어짐 → 서로 상쇄',
    'Image = Σ weight × pattern':
        '영상 = Σ weight × 줄무늬',
    'Image = Σ (k-space weight × stripe pattern), added centre-first':
        '영상 = Σ (k-space weight × 줄무늬), 중심부터 더함',
    'Image = Σ (k-space weight × stripe pattern), added in scan order':
        '영상 = Σ (k-space weight × 줄무늬), 획득 순서대로 더함',
    'display: real part, window −0.3 … 1.2 (0 = dark grey)':
        '표시: real part, window −0.3 … 1.2 (0 = 짙은 회색)',
    'display: real part, 0 = black':
        '표시: real part, 0 = 검은색',
    'True object':
        '실제 물체',
    'components added':
        '더한 성분 수',
    'latest k = ({0}, {1}), |k| = {2}':
        'k = ({0}, {1}), |k| = {2}',
    'low k → shape':
        '낮은 k → 모양',
    'high k → edges':
        '높은 k → 윤곽',
    'low k → overall shape & contrast':
        '낮은 k → 전체 모양과 contrast',
    'high k → edges & fine detail':
        '높은 k → 윤곽과 세부',
    'Exact match ✓':
        '정확히 일치 ✓',
    'max |error| = {0}':
        '최대 |오차| = {0}',
    'object / SD(bkg)':
        '평균(물체) / SD(배경)',
    'mean(object) / SD(background)':
        '평균(물체) / SD(배경)',
    'expected ≈ {0} (N·√NEX/σ)':
        '예상 ≈ {0} (N·√NEX/σ)',
    'expected ≈ {0} (ρ̄·N·√NEX/σ, ρ̄ = {1})':
        '예상 ≈ {0} (ρ̄·N·√NEX/σ, ρ̄ = {1})',
    'RMS err = {0}':
        'RMS 오차 = {0}',
    'RMS error vs noiseless = {0}':
        'noise 없는 값과의 RMS 오차 = {0}',
    'noise SD so far ≈ σ√m/N² = {0}':
        '현재 noise SD ≈ σ√m/N² = {0}',
    'grows ∝ √m':
        '√m에 비례',
    'every component adds noise everywhere':
        '성분마다 영상 전체에 noise를 더함',
    'K-space (used = bright)':
        'K-space (밝음 = 사용됨)',
    'K-space: components used so far (bright)':
        'K-space: 지금까지 사용한 성분 (밝은 칸)',
    'Pattern for k = ({0}, {1})':
        'k = ({0}, {1})의 줄무늬',
    'Pattern':
        '줄무늬',
    'press Play or Step':
        '재생이나 한 단계 누르기',
    'weight ≈ 0 (absent)':
        'weight ≈ 0 (없음)',
    'weight ≈ 0: this pattern is not in the object':
        'weight ≈ 0: 이 물체에는 없는 줄무늬',
    'mostly noise here':
        '여기는 대부분 noise',
    'mostly noise: the object has ~no content at this k':
        '대부분 noise: 이 k에는 물체의 정보가 거의 없음',
    'image += weight × pattern':
        '영상 += weight × 줄무늬',
    'Weight of the latest pattern':
        '방금 더한 줄무늬의 weight',
    'white: noiseless · cyan: measured':
        '흰색: noise 없음 · 하늘색: 측정값',
    'magnitude → contrast of the stripes':
        'magnitude → 줄무늬의 contrast',
    'phase → where the stripes sit':
        'phase → 줄무늬의 위치',
    'all {0} patterns added':
        '줄무늬 {0}개를 모두 더함',
    'center of k-space = biggest weights':
        'k-space 중심 = weight가 가장 큰 곳',
    'Slice center outside view (z_c = {0} mm)':
        'Slice 중심이 화면 밖 (z_c = {0} mm)',
    'Only spins in the RF band are tipped (resonance)':
        'RF band 안의 spin만 기울어짐 (resonance)',
    'Only spins whose Larmor frequency matches the RF band are tipped (resonance)':
        'Larmor frequency가 RF band 안에 드는 spin만 기울어짐 (resonance)',
    'z (mm) — spins tipped only inside the slice':
        'z (mm) · slice 안의 spin만 기울어짐',
    'z (mm) — spins along the patient: tipped only inside the slice (arrow up = along B₀)':
        'z (mm) · 환자의 몸을 따라 놓인 spin: slice 안에서만 기울어짐 (위쪽 화살표 = B₀ 방향)',
    'f₀ = γ̄B₀ ≈ 63.87 MHz at 1.5 T — plotted as offsets':
        '1.5 T에서 f₀ = γ̄B₀ ≈ 63.87 MHz · 그래프는 offset으로 표시',
    'time (ms)':
        '시간 (ms)',
    '- - ideal slab':
        '- - 이상적 slab',
    'Shorter pulse → wider BW → thicker slice':
        'Pulse가 짧을수록 → BW가 넓고 → slice가 두꺼움',
    'Shorter pulse → wider bandwidth → thicker slice. More lobes → sharper slice edges.':
        'Pulse가 짧을수록 → bandwidth가 넓고 → slice가 두꺼움. Lobe가 많을수록 → slice 가장자리가 선명함.',
    'Thinner slice:':
        'Slice를 얇게:',
    '↑ Gz (steeper f(z) line)':
        '↑ Gz (f(z) 선이 가팔라짐)',
    '↓ BW (longer RF pulse)':
        '↓ BW (RF pulse를 길게)',
    'Move the slice:':
        'Slice 이동:',
    'shift the RF center frequency':
        'RF 중심 frequency를 바꿈',
    'Sharper edges:':
        '가장자리 선명하게:',
    'more sinc lobes (higher TBW)':
        'sinc lobe를 늘림 (TBW ↑)',
    'Pause Readout':
        '일시정지',
    'Play Readout':
        'Readout 재생',
    '· FOV locked at {0} mm':
        '· FOV {0} mm로 고정',
    '· FOV lock not held: G<sub>x</sub> at its {0} mT/m limit, FOV {1} mm instead of {2} mm':
        '· FOV 고정 불가: G<sub>x</sub>가 한계인 {0} mT/m에 도달, FOV는 {2} mm가 아닌 {1} mm',
    'Relative SNR <b>{0}×</b> (∝ Δx·√T<sub>acq</sub>; ref. 32 kHz, 5 mT/m, N = 64)':
        '상대 SNR <b>{0}×</b> (∝ Δx·√T<sub>acq</sub>; 기준 32 kHz, 5 mT/m, N = 64)',
    '· G<sub>x</sub> fixed':
        '· G<sub>x</sub> 고정',
    'Each position has its own pitch':
        '위치마다 음이 다름',
    'Each position precesses at its own frequency ("pitch")':
        '위치마다 다른 frequency("음")로 precession',
    't = 0 (echo: all in phase)':
        't = 0 (echo: phase 모두 맞음)',
    'FOV = {0} mm (wider than view)':
        'FOV = {0} mm (화면보다 넓음)',
    'spin phase along x (colour = phase; bright where there is tissue)':
        'x에 따른 spin phase (색 = phase, 조직이 있는 곳은 밝게)',
    "thin hand: phase at tube centre · arrow: tube's net signal":
        '가는 바늘: 튜브 중심의 phase · 화살표: 튜브의 signal 합',
    "Clocks: thin hand = phase at tube centre (its pitch) · arrow = tube's net signal (shrinks as the tube dephases)":
        '시계: 가는 바늘 = 튜브 중심의 phase (그 위치의 음) · 화살표 = 튜브의 signal 합 (튜브 안에서 dephasing되면 짧아짐)',
    'off (1D)':
        '꺼짐 (1D)',
    'Received signal ("chord")':
        '수신된 signal ("화음")',
    'Received signal = the "chord" of all positions':
        '수신된 signal = 모든 위치의 "화음"',
    'white: Re · amber: Im · dots: samples':
        '흰색: Re · 주황색: Im · 점: sample',
    'thin: each tube (Re) white: total Re amber: total Im dots: ADC samples':
        '가는 선: 튜브별 (Re)   흰색: 전체 Re   주황색: 전체 Im   점: ADC sample',
    'lines: noiseless signal dots: measured samples (with noise)':
        '선: noise 없는 signal   점: 측정한 sample (noise 포함)',
    'FFT of the samples → frequency spectrum = position profile':
        'sample의 FFT → frequency spectrum = 위치 profile',
    'noise SD ≈ {0} · rel. SNR {1}×':
        'noise SD ≈ {0} · 상대 SNR {1}×',
    'x (mm) — bars = |FFT| (noise = grass-like floor) · noise SD ≈ {0} · relative SNR {1}×':
        'x (mm) · 막대 = |FFT| (noise = 잔디처럼 깔린 바닥) · noise SD ≈ {0} · 상대 SNR {1}×',
    'x (mm) — dashed: truth, bars: recon':
        'x (mm) · 점선: 실제, 막대: 재구성',
    'x (mm) — dashed: true object, bars: reconstruction (Δx = {0} mm)':
        'x (mm) · 점선: 실제 물체, 막대: 재구성 (Δx = {0} mm)',
    'Aliasing: tissue outside the FOV wraps to the other side':
        'Aliasing: FOV 밖의 조직이 반대쪽에 나타남',
    'Signal = Σ tube phasors (head-to-tail)':
        'Signal = Σ 튜브 phasor (이어 붙임)',
    '|S| = {0}% of max':
        '|S| = 최댓값의 {0}%',
    '▶ ANIMATING ({0}%)':
        '▶ 재생 중 ({0}%)',
    'S({0}, {1}) = {2}% of DC':
        'S({0}, {1}) = DC의 {2}%',
    'real part, −0.3 … 1.2 (0 = dark grey)':
        'real part, −0.3 … 1.2 (0 = 짙은 회색)',
    'Pattern ({0}, {1})':
        '줄무늬 ({0}, {1})'
}, [
    '<span class="highlight">Gradient</span> Encoding',
    '<b>1</b> Slice selection',
    '<b>2</b> Frequency encoding',
    '<b>3</b> Phase &amp; frequency gradients',
    'Phase Gradient (G<sub>y</sub>)',
    'Frequency Gradient (G<sub>x</sub>)',
    'Averages (NEX)',
    'Slice Gradient G<sub>z</sub> (mT/m)',
    'Readout Gradient G<sub>x</sub> (mT/m)',
    'Receiver Bandwidth BW = 1/Δt (kHz)',
    'Receiver noise',
    'Encoding Geometry',
    'T<sub>acq</sub>',
    'Jinhee Jang, MD, PhD',
    "Department of Radiology, Seoul St. Mary's Hospital",
    'Pulse Sequence',
    'Rotating Frame',
    'Cartesian',
    'Readout',
    'Inverse FT',
    'Signal → FFT → Profile',
    'Slice Select',
    'RF Pulse ↔ Slice Profile',
    'Fourier Pair',
    'Slice Geometry',
    'Gx={0} (Frequency Encoding)',
    'Gy={0} (Phase Encoding)',
    'Gradient Encoding',
    'Gx + Gy: 2D phase encoding',
    'kx={0} (readout)',
    '● Real',
    '● Imag',
    '0 (echo, t = TE)',
    'ky = {0} (phase encode)',
    '(magnitude + phase)',
    '+ receiver noise',
    'K-space (log |S|)',
    'noise SD ≈ {0}',
    'weight |S|/N² = {0} · phase {1}',
    'RF band: Δf_c ± BW/2 (BW = {0} kHz)',
    'Excited slice: Δz = {0} mm',
    'Slice Selection',
    'RF envelope B₁(t)',
    'Profile = |FT{B₁}|',
    'Excitation profile (|Fourier transform|)',
    'T = {0} ms, TBW = {1}',
    't = 0 (echo)',
    'Frequency Encoding (1D)',
    '0 (echo)',
    'FFT → spectrum = profile',
    'Aliasing (wrap)',
    '← READOUT SIGNAL →',
    'k = ({0}, {1}), |k| = {2}',
    'N·√NEX/σ ≈ {0}',
    'ρ̄·N·√NEX/σ ≈ {0}'
]);
