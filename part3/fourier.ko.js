/**
 * Korean text of Part 3.1. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 3.1: Fourier Transform | MR Physics Simulation':
        'Part 3.1: Fourier Transform | MR Physics 시뮬레이션',
    'The tool that turns a received signal into positions and images':
        '수신된 signal을 위치와 영상으로 바꾸는 도구',
    '<b>Why this matters for MRI.</b> The coil receives one mixed signal from the whole slice. If each position is made to ring at its own frequency, the recipe of the mixture is a map of positions.':
        '<b>MRI에서 왜 중요할까요?</b> Coil은 slice 전체에서 나온 signal을 하나로 섞인 상태로 받습니다. 위치마다 서로 다른 frequency로 signal을 내게 하면, 섞인 signal의 성분표가 곧 위치를 나타내는 지도가 됩니다.',
    '<b>Two views of one signal.</b> Time domain: what the coil records. Frequency domain: what it is made of. The Fourier transform converts one into the other, and its inverse converts it back without loss.':
        '<b>같은 signal을 보는 두 가지 방법.</b> Time domain은 coil이 기록한 그대로의 signal이고, frequency domain은 그 signal을 이루는 성분입니다. Fourier transform은 time domain을 frequency domain으로 바꾸고, inverse Fourier transform은 이를 손실 없이 되돌립니다.',
    '<b>In a formula.</b> S(f) = ∫ s(t) · e<sup>−i2πft</sup> dt. The factor e<sup>−i2πft</sup> is the winding; the integral is the average.':
        '<b>수식으로 쓰면</b> S(f) = ∫ s(t) · e<sup>−i2πft</sup> dt입니다. e<sup>−i2πft</sup>는 signal을 원에 감는 부분이고, 적분은 평균을 내는 부분입니다.',
    '<b>The coil does the same thing.</b> When a gradient is on, the tissue at each position is wound at its own rate and the coil adds everything up. So a k-space sample <i>is</i> one point of a Fourier transform, computed by physics (Part 4).':
        '<b>Coil도 똑같은 일을 합니다.</b> Gradient를 켜면 조직은 위치마다 다른 속도로 감기고, coil은 이를 모두 더합니다. 그래서 k-space sample 하나가 <i>곧</i> Fourier transform의 한 점입니다. 계산은 물리 현상이 대신 해 줍니다(Part 4).',
    'The peaks have some width because the signal lasts only one second. See the next step.':
        'Signal이 1초 동안만 이어지므로 peak에 어느 정도 폭이 생깁니다. 다음 단계에서 살펴봅니다.',
    'Short in one domain always means broad in the other. In MRI this rule returns again and again:':
        '한쪽 domain에서 짧으면 다른 쪽에서는 언제나 넓습니다. MRI 곳곳에서 이 규칙을 다시 만납니다:',
    '<b>Spectroscopy:</b> an uneven field shortens T2*, so peaks broaden and merge (Part 6).':
        '<b>Spectroscopy:</b> 자기장이 고르지 않으면 T2*가 짧아져 peak가 넓어지고 서로 합쳐집니다(Part 6).',
    '<b>Slice selection:</b> a shorter RF pulse contains a wider band of frequencies and excites a thicker slice.':
        '<b>Slice selection:</b> RF pulse가 짧을수록 더 넓은 범위의 frequency가 들어 있어 더 두꺼운 slice를 excitation시킵니다.',
    '<b>Resolution:</b> a longer readout covers more of k-space and separates finer detail.':
        '<b>Resolution:</b> Readout이 길수록 k-space를 더 넓게 채우므로 더 작은 구조까지 구별할 수 있습니다.',
    '<b>Rate sets the range.</b> Samples Δt apart cover a band of 1/Δt (the receiver bandwidth). Anything outside folds back in.':
        '<b>Sampling 속도가 범위를 정합니다.</b> Δt 간격으로 sampling하면 1/Δt 폭의 frequency를 담을 수 있습니다. 이 폭이 receiver bandwidth입니다. 여기서 벗어난 frequency는 안쪽으로 접혀 들어옵니다.',
    '<b>Duration sets the detail.</b> Sampling for T seconds separates frequencies 1/T apart.':
        '<b>Sampling 시간이 세밀함을 정합니다.</b> T초 동안 sampling하면 1/T만큼 떨어진 두 frequency를 구별할 수 있습니다.',
    '<b>In an image,</b> frequency stands for position, so range becomes <b>field of view</b> and detail becomes <b>pixel size</b>. Those two rules are the geometry of k-space (Part 4).':
        '<b>영상에서는</b> frequency가 위치를 뜻합니다. 그래서 범위는 <b>FOV</b>가 되고 세밀함은 <b>pixel 크기</b>가 됩니다. 이 두 규칙이 곧 k-space geometry입니다(Part 4).',
    '<b>k-space is the recipe of the image.</b> Each point stands for one stripe pattern: its direction and distance from the centre give the angle and the fineness, its brightness gives the strength, its phase gives the offset.':
        '<b>k-space는 영상의 성분표입니다.</b> 점 하나가 줄무늬 하나를 나타냅니다. 중심에서 본 방향과 거리는 줄무늬의 각도와 촘촘한 정도를, 밝기는 세기를, phase는 줄무늬가 밀린 정도를 알려 줍니다.',
    '<b>What the scanner does.</b> Gradients impose one stripe pattern after another on the patient, and the coil measures how strongly the anatomy contains each. An inverse Fourier transform adds them up again.':
        '<b>스캐너가 하는 일.</b> Gradient가 환자에게 줄무늬를 하나씩 차례로 입히면, coil은 해부 구조에 그 줄무늬가 얼마나 들어 있는지 측정합니다. Inverse Fourier transform은 이 줄무늬를 모두 다시 더합니다.',
    'This image is 128 × 128. The two k-space points on opposite sides of the centre belong to the same stripe pattern, so they are added as one wave.':
        '이 영상은 128 × 128입니다. k-space에서 중심을 사이에 두고 마주 보는 두 점은 같은 줄무늬에 속하므로 파동 하나로 묶어 더합니다.',
    'Waves add up':
        '파동 더하기',
    'What is hidden in a messy signal?':
        '복잡한 signal 속에는 무엇이 들어 있을까요?',
    'Any signal is a sum of pure waves. The spectrum is the recipe: which frequencies are in it, and how much of each. Change the recipe and watch the sum.':
        '어떤 signal이든 순수한 파동의 합입니다. Spectrum은 그 성분표로, 어떤 frequency가 얼마나 들어 있는지 보여 줍니다. 성분을 바꾸면서 합이 어떻게 달라지는지 보세요.',
    'You record a chord. What does its Fourier transform tell you?':
        '화음을 녹음했습니다. Fourier transform을 하면 무엇을 알 수 있을까요?',
    'How loud it is from moment to moment':
        '소리가 순간순간 얼마나 큰지',
    'Which notes are in it and how loud each one is':
        '어떤 음이 들어 있고 각각 얼마나 큰지',
    'Which note comes next':
        '다음에 어떤 음이 나올지',
    'The transform does not add information. It sorts the same signal by frequency instead of by time.':
        'Fourier transform이 정보를 더해 주지는 않습니다. 같은 signal을 시간 대신 frequency에 따라 정리할 뿐입니다.',
    'Tone of {0} Hz':
        '{0} Hz 음',
    'The pure waves':
        '순수한 파동',
    'the recipe':
        '성분표',
    'Their sum: the signal you record':
        '모두 더한 결과: 기록되는 signal',
    'Time (s)':
        '시간 (s)',
    'Amount':
        '크기',
    '<strong>Silence.</strong> An empty recipe gives a flat signal.':
        '<strong>무음.</strong> 성분이 하나도 없으면 signal은 평평합니다.',
    '<strong>A pure tone.</strong> One wave in time, one line in the spectrum at {0} Hz.':
        '<strong>순음.</strong> 시간으로 보면 파동 하나, spectrum으로 보면 {0} Hz에 선 하나입니다.',
    '<strong>{0} waves, one signal.</strong> The sum looks complicated, but its spectrum is just {1} lines.':
        '<strong>파동 {0}개, signal 하나.</strong> 합은 복잡해 보이지만 spectrum은 선 {1}개뿐입니다.',
    'Find a frequency':
        'Frequency 찾기',
    'How does the transform find the frequencies?':
        'Fourier transform은 frequency를 어떻게 찾아낼까요?',
    'It compares the signal with one test tone at a time. Wind the signal around a circle at the test frequency and take the average of all points.':
        '비교음을 하나씩 바꿔 가며 signal과 맞춰 봅니다. 비교음의 frequency로 signal을 원에 감고, 모든 점의 평균을 구합니다.',
    'What happens to the average when the test tone matches a tone in the signal?':
        '비교음이 signal 속의 음과 일치하면 평균은 어떻게 될까요?',
    'The points spread evenly, so the average is zero':
        '점이 고르게 퍼져 평균이 0이 된다',
    'The points pile up on one side, so the average is large':
        '점이 한쪽에 몰려 평균이 커진다',
    'Nothing changes':
        '아무것도 달라지지 않는다',
    'At a match every peak of the signal lands on the same side. At any other frequency the peaks land all around and cancel.':
        '일치하면 signal의 봉우리가 모두 같은 쪽에 놓입니다. 다른 frequency에서는 봉우리가 사방으로 흩어져 서로 상쇄됩니다.',
    'Sweep the test tone':
        '비교음 훑기',
    'Tone of {0} Hz in the signal':
        'Signal 속 {0} Hz 음',
    'Signal and test tone':
        'Signal과 비교음',
    'Signal wound around a circle':
        '원에 감은 signal',
    'dot = average':
        '점 = 평균',
    'Size of the average for each test tone':
        '비교음마다 구한 평균의 크기',
    '= the spectrum':
        '= spectrum',
    'Test tone {0} Hz':
        '비교음 {0} Hz',
    'Test frequency (Hz)':
        '비교 frequency (Hz)',
    'Match':
        '일치도',
    '<strong>Test tone 0 Hz.</strong> No winding yet. The average of the signal itself is close to zero.':
        '<strong>비교음 0 Hz.</strong> 아직 원에 감기 전입니다. Signal 자체의 평균은 0에 가깝습니다.',
    '<strong>Match at {0} Hz.</strong> The wound signal leans to one side, so its average moves away from the centre.':
        '<strong>{0} Hz에서 일치.</strong> 감긴 signal이 한쪽으로 쏠려 평균이 중심에서 벗어납니다.',
    '<strong>Done.</strong> The peaks list every tone in the signal, and their heights are its amounts.':
        '<strong>완료.</strong> Peak를 보면 signal에 든 음을 모두 알 수 있고, peak의 높이가 곧 그 음의 크기입니다.',
    '<strong>No match.</strong> The wound signal is spread all around, so the average stays near the centre.':
        '<strong>일치하지 않음.</strong> 감긴 signal이 사방으로 퍼져 평균이 중심 근처에 머뭅니다.',
    'Short means broad':
        '짧으면 넓다',
    'Why does a short signal give a broad line?':
        '짧은 signal은 왜 넓은 peak를 만들까요?',
    'A signal that fades quickly has little time to show its exact frequency. The faster it decays, the wider its line in the spectrum.':
        '금방 사라지는 signal은 정확한 frequency를 드러낼 시간이 부족합니다. Decay가 빠를수록 spectrum의 peak는 넓어집니다.',
    'T2* drops to half. What happens to the line in the spectrum?':
        'T2*가 절반으로 줄면 spectrum의 peak는 어떻게 될까요?',
    'It becomes half as wide':
        '폭이 절반으로 줄어든다',
    'It becomes twice as wide and lower':
        '폭이 두 배로 넓어지고 높이는 낮아진다',
    'It moves to another frequency':
        '다른 frequency로 옮겨 간다',
    'Linewidth = 1/(π·T2*). Halving T2* doubles the width; the area stays the same, so the peak is lower.':
        'Linewidth = 1/(π·T2*)입니다. T2*가 절반이 되면 폭은 두 배가 됩니다. 면적은 그대로이므로 peak는 낮아집니다.',
    'Decay time T2*':
        'Decay 시간 T2*',
    'Signal in time':
        '시간에 따른 signal',
    'Its spectrum':
        '이 signal의 spectrum',
    'width at half height: {0} Hz':
        '절반 높이에서 잰 폭: {0} Hz',
    '<strong>Fast decay, broad line.</strong> The signal is gone too soon to tell nearby frequencies apart, so its frequency is poorly defined.':
        '<strong>빠른 decay, 넓은 peak.</strong> Signal이 너무 빨리 사라져 가까운 frequency를 구별할 수 없으므로 frequency가 뚜렷하게 정해지지 않습니다.',
    '<strong>Slow decay, sharp line.</strong> The signal lasts long enough to tell even close frequencies apart.':
        '<strong>느린 decay, 좁은 peak.</strong> Signal이 오래 남아 서로 가까운 frequency도 구별할 수 있습니다.',
    '<strong>T2* = {0} ms gives a line {1} Hz wide.</strong> Move the slider and watch both sides change together.':
        '<strong>T2* = {0} ms이면 peak의 폭은 {1} Hz입니다.</strong> 슬라이더를 움직여 양쪽이 함께 변하는 모습을 보세요.',
    'How fast and how long must we sample?':
        '얼마나 빨리, 얼마나 오래 sampling해야 할까요?',
    'The scanner stores separate samples, not a smooth curve. The sampling rate limits which frequencies can be told apart. The duration limits how finely.':
        '스캐너는 매끈한 곡선이 아니라 띄엄띄엄 떨어진 sample을 저장합니다. Sampling 속도는 어느 범위의 frequency까지 구별할 수 있는지를 정하고, sampling 시간은 얼마나 세밀하게 구별할 수 있는지를 정합니다.',
    'A 60 Hz tone is sampled 100 times per second. Which frequency will you see?':
        '60 Hz 음을 1초에 100번 sampling합니다. 어떤 frequency로 보일까요?',
    '−40 Hz: it wraps to the other side':
        '−40 Hz: 반대쪽으로 넘어간다',
    'Nothing at all':
        '아무것도 보이지 않는다',
    'A rate of 100 per second only covers −50 to +50 Hz. Beyond +50 Hz a tone re-enters from the other side. In an image this is wrap-around (aliasing).':
        '1초에 100번이면 −50에서 +50 Hz까지만 담을 수 있습니다. +50 Hz를 넘은 음은 반대쪽에서 다시 들어옵니다. 영상에서는 이것이 wrap-around(aliasing)입니다.',
    'True frequency':
        '실제 frequency',
    'Samples per second':
        '초당 sample 수',
    'Covered band: <strong>±{0} Hz</strong> · finest step: <strong>{1} Hz</strong>':
        '범위: <strong>±{0} Hz</strong> · 최소 간격: <strong>{1} Hz</strong>',
    'Sampling time':
        'Sampling 시간',
    'True signal and its samples':
        '실제 signal과 그 sample',
    'Spectrum computed from the samples':
        'Sample로 계산한 spectrum',
    'True signal, {0}':
        '실제 signal, {0}',
    'Also fits the samples: {0}':
        '같은 sample을 지나는 signal: {0}',
    'covered band ±{0} Hz':
        '범위 ±{0} Hz',
    'true':
        '실제',
    'seen at {0}':
        '{0}로 보임',
    '<strong>Aliasing.</strong> {0} lies outside ±{1} Hz, so it appears at {2}. The samples alone cannot tell the two apart.':
        '<strong>Aliasing.</strong> {0}는 ±{1} Hz를 벗어나므로 {2}에 나타납니다. Sample만 보아서는 둘을 구별할 수 없습니다.',
    '<strong>Sampled well.</strong> {0} lies inside ±{1} Hz, so it appears where it should.':
        '<strong>제대로 sampling했습니다.</strong> {0}는 ±{1} Hz 안에 있으므로 제자리에 나타납니다.',
    'Images are waves':
        '영상도 파동이다',
    'Can an image be made of waves?':
        '파동으로 영상을 만들 수 있을까요?',
    'In two dimensions the waves are stripes: some coarse, some fine, in every direction. Add enough of them with the right strength and an image appears.':
        '2차원에서 파동은 줄무늬입니다. 굵은 것도 있고 촘촘한 것도 있으며 방향도 제각각입니다. 이런 줄무늬를 알맞은 세기로 충분히 더하면 영상이 나타납니다.',
    'You add the coarse stripes first. What do you see after the first 1% of the waves?':
        '굵은 줄무늬부터 더합니다. 전체 파동 가운데 처음 1%를 더하면 무엇이 보일까요?',
    'One corner of the brain, already sharp':
        '뇌의 한쪽 구석이 벌써 선명하게 보인다',
    'The whole brain, but blurred':
        '뇌 전체가 흐릿하게 보인다',
    'Random dots':
        '무작위로 흩어진 점이 보인다',
    'Every stripe covers the whole image. Coarse stripes give the overall shape and contrast; the fine ones only add edges and detail.':
        '줄무늬 하나하나가 영상 전체를 덮습니다. 굵은 줄무늬는 전체 모양과 contrast를 만들고, 촘촘한 줄무늬는 윤곽과 세부만 더합니다.',
    'Add the waves':
        '파동 더하기',
    '<strong>{0}</strong> of {1} waves added':
        '파동 {1}개 중 <strong>{0}</strong>개를 더함',
    'Loading…':
        '불러오는 중…',
    'The recipe: k-space':
        '영상의 성분표: k-space',
    'used so far':
        '쓴 부분',
    'The wave being added':
        '지금 더하는 파동',
    'Sum so far':
        '지금까지의 합',
    'Continue: Gradient encoding →':
        '이어서: Gradient encoding →',
    'Loading the image…':
        '영상을 불러오는 중…',
    '<strong>The first "wave"</strong> has no stripes at all: it is the average brightness of the image.':
        '<strong>첫 번째 "파동"</strong>에는 줄무늬가 전혀 없습니다. 영상의 평균 밝기입니다.',
    '<strong>Coarse stripes.</strong> Only a rough bright patch where the head is.':
        '<strong>굵은 줄무늬.</strong> 머리가 있는 자리만 어렴풋이 밝게 보입니다.',
    '<strong>Shape and contrast first.</strong> A tiny fraction of the waves already shows bright CSF and darker white matter.':
        '<strong>모양과 contrast가 먼저.</strong> 파동을 극히 일부만 더했는데도 밝은 CSF와 그보다 어두운 white matter가 보입니다.',
    '<strong>Finer and finer stripes.</strong> They hardly change the contrast but sharpen the edges.':
        '<strong>점점 더 촘촘한 줄무늬.</strong> Contrast는 거의 그대로이고 윤곽이 선명해집니다.',
    '<strong>All waves added.</strong> The image is complete. MRI measures exactly this recipe, k-space.':
        '<strong>모든 파동을 더했습니다.</strong> 영상이 완성되었습니다. MRI가 측정하는 것이 바로 이 성분표인 k-space입니다.',
    '<strong>Not quite a match.</strong> The wound signal is lopsided, so the average sits off the centre.':
        '<strong>정확히 일치하지는 않음.</strong> 감긴 signal이 한쪽으로 치우쳐 평균이 중심에서 벗어납니다.',
    '<strong>Exactly at the limit.</strong> +{0} Hz and −{1} Hz give the same samples, so the tone appears at both ends of the band.':
        '<strong>정확히 한계에 걸린 경우.</strong> +{0} Hz와 −{1} Hz는 sample이 똑같아서 범위의 양쪽 끝에 모두 나타납니다.'
}, [
    '<span class="highlight">Fourier</span> Transform',
    'Spectrum',
    'Frequency (Hz)',
    'Linewidth 1/(π·T2*) = <strong>{0} Hz</strong>',
    'Frequency',
    'Envelope e^(−t/T2*)',
    'Sampling',
    'Samples'
]);
