/**
 * Korean text of Part 4.2. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 4.2: Image Quality & Artifacts | MR Physics Simulation':
        'Part 4.2: Image Quality & Artifacts | MR Physics 시뮬레이션',
    'Resolution, SNR and scan time, and what goes wrong':
        'Resolution, SNR, scan time, 그리고 영상에 생기는 문제',
    'Reconstructed image':
        '재구성 영상',
    'Object and k-space':
        '물체와 k-space',
    'k-space, size <small>hover to inspect</small>':
        'k-space, magnitude <small>가리켜 보기</small>',
    'Controls':
        '설정',
    'Complete':
        '모두 채움',
    'Clear':
        '지우기',
    'Relative SNR':
        '상대 SNR',
    'Collect fewer lines':
        '측정하는 선 줄이기',
    'Adjust artifacts yourself':
        'Artifact 직접 조절하기',
    '<b>Scan time</b> = TR × phase-encoding lines × averages ÷ echo train length. Skipping lines (R) or partial Fourier shortens it directly. Frequency encoding costs no extra repetitions.':
        '<b>Scan time</b> = TR × phase encoding 선의 수 × averages ÷ echo train length. 선을 건너뛰거나(R) partial Fourier를 쓰면 그만큼 바로 짧아집니다. Frequency encoding은 반복 횟수를 늘리지 않습니다.',
    '<b>SNR</b> ∝ pixel area × √(number of samples) × √averages ÷ √bandwidth. Doubling the matrix halves SNR and doubles the time.':
        '<b>SNR</b> ∝ pixel 면적 × √(sample 수) × √averages ÷ √bandwidth. Matrix를 두 배로 늘리면 SNR은 절반으로 줄고 시간은 두 배가 됩니다.',
    '<b>Partial Fourier</b> uses the symmetry S(−k) = S*(k) of a real image, so little more than half of the lines is enough.':
        '<b>Partial Fourier</b>는 영상이 실수일 때 성립하는 대칭 S(−k) = S*(k)를 이용합니다. 그래서 절반을 조금 넘는 선만 있으면 충분합니다.',
    '<b>Parallel imaging</b> uses the different view of each coil element to unfold the wrapped image. The price is SNR ÷ (g·√R). This demo recovers the skipped lines exactly and adds the matching noise (g = 1 + 0.1·(R − 1)); a real reconstruction leaves some residual aliasing and noise that varies over the image.':
        '<b>Parallel imaging</b>은 coil element마다 보는 모습이 다르다는 점을 이용해 겹친 영상을 펼칩니다. 그 대신 SNR이 떨어집니다: SNR ÷ (g·√R). 이 시뮬레이션은 건너뛴 선을 정확히 복원하고 그에 맞는 noise를 더합니다(g = 1 + 0.1·(R − 1)). 실제 재구성에서는 aliasing이 조금 남고, noise도 영상의 위치마다 다릅니다.',
    '<b>k-space colours:</b> white = measured, cyan = recovered by parallel imaging, black = missing.':
        '<b>k-space의 색:</b> 흰색 = 측정한 선, 하늘색 = parallel imaging으로 복원한 선, 검은색 = 빠진 선.',
    '<b>Simplifications.</b> Changing TR or the echo train here changes only the time; their effect on contrast is covered in Parts 2 and 4.1. Fat is shifted by 440 Hz (3 T). The head is a T1-weighted slice of a real one, made from a 7 T MRI. Its scalp and bone marrow count as fat.':
        '<b>단순화한 점.</b> 여기서는 TR이나 echo train을 바꿔도 시간만 달라집니다. 이 둘이 contrast에 주는 영향은 Part 2와 Part 4.1에서 다룹니다. Fat은 440 Hz만큼 어긋나 있습니다(3 T). 머리는 실제 사람의 7 T MRI로 만든 T1-weighted slice이며, scalp과 bone marrow는 fat으로 계산했습니다.',
    'Clean image':
        '깨끗한 영상',
    'No artifact. Compare every other setting with this one.':
        'Artifact가 없습니다. 다른 설정을 이 영상과 비교해 보세요.',
    'Enough lines, enough signal, an even field and a patient who keeps still.':
        '선의 수와 signal이 충분하고, 자기장이 균일하고, 환자가 움직이지 않았습니다.',
    'Nothing to fix.':
        '고칠 것이 없습니다.',
    'Parts of the head fold over onto the opposite side, along the phase direction.':
        '머리의 일부가 phase 방향으로 접혀 반대쪽에 겹쳐 보입니다.',
    'Lines are too far apart in k-space, so the field of view is smaller than the head (aliasing).':
        'k-space에서 선 사이의 간격이 너무 넓어 FOV가 머리보다 작아졌습니다(aliasing).',
    'Larger field of view, phase oversampling, saturation bands, or parallel imaging to unfold it.':
        'FOV를 넓히거나, phase oversampling이나 saturation band를 쓰거나, parallel imaging으로 펼칩니다.',
    'Repeated faint copies along the phase direction, whatever the direction of the motion.':
        '어느 방향으로 움직였든, 희미한 상이 phase 방향으로 반복해서 나타납니다.',
    'Each line is measured at another moment. Periodic motion makes the lines inconsistent in a regular pattern.':
        '선마다 측정하는 순간이 다릅니다. 주기적으로 움직이면 선 사이의 어긋남도 규칙적으로 반복됩니다.',
    'Breath-hold, gating or triggering, faster or radial scans, or swap the phase direction away from the lesion.':
        '숨을 참게 하거나, gating이나 triggering을 쓰거나, 더 빠르게 또는 radial 방식으로 검사합니다. Phase 방향을 바꿔 ghost가 lesion을 피하게 해도 됩니다.',
    'Thin bright and dark lines parallel to sharp edges, fading with distance.':
        '뚜렷한 경계와 나란하게 밝고 어두운 가는 선이 보이고, 경계에서 멀어질수록 희미해집니다.',
    'k-space is cut off early, so the finest waves needed for a sharp edge are missing (truncation).':
        'k-space를 일찍 잘라서, 뚜렷한 경계를 만드는 데 필요한 가장 촘촘한 파동이 빠졌습니다(truncation).',
    'Larger matrix or a smoothing filter. In the spinal cord it can imitate a syrinx.':
        'Matrix를 늘리거나 smoothing filter를 씁니다. 이 artifact는 spinal cord에서 syrinx처럼 보일 수 있습니다.',
    'The fat of the scalp is displaced along the frequency direction: the dark gap widens on one side, and on the other the fat lies on the brain. There the two signals add up and look bright.':
        'Scalp의 fat이 frequency 방향으로 밀려납니다. 한쪽에서는 어두운 틈이 넓어지고, 반대쪽에서는 fat이 뇌 위에 겹칩니다. 겹친 곳은 두 signal이 더해져 밝게 보입니다.',
    'Fat precesses 440 Hz slower than water at 3 T, and the scanner reads frequency as position.':
        '3 T에서 fat은 물보다 440 Hz 느리게 precession합니다. 스캐너는 frequency를 위치로 읽으므로 그만큼 어긋나 보입니다.',
    'Higher bandwidth, fat saturation, or swap the frequency direction.':
        'Bandwidth를 높이거나, fat saturation을 쓰거나, frequency 방향을 바꿉니다.',
    'A signal void much larger than the clip itself. In real images its edges are often bright and distorted.':
        'Clip 자체보다 훨씬 큰 signal void가 생깁니다. 실제 영상에서는 그 가장자리가 밝고 찌그러져 보일 때가 많습니다.',
    'Metal or air changes the field nearby. Protons inside one voxel dephase, and their position is misread.':
        '금속이나 공기가 주변 자기장을 바꿉니다. 한 voxel 안의 proton이 dephasing되고, 그 위치도 잘못 읽힙니다.',
    'Spin echo instead of gradient echo, shorter TE, higher bandwidth, thinner slices. For blood products the effect is useful (SWI).':
        'Gradient echo 대신 spin echo를 쓰고, TE를 줄이고, bandwidth를 높이고, slice를 얇게 합니다. 혈액 산물을 볼 때는 이 효과가 오히려 유용합니다(SWI).',
    'Tissue near the clip is stretched or piled up along the phase direction, over centimetres.':
        'Clip 주변의 조직이 phase 방향으로 늘어나거나 한곳에 몰려 보입니다. 그 범위가 몇 cm에 이릅니다.',
    'In EPI the phase direction is sampled very slowly, so a small field error becomes a large shift. Typical for diffusion images near the skull base.':
        'EPI는 phase 방향을 매우 느리게 sampling하므로, 자기장이 조금만 달라져도 위치가 크게 밀립니다. Skull base 근처의 diffusion 영상에서 흔히 보입니다.',
    'Parallel imaging (try R = 2 with unfolding), multi-shot EPI, or correction with reversed phase direction.':
        'Parallel imaging을 쓰거나(R = 2로 두고 펼치기를 켜 보세요), multi-shot EPI를 쓰거나, phase 방향을 뒤집은 영상으로 보정합니다.',
    'Regular stripes across the whole image ("herringbone" or "corduroy").':
        '영상 전체에 규칙적인 줄무늬가 보입니다("herringbone" 또는 "corduroy").',
    'One faulty k-space point adds one full stripe pattern to the image.':
        'k-space의 점 하나가 잘못되면 영상 전체를 덮는 줄무늬 하나가 더해집니다.',
    'Repeat the scan and call service: loose metal or a gradient or coil fault may cause it.':
        '다시 검사하고 장비 점검을 요청합니다. 헐거운 금속이 있거나 gradient 또는 coil이 고장 났을 수 있습니다.',
    '{0} ms × {1} lines × {2}{3}':
        '{0} ms × 선 {1}개 × {2}{3}',
    'Looks like':
        '소견',
    'Cause':
        '원인',
    'Remedy':
        '해결',
    'Your own settings':
        '직접 고른 설정',
    'Tip':
        '팁',
    'Several effects can be combined. Choose an entry under "Artifacts" to return to a single, explained example.':
        '여러 효과를 함께 넣을 수 있습니다. "Artifacts"에서 하나를 고르면 설명이 있는 예시 하나로 돌아갑니다.',
    'k-space is empty.':
        'k-space가 비어 있습니다.',
    'Complete: {0} lines measured.':
        '완료: 선 {0}개를 측정했습니다.',
    'Line {0} of {1} · {2} of {3}':
        '선 {0} / {1} · {2} / {3}',
    '▶ Filling…':
        '▶ 채우는 중…',
    '▶ Continue':
        '▶ 계속',
    '▶ Watch k-space fill':
        '▶ k-space 채우는 과정 보기',
    'Its stripe pattern <small>({0}, {1})</small>':
        '이 점의 줄무늬 <small>({0}, {1})</small>',
    'True object':
        '실제 물체',
    'Object':
        '물체',
    'Head (brain, skull, scalp fat)':
        '머리 (뇌, 두개골, scalp fat)',
    'Brain only':
        '뇌만',
    'Circle':
        '원',
    'Square':
        '정사각형',
    '1 (one line per excitation)':
        '1 (excitation마다 선 하나)',
    'Acceleration R (measure every Rth line)':
        'Acceleration R (R번째 선마다 측정)',
    'off':
        '끔',
    'Parallel imaging: unfold with the coil array':
        'Parallel imaging: coil array로 펼치기',
    'Off (all lines)':
        '끔 (모든 선)',
    '6/8 of the lines':
        '전체 선의 6/8',
    '5/8 of the lines':
        '전체 선의 5/8',
    'Unmeasured k-space lines':
        '측정하지 않은 선',
    'Filled by symmetry':
        '대칭으로 채움',
    'Left empty (zero-filled)':
        '비워 둠 (zero-filled)',
    'Breathing motion':
        '호흡 움직임',
    'Extra noise':
        '추가 noise',
    'Normal thermal noise':
        '기본 thermal noise',
    'Spike in k-space':
        'k-space의 spike',
    'Metal clip or air pocket':
        '금속 clip 또는 공기주머니',
    'None':
        '없음',
    'Present, spin echo':
        '있음, spin echo',
    'Present, gradient echo':
        '있음, gradient echo',
    'Present, EPI readout':
        '있음, EPI readout',
    'Filling speed':
        '채우는 속도',
    '{0} lines per frame':
        '프레임당 선 {0}개',
    'Show reconstructed image':
        '재구성 영상 보기',
    'Show true object':
        '실제 물체 보기',
    'The image could not be loaded. Choose another object.':
        '영상을 불러오지 못했습니다. 다른 물체를 골라 보세요.'
}, [
    '<span class="highlight">Image Quality</span> &amp; Artifacts',
    'Frequency encoding →',
    'Phase encoding →',
    'k-space, phase',
    'Scan protocol',
    'Scan time',
    'Pixel (240 mm FOV)',
    "Jinhee Jang, MD, PhD<br>Department of Radiology, Seoul St. Mary's Hospital",
    'Wrap-around',
    'Motion ghosts',
    'Gibbs ringing',
    'Chemical shift',
    'EPI distortion',
    'Spike',
    '{0}:{1} min',
    '{0} averages',
    '1 average',
    'Single-shot EPI: {0} ms × {1}',
    '<strong>Artifacts</strong>',
    'Matrix',
    'Averages (NEX, NSA)',
    'Echo train (TSE/FSE factor)',
    'Receiver bandwidth',
    'Partial Fourier',
    'Fat saturation',
    'k-space magnitude',
    'k-space phase',
    '{0} Hz/pixel'
]);
