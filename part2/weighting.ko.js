/**
 * Korean text of Part 2.1. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2.1: Image Weighting | MR Physics Simulation':
        'Part 2.1: Image Weighting | MR Physics 시뮬레이션',
    'How TR and TE turn relaxation into the brightness of a pixel':
        'TR과 TE에 따라 relaxation이 pixel의 밝기로 나타나는 과정',
    'pulse {0} of {1}':
        'pulse {0} / {1}',
    'Brightness':
        '밝기',
    'Bright':
        '밝다',
    'What decides how bright a tissue is?':
        '조직의 밝기는 무엇으로 정해질까요?',
    'A 90° pulse uses up the M along B₀, and it grows back with T1. TR is the time it gets before the next pulse. TE is the time from the pulse until the signal is read; meanwhile the signal fades with T2. Tissues differ in T1 and T2.':
        '90° pulse를 주면 B₀ 방향의 M이 없어졌다가 T1에 따라 다시 회복됩니다. TR은 다음 pulse까지 M이 회복하는 시간입니다. TE는 pulse를 준 뒤 signal을 읽을 때까지의 시간이며, 그동안 signal은 T2에 따라 줄어듭니다. 조직마다 T1과 T2가 다릅니다.',
    'CSF recovers slowly (long T1) and fades slowly (long T2). How does it look with a long TR and a long TE?':
        'CSF는 T1이 길어 천천히 회복하고, T2가 길어 signal도 천천히 줄어듭니다. TR과 TE가 모두 길면 어떻게 보일까요?',
    'Dark':
        '어둡다',
    'The same as white matter':
        'White matter와 같다',
    'The long TR gives CSF time to recover, and at a long TE it is the tissue that has faded least. This is a T2-weighted image.':
        'TR이 길면 CSF가 회복할 시간이 있습니다. TE가 길 때 signal이 가장 적게 줄어드는 조직도 CSF입니다. 이것이 T2-weighted 영상입니다.',
    '<b>Short TR</b> keeps slow tissues from recovering, so T1 differences show: CSF is dark. <b>Long TE</b> lets fast-decaying tissues fade, so T2 differences show: CSF is bright.':
        '<b>TR이 짧으면</b> 느린 조직이 미처 회복하지 못해 T1 차이가 드러납니다. 이때 CSF는 어둡습니다. <b>TE가 길면</b> decay가 빠른 조직의 signal이 먼저 사라져 T2 차이가 드러납니다. 이때 CSF는 밝습니다.',
    '<b>Long TR with short TE</b> removes most of both, leaving proton density.':
        '<b>TR이 길고 TE가 짧으면</b> 두 차이가 대부분 없어지고 proton density가 남습니다.',
    'The brain is computed from S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup> with PD, T1 and T2 of 0.7, 600 ms and 80 ms for white matter and 1.0, 4500 ms and 2200 ms for CSF (1.5 T). Because of its lower PD, the recovery curve of white matter levels off at 0.7.':
        '뇌 영상은 S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup> 식으로 계산했습니다. PD, T1, T2는 white matter 0.7, 600 ms, 80 ms이고 CSF 1.0, 4500 ms, 2200 ms입니다(1.5 T). White matter는 PD가 낮아 회복 곡선이 0.7에서 평평해집니다.',
    'Spin-echo image':
        'Spin echo 영상',
    '1. Between pulses: T1 recovery':
        '1. Pulse 사이: T1 recovery',
    '2. After the pulse: T2 decay':
        '2. Pulse 이후: T2 decay',
    'Time since the last pulse (ms)':
        '직전 pulse 후 시간 (ms)',
    'Recovered Mz':
        '회복된 Mz',
    'Time after the 90° pulse (ms)':
        '90° pulse 후 시간 (ms)',
    '<strong>CSF is brighter than white matter.</strong> CSF has recovered to {0} within TR and hardly fades until TE, while white matter fades fast.':
        '<strong>CSF가 white matter보다 밝습니다.</strong> CSF는 TR 동안 {0}까지 회복했고 TE까지 거의 줄지 않습니다. White matter는 빠르게 줄어듭니다.',
    '<strong>White matter is brighter than CSF.</strong> Within TR white matter has recovered to {0} of its own maximum, but CSF only to {1}.':
        '<strong>White matter가 CSF보다 밝습니다.</strong> TR 동안 white matter는 자기 최댓값의 {0}까지 회복했지만 CSF는 {1}까지만 회복했습니다.',
    '<strong>Little contrast between CSF and white matter</strong> at this TR and TE: the T1 and T2 effects roughly cancel.':
        '이 TR과 TE에서는 <strong>CSF와 white matter의 contrast가 거의 없습니다.</strong> T1 효과와 T2 효과가 서로 거의 상쇄됩니다.',
    'What if the next pulse comes before M has recovered?':
        'M이 회복하기 전에 다음 pulse가 오면 어떻게 될까요?',
    'Fast sequences repeat small pulses every few milliseconds. The first pulses give changing signal, then recovery and tipping balance out.':
        '빠른 sequence는 작은 pulse를 몇 ms마다 반복합니다. 처음 몇 번은 pulse마다 signal이 달라지지만, 그 뒤에는 M이 회복되는 양과 pulse로 줄어드는 양이 균형을 이룹니다.',
    'With a TR of 10 ms, which flip angle gives a spoiled gradient echo the most signal?':
        'TR이 10 ms일 때 spoiled gradient echo의 signal이 가장 큰 flip angle은 몇 도일까요?',
    'A small one, well below 30°':
        '30°보다 훨씬 작은 각도',
    'It makes no difference':
        '어느 각도든 같다',
    'A large flip angle uses up M faster than T1 can restore it. The best angle is the Ernst angle: cos α = e^(−TR/T1), about 9° here.':
        'Flip angle이 크면 T1 recovery가 채우는 속도보다 더 빨리 M을 써 버립니다. 가장 좋은 각도는 Ernst angle입니다. cos α = e^(−TR/T1)이고, 여기서는 약 9°입니다.',
    'Play the pulse train':
        'Pulse train 재생',
    '<b>Spoiled GRE</b> destroys leftover transverse magnetization before each pulse. Signal: sin α (1 − E₁)/(1 − E₁ cos α) with E₁ = e<sup>−TR/T1</sup>. It is T1-weighted when α is larger than the Ernst angle.':
        '<b>Spoiled GRE</b>는 pulse를 줄 때마다 그 직전에 남아 있던 transverse magnetization을 없앱니다. Signal은 sin α (1 − E₁)/(1 − E₁ cos α)이고, 여기서 E₁ = e<sup>−TR/T1</sup>입니다. α가 Ernst angle보다 크면 T1-weighted가 됩니다.',
    '<b>Balanced SSFP</b> keeps it and reuses it. Its signal depends on T2/T1, so fluid and blood are bright (cardiac cine). An α/2 pulse half a TR before the train avoids large oscillations. Shown on resonance; off resonance, dark bands appear.':
        '<b>Balanced SSFP</b>는 transverse magnetization을 없애지 않고 다시 씁니다. Signal이 T2/T1에 따라 정해지므로 체액과 혈액이 밝습니다(cardiac cine). Pulse train보다 TR의 절반만큼 앞서 α/2 pulse를 주면 signal이 크게 출렁이지 않습니다. 화면은 on-resonance일 때이며, off-resonance에서는 어두운 띠가 나타납니다.',
    'The number of pulses shown adjusts to how long the steady state takes to build up.':
        '화면에 나오는 pulse 수는 steady state에 이르는 데 걸리는 시간에 맞춰 달라집니다.',
    'M from pulse to pulse':
        'Pulse마다 변하는 M',
    'drag to rotate':
        '끌어서 회전',
    'Signal after each pulse':
        '각 pulse 직후의 signal',
    'Steady state for each flip angle':
        'Flip angle에 따른 steady state',
    'Continue: Tissue contrast →':
        '이어서: Tissue contrast →',
    'Pulse number':
        'Pulse 번호',
    'now':
        '현재',
    '<strong>Full magnetization</strong> before the first pulse.':
        '<strong>Magnetization이 온전한 상태.</strong> 첫 pulse를 주기 전입니다.',
    '<strong>Approach.</strong> Each pulse uses up part of M and T1 restores only a little before the next one.':
        '<strong>Steady state로 가는 중.</strong> Pulse마다 M의 일부를 쓰는데, 다음 pulse 전까지 T1 recovery로 채워지는 양은 적습니다.',
    '<strong>Steady state.</strong> What each pulse removes, relaxation now restores: signal {0}.':
        '<strong>Steady state.</strong> 이제 pulse가 없앤 만큼 relaxation이 다시 채웁니다. Signal은 {0}입니다.',
    '<strong>Mostly proton density.</strong> A long TR and a short TE leave little T1 or T2 contrast, so the tissues look alike. CSF has the most protons but has recovered only to {0}, so it does not stand out.':
        '<strong>주로 proton density가 보입니다.</strong> TR이 길고 TE가 짧으면 T1과 T2에 의한 contrast가 작아 조직의 밝기가 서로 비슷합니다. CSF는 proton이 가장 많지만 {0}까지만 회복되어 두드러지지 않습니다.',
    '<b>About the picture.</b> The image is always scaled so that the brightest tissue is white. Compare the tissues within one image; the numbers and curves show the true signal.':
        '<b>그림에 대하여.</b> 영상은 항상 가장 밝은 조직이 흰색이 되도록 표시합니다. 영상에서는 조직끼리 밝기를 비교하고, 실제 signal의 크기는 숫자와 곡선에서 확인하세요.',
    'scaled to the brightest tissue':
        '가장 밝은 조직에 맞춰 표시',
    'M enlarged ×{0}':
        'M을 {0}배 확대'
}, [
    'Image <span class="highlight">Weighting</span>',
    'Flip angle α',
    'Echo',
    'T2 decay',
    'Weighting',
    'T1-weighted',
    'T2-weighted',
    'Proton density',
    'White matter <strong>{0}</strong>, CSF <strong>{1}</strong>',
    'White matter',
    'Steady state',
    'Sequence',
    'Spoiled GRE (FLASH, SPGR, T1-FFE)',
    'Balanced SSFP (TrueFISP, FIESTA, bFFE)',
    'Steady-state signal <strong>{0}</strong> · Ernst angle <strong>{1}°</strong>',
    'Pulse',
    'Flip angle (°)',
    'Spoiled GRE',
    'Balanced SSFP',
    'Ernst {0}°'
]);
