/**
 * Korean text of Part 3.2. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 3.2: Gradient Encoding | MR Physics Simulation':
        'Part 3.2: Gradient Encoding | MR Physics 시뮬레이션',
    'How three gradients turn position into frequency and phase':
        '세 가지 gradient가 위치를 frequency와 phase로 바꾸는 원리',
    'Fill k-space':
        'k-space 채우기',
    'k-space to image':
        'k-space에서 영상으로',

    // Step 1: slice selection
    'How do we excite only one slice?':
        '어떻게 slice 하나만 excitation시킬까요?',
    'The RF pulse reaches the whole patient, but it tips only protons that precess at its own frequency. A gradient along the patient gives every position a different frequency. Now the pulse finds just one slice.':
        'RF pulse는 환자 전체에 닿지만, 자기와 같은 frequency로 precession하는 proton만 눕힙니다. 환자의 길이 방향으로 gradient를 걸면 위치마다 frequency가 달라집니다. 그러면 pulse와 frequency가 맞는 slice는 하나뿐입니다.',
    'The gradient Gz becomes twice as strong, the RF pulse stays the same. What happens to the slice?':
        'RF pulse는 그대로 두고 gradient Gz만 두 배로 키웠습니다. Slice는 어떻게 될까요?',
    'It becomes twice as thick':
        '두 배로 두꺼워진다',
    'It becomes half as thick':
        '절반으로 얇아진다',
    'It moves toward the head':
        '머리 쪽으로 이동한다',
    'The line gets steeper, so the same band of frequencies fits into half the distance. A stronger gradient gives a thinner slice.':
        '직선이 가팔라져서 같은 frequency 범위가 절반의 거리 안에 들어갑니다. Gradient가 강할수록 slice는 얇아집니다.',
    'Send the RF pulse':
        'RF pulse 쏘기',
    'Slice gradient Gz':
        'Slice gradient Gz',
    'Length of the RF pulse':
        'RF pulse 길이',
    'Frequency of the RF pulse':
        'RF pulse의 frequency',
    'Slice: <strong>{0}</strong> thick, centre at <strong>{1} mm</strong><br>Bandwidth of the pulse: <strong>{2} kHz</strong>':
        'Slice 두께 <strong>{0}</strong>, 중심 위치 <strong>{1} mm</strong><br>Pulse의 bandwidth: <strong>{2} kHz</strong>',
    'Time × bandwidth (more = more lobes)':
        'Time × bandwidth (클수록 lobe가 많음)',
    '<b>Thickness.</b> Δz = BW / (γ̄·Gz). A thinner slice needs a stronger gradient or a longer pulse, because a longer pulse has a narrower bandwidth (BW).':
        '<b>두께.</b> Δz = BW / (γ̄·Gz). Slice를 얇게 하려면 gradient를 키우거나 pulse를 길게 해야 합니다. Pulse가 길수록 bandwidth(BW)가 좁아지기 때문입니다.',
    '<b>Position.</b> z = Δf / (γ̄·Gz). To move the slice, the scanner changes the frequency of the pulse. The patient and the table stay where they are.':
        '<b>위치.</b> z = Δf / (γ̄·Gz). Slice를 옮길 때 스캐너는 pulse의 frequency를 바꿉니다. 환자와 테이블은 움직이지 않습니다.',
    '<b>Shape.</b> The slice profile is roughly the Fourier transform of the RF pulse. An endless sinc pulse would give a perfectly rectangular slice. A real pulse is cut short, so the edges are rounded. More lobes give sharper edges, but the pulse needs more power or more time.':
        '<b>모양.</b> Slice profile은 대략 RF pulse의 Fourier transform입니다. 무한히 긴 sinc pulse라면 완전한 직사각형 slice가 됩니다. 실제 pulse는 짧게 잘려 있어 가장자리가 둥글어집니다. Lobe가 많을수록 가장자리가 선명해지지만, 그만큼 pulse의 세기나 시간이 더 필요합니다.',
    '<b>The second gradient lobe.</b> While the pulse is on, Gz also spreads the phase across the thickness of the slice. The short reversed lobe undoes this. Without it the slice would cancel its own signal.':
        '<b>두 번째 gradient lobe.</b> Pulse가 나가는 동안 Gz는 slice 두께 방향으로 phase도 벌려 놓습니다. 뒤따르는 짧은 반대 방향 lobe가 이것을 되돌립니다. 이 lobe가 없으면 slice 안의 signal이 서로 상쇄됩니다.',
    '<b>Try this.</b> Double Gz, then halve the pulse length: the slice is back to where it was. Under More controls set time × bandwidth to 2 and look at the edges of the profile.':
        '<b>직접 해 보기.</b> Gz를 두 배로 키운 다음 pulse 길이를 절반으로 줄여 보세요. Slice가 처음 두께로 돌아옵니다. 추가 설정에서 time × bandwidth를 2로 낮추고 profile의 가장자리도 살펴보세요.',
    'The frequencies are shown as differences from f₀ (63.9 MHz at 1.5 T). The picture shows how far the protons tip, not the phase. Based on: J Magn Reson Imaging 35:1038-1054 (2012).':
        'Frequency는 f₀(1.5 T에서 63.9 MHz)와의 차이로 표시했습니다. 그림은 proton이 얼마나 누웠는지만 보여 주고 phase는 나타내지 않습니다. 참고 문헌: J Magn Reson Imaging 35:1038-1054 (2012).',
    'Frequency along the patient':
        'z 위치에 따른 frequency',
    'Fourier transform of the pulse':
        'pulse의 Fourier transform',
    'RF pulse: {0} kHz wide':
        'RF pulse: 폭 {0} kHz',
    'Position along the patient z (mm)':
        '환자 길이 방향 위치 z (mm)',
    'This pulse':
        '현재 pulse',
    'Ideal slice':
        '이상적인 slice',
    'Distance from the centre of the slice (mm)':
        'Slice 중심에서의 거리 (mm)',
    'Distance (mm)':
        '거리 (mm)',
    'Tipping':
        '누운 정도',
    '<strong>No gradient yet.</strong> The line is flat: all protons precess at the same frequency. A pulse at f₀ would now tip the whole patient.':
        '<strong>아직 gradient가 없습니다.</strong> 직선이 수평이므로 모든 proton이 같은 frequency로 precession합니다. 지금 f₀의 pulse를 쏘면 환자 전체의 proton이 눕습니다.',
    '<strong>Gradient on.</strong> The field now rises evenly along the patient, and so does the precession frequency.':
        '<strong>Gradient 켜짐.</strong> 이제 환자의 한쪽 끝에서 반대쪽 끝으로 갈수록 자기장이 일정하게 세지고, precession frequency도 그만큼 높아집니다.',
    '<strong>The slice lies outside this view.</strong> No position shown here has the frequency of the pulse.':
        '<strong>Slice가 화면 밖에 있습니다.</strong> 여기 보이는 위치 중에는 pulse와 frequency가 맞는 곳이 없습니다.',
    '<strong>RF pulse.</strong> Only where the line crosses the orange band do the frequencies match. There the protons tip, everywhere else they stay upright.':
        '<strong>RF pulse.</strong> 직선이 주황색 띠와 만나는 곳에서만 frequency가 맞습니다. 그곳의 proton만 눕고, 나머지는 그대로 서 있습니다.',
    '<strong>Gz is reversed for a moment.</strong> This brings the protons of the slice back in step. The line above still shows the slope during the pulse.':
        '<strong>Gz를 잠깐 반대로 겁니다.</strong> Slice 안에서 어긋난 proton의 phase가 다시 맞춰집니다. 위의 직선은 pulse 동안의 기울기를 그대로 보여 줍니다.',
    '<strong>One slice of {0} is excited.</strong> Its thickness is the bandwidth divided by the slope of the line during the pulse. Only this slice can now give a signal.':
        '<strong>{0} 두께의 slice 하나가 excitation되었습니다.</strong> 두께는 bandwidth를 pulse 동안의 직선 기울기로 나눈 값입니다. 이제 이 slice에서만 signal이 나옵니다.',

    // Step 2: frequency encoding
    'How does one signal tell left from right?':
        'Signal 하나로 왼쪽과 오른쪽을 어떻게 구별할까요?',
    'While the signal is read, a gradient along x is on. Protons on the right precess faster than those on the left. The coil hears all of them at once, and the Fourier transform sorts them by frequency.':
        'Signal을 읽는 동안 x 방향 gradient를 켭니다. 오른쪽 proton은 왼쪽 proton보다 빠르게 precession합니다. Coil은 모든 signal을 한꺼번에 받고, Fourier transform이 이것을 frequency별로 나눕니다.',
    'Two tubes lie side by side and the readout gradient is on. What does the spectrum of the signal look like?':
        '튜브 두 개가 나란히 있고 readout gradient가 켜져 있습니다. Signal의 spectrum은 어떤 모양일까요?',
    'One peak, because there is only one signal':
        'Signal이 하나이므로 peak도 하나',
    'Two peaks, one for each tube':
        '튜브마다 하나씩, peak 두 개',
    'A random pattern':
        '무작위 패턴',
    'With the gradient on, frequency means position. The spectrum is a picture of the object along x.':
        'Gradient가 켜져 있으면 frequency가 곧 위치입니다. 그래서 spectrum을 보면 물체가 x축의 어디에 얼마나 있는지 알 수 있습니다.',
    'Read the signal':
        'Signal 읽기',
    'Object':
        '물체',
    'Two tubes':
        '튜브 두 개',
    'Three tubes':
        '튜브 세 개',
    'One block':
        '블록 하나',
    'Wider than the FOV':
        'FOV보다 넓은 물체',
    'Field of view: <strong>{0}</strong> · pixel: <strong>{1}</strong><br>Readout: <strong>{2} ms</strong>':
        'FOV: <strong>{0}</strong> · pixel: <strong>{1}</strong><br>Readout: <strong>{2} ms</strong>',
    'Keep the field of view (Gx and bandwidth change together)':
        'FOV 고정 (Gx와 bandwidth가 함께 변함)',
    'Number of samples':
        'Sample 수',
    'off':
        '없음',
    'low':
        '약함',
    'high':
        '강함',
    'New noise':
        '새 noise',
    'SNR compared with the starting settings: <strong>{0}×</strong>':
        '처음 설정과 비교한 SNR: <strong>{0}×</strong>',
    '<b>Frequency is position.</b> f = γ̄·Gx·x. The Fourier transform turns the list of frequencies back into a list of positions.':
        '<b>Frequency가 곧 위치입니다.</b> f = γ̄·Gx·x. Fourier transform은 frequency 목록을 다시 위치 목록으로 바꿉니다.',
    '<b>Why the echo is in the middle.</b> A short reversed gradient first spreads the arrows. The readout gradient then brings them back together and spreads them again. This is the gradient echo of Part 1.':
        '<b>Echo가 가운데에 생기는 이유.</b> 먼저 짧은 반대 방향 gradient가 화살표를 벌려 놓습니다. 이어서 readout gradient가 화살표를 다시 모았다가 또 벌립니다. Part 1에서 본 gradient echo입니다.',
    '<b>Field of view.</b> FOV = BW / (γ̄·Gx). Tissue outside it has frequencies beyond the receiver bandwidth and wraps to the other side. Choose <b>Wider than the FOV</b> to see this, then lower Gx. This receiver has no filter. A real scanner samples faster along the readout and filters out what lies outside, so there the image is only cut off. In practice wrap-around appears along the phase-encoding direction (4.1).':
        '<b>FOV.</b> FOV = BW / (γ̄·Gx). FOV 밖에 있는 조직의 frequency는 receiver bandwidth를 벗어나 반대편에 나타납니다. <b>FOV보다 넓은 물체</b>를 골라 확인한 다음 Gx를 낮춰 보세요. 여기서는 receiver에 filter가 없다고 가정했습니다. 실제 스캐너는 readout 방향으로 더 빨리 sampling하고 FOV 밖의 signal을 filter로 걸러 내므로, 이 방향에서는 영상이 잘릴 뿐입니다. 실제 검사에서 wrap-around는 phase encoding 방향으로 나타납니다(4.1).',
    '<b>Pixel size.</b> Δx = FOV / N. More samples mean a longer readout and finer detail.':
        '<b>Pixel 크기.</b> Δx = FOV / N. Sample이 많아지면 readout이 길어지고 더 작은 구조가 보입니다.',
    '<b>A common misconception:</b> more bandwidth gives more resolution. It does not. At the same FOV and matrix it shortens the readout, so there is less time to average the noise (SNR falls with √BW). In return, chemical shift and distortion get smaller.':
        '<b>흔한 오해:</b> Bandwidth를 넓히면 resolution이 좋아진다. 그렇지 않습니다. FOV와 matrix가 같으면 readout이 짧아질 뿐입니다. Noise를 평균할 시간이 줄어 SNR은 √BW에 반비례해 낮아집니다. 대신 chemical shift와 distortion은 작아집니다.',
    '<b>Try this.</b> Turn the noise on, tick <b>Keep the field of view</b> and lower the bandwidth: the noise floor drops.':
        '<b>직접 해 보기.</b> Noise를 켜고 <b>FOV 고정</b>을 선택한 다음 bandwidth를 낮춰 보세요. 바닥에 깔린 noise가 줄어듭니다.',
    'As in Part 1, the arrows are drawn in the rotating frame. The receiver has two channels, which look at the white arrow from two sides: the real part shows how far it points up, the imaginary part how far it points sideways. Relaxation is left out here. The animation slows down around the echo; the gradient and the precession speeds stay the same.':
        '화살표는 Part 1처럼 rotating frame에서 본 모습입니다. Receiver에는 흰색 화살표를 서로 다른 두 방향에서 보는 channel이 두 개 있습니다. Real part는 화살표가 위로 향한 정도, imaginary part는 옆으로 향한 정도입니다. 여기서는 relaxation을 생략했습니다. 애니메이션은 echo 부근에서 느려지지만, gradient의 세기와 precession 속도는 그대로입니다.',
    'The object while the gradient is on':
        'Gradient가 켜진 동안의 물체',
    'What the coil receives':
        'Coil이 받는 signal',
    'all tubes added up':
        '모든 튜브의 합',
    'Received signal':
        '수신된 signal',
    'Its Fourier transform':
        'Signal의 Fourier transform',
    '= the object along x':
        '= x 위치별 proton 양',
    'slower':
        '느림',
    'faster':
        '빠름',
    'Speed because of Gx: up to ±{0} kHz':
        'Gx 때문에 달라지는 속도: 최대 ±{0} kHz',
    'Protons of each tube added up':
        '튜브별 proton의 합',
    'Time (ms), 0 = echo':
        '시간 (ms), 0 = echo',
    'Position x (mm), {0} Hz per mm':
        '위치 x (mm), 1 mm당 {0} Hz',
    'Amount':
        'Proton 양',
    'Calculated from the samples':
        'sample로 계산한 값',
    'True object':
        '실제 물체',
    '<strong>Ready to read.</strong> A short reversed gradient has already spread the arrows. The readout gradient will now bring them back together.':
        '<strong>읽을 준비가 되었습니다.</strong> 짧은 반대 방향 gradient가 이미 화살표를 벌려 놓았습니다. 이제 readout gradient가 화살표를 다시 모읍니다.',
    '<strong>The gradient is on.</strong> The faster arrows on the right turn clockwise, the slower ones on the left turn the other way. They are coming back together.':
        '<strong>Gradient 켜짐.</strong> 빠른 오른쪽 화살표는 시계 방향으로, 느린 왼쪽 화살표는 반시계 방향으로 돕니다. 벌어졌던 화살표가 다시 모이는 중입니다.',
    '<strong>Echo.</strong> For a moment all arrows point the same way and the signal is largest.':
        '<strong>Echo.</strong> 이 순간 모든 화살표가 같은 방향을 가리켜 signal이 가장 큽니다.',
    '<strong>Spreading again.</strong> Every new sample makes the Fourier transform sharper.':
        '<strong>다시 벌어지는 중.</strong> Sample이 하나씩 늘 때마다 Fourier transform이 선명해집니다.',
    '<strong>Wrap-around.</strong> Tissue outside the field of view appears on the opposite side. Real scanners filter it out in this direction (see Explain more).':
        '<strong>Wrap-around.</strong> FOV 밖의 조직이 반대편에 나타납니다. 실제 스캐너는 이 방향에서 FOV 밖의 signal을 filter로 걸러 냅니다(자세히 보기 참고).',
    '<strong>Done.</strong> The spectrum shows how much of the object lies at each position x. Everything above and below is added together; the next step separates it.':
        '<strong>완료.</strong> Spectrum은 물체가 x축의 어디에 얼마나 있는지 보여 줍니다. 위아래는 아직 합쳐져 있고, 다음 단계에서 나눕니다.',

    // Step 3: phase encoding
    'And up and down? Frequency is already taken.':
        '위아래는 어떻게 할까요? Frequency는 이미 썼습니다.',
    'Before the readout, a second gradient (Gy) is on for a short time. While it is on, the upper rows run faster. Then it is switched off. All rows run at the same speed again, but the upper rows keep their head start.':
        'Readout 전에 두 번째 gradient(Gy)를 잠깐 켭니다. 켜져 있는 동안 위쪽 줄이 더 빠르게 돕니다. Gy를 끄면 모든 줄이 다시 같은 속도로 돌지만, 위쪽 줄이 앞서간 만큼은 그대로 남습니다.',
    'Gy is switched off before the signal is read. What is left of it?':
        'Gy는 signal을 읽기 전에 꺼집니다. 무엇이 남을까요?',
    'Nothing: all rows are the same again':
        '아무것도 남지 않는다: 모든 줄이 다시 같아진다',
    'Each row keeps its own phase':
        '줄마다 다른 phase가 남는다',
    'Each row keeps its own frequency':
        '줄마다 다른 frequency가 남는다',
    'After Gy all rows run equally fast, but they no longer point the same way. This fixed difference in phase is the phase encoding.':
        'Gy가 꺼지면 모든 줄이 같은 속도로 돌지만, 가리키는 방향은 서로 다릅니다. 이렇게 고정된 phase 차이가 phase encoding입니다.',
    'Play the gradients':
        'Gradient 재생',
    'Phase-encoding step (strength of Gy)':
        'Phase encoding 단계 (Gy의 세기)',
    'Gy is off: all rows stay in step':
        'Gy 꺼짐: 모든 줄의 phase가 같음',
    'From bottom to top the phase makes <strong>{0}</strong> full turns':
        '맨 아래에서 맨 위까지 phase가 도는 횟수: <strong>{0}</strong>바퀴',
    '<b>Why not a second frequency?</b> If both gradients were on during the readout, they would add up to one tilted gradient. Many positions would then share the same frequency.':
        '<b>Frequency를 한 번 더 쓰면 안 될까요?</b> Readout 동안 두 gradient를 함께 켜면 둘이 합쳐져 비스듬한 gradient 하나가 됩니다. 그러면 frequency가 같은 위치가 여러 곳 생깁니다.',
    '<b>One step is not enough.</b> The coil measures only the sum of all rows. So the scan is repeated with a different strength of Gy each time: 16 rows need 16 steps. From step to step, each row turns by an amount that depends on its height. That is again a frequency, only sampled very slowly, once per TR.':
        '<b>한 번으로는 부족합니다.</b> Coil은 모든 줄의 합만 측정합니다. 그래서 Gy의 세기를 매번 바꿔 가며 측정을 반복합니다. 16줄이면 16번이 필요합니다. 단계가 바뀔 때마다 각 줄은 높이에 따라 정해진 만큼 돕니다. 이것도 일종의 frequency이며, TR마다 한 번씩 아주 느리게 sampling할 뿐입니다.',
    '<b>What this means for the scan time.</b> Every phase-encoding step costs one TR. More samples along the readout are almost free. This is why the phase direction is usually the shorter one, and why motion shows up as ghosts along it.':
        '<b>Scan time에 미치는 영향.</b> Phase encoding 단계가 하나 늘 때마다 TR이 한 번 더 필요합니다. 반면 readout 방향의 sample은 늘려도 시간이 거의 늘지 않습니다. 그래서 phase encoding 방향은 보통 몸의 짧은 쪽으로 잡습니다. 움직임이 이 방향으로 ghost를 만드는 것도 같은 이유입니다.',
    '<b>Moons.</b> A full moon points the same way as at the start, a new moon points the opposite way. The bright and dark stripes are the pattern that this k-space point measures.':
        '<b>달 모양.</b> 보름달은 처음과 같은 방향, 완전히 어두운 달은 반대 방향을 가리킨다는 뜻입니다. 밝고 어두운 줄무늬가 바로 이 k-space 점이 측정하는 패턴입니다.',
    '<b>About the picture.</b> In a real sequence Gy and the first part of Gx are played at the same time. Here they follow each other, so that you can see each effect alone. The rephasing lobe of Gz is left out.':
        '<b>그림에 대하여.</b> 실제 sequence에서는 Gy와 Gx의 첫 부분을 동시에 켭니다. 여기서는 각각의 효과를 따로 볼 수 있도록 차례로 켰습니다. Gz의 rephasing lobe는 생략했습니다.',
    'Phase of every voxel':
        'Voxel별 phase',
    'full moon = in step':
        '보름달 = phase가 맞음',
    'Where we are in k-space':
        'k-space에서의 현재 위치',
    'speed now':
        '현재 속도',
    'same speed':
        '속도 같음',
    'Time (schematic)':
        '시간 (모식도)',
    '<strong>Before the pulse sequence.</strong> The slice is about to be excited.':
        '<strong>Pulse sequence 시작 전.</strong> 이제 slice를 excitation시킬 차례입니다.',
    '<strong>After the 90° pulse</strong> all voxels are in step: every moon is full.':
        '<strong>90° pulse 직후</strong>에는 모든 voxel의 phase가 맞습니다. 그래서 모두 보름달입니다.',
    '<strong>Step 0:</strong> Gy stays off, so no row gets a head start.':
        '<strong>0번 단계:</strong> Gy를 켜지 않으므로 앞서가는 줄이 없습니다.',
    '<strong>Gy is on.</strong> The upper rows run faster, the lower rows slower. Stripes appear, one above the other.':
        '<strong>Gy 켜짐.</strong> 위쪽 줄은 빠르게, 아래쪽 줄은 느리게 돕니다. 가로 줄무늬가 위아래로 층층이 나타납니다.',
    '<strong>Gy is on, reversed.</strong> Now the lower rows run faster and the upper rows slower. Stripes appear, one above the other.':
        '<strong>Gy가 반대 방향으로 켜짐.</strong> 이번에는 아래쪽 줄이 빠르고 위쪽 줄이 느립니다. 가로 줄무늬가 위아래로 층층이 나타납니다.',
    '<strong>Nothing has changed.</strong> All rows are still in step.':
        '<strong>달라진 것이 없습니다.</strong> 모든 줄의 phase가 여전히 맞습니다.',
    '<strong>Gy is off.</strong> All rows run equally fast again, but the stripes stay. This is the phase encoding.':
        '<strong>Gy 꺼짐.</strong> 모든 줄이 다시 같은 속도로 돌지만 줄무늬는 남아 있습니다. 이것이 phase encoding입니다.',
    '<strong>Gy is off, the pattern stays.</strong> Neighbouring rows are half a turn apart: moons lit from the left and from the right alternate. This is the finest pattern.':
        '<strong>Gy 꺼짐, 패턴은 그대로.</strong> 이웃한 줄의 phase가 정확히 반 바퀴씩 달라, 왼쪽이 밝은 반달과 오른쪽이 밝은 반달이 번갈아 나타납니다. 가장 촘촘한 줄무늬입니다.',
    '<strong>Gx, reversed.</strong> It spreads the columns, to be ready for the readout. Upright stripes appear.':
        '<strong>반대 방향 Gx.</strong> Readout을 준비하기 위해 좌우 방향으로 phase를 벌려 놓습니다. 세로 줄무늬가 나타납니다.',
    '<strong>Gx, reversed.</strong> It spreads the columns, to be ready for the readout. The stripes tilt.':
        '<strong>반대 방향 Gx.</strong> Readout을 준비하기 위해 좌우 방향으로 phase를 벌려 놓습니다. 줄무늬가 기울어집니다.',
    '<strong>Readout.</strong> Gx turns the columns at different speeds while the coil listens. The vertical phase stays the same all the time.':
        '<strong>Readout.</strong> Coil이 signal을 받는 동안 Gx가 세로줄마다 다른 속도로 돌립니다. 위아래 방향의 phase 차이는 내내 그대로입니다.',
    '<strong>One line of k-space is done:</strong> ky = {0}. For the next line the sequence starts again with another strength of Gy.':
        '<strong>k-space 한 줄 완성:</strong> ky = {0}. 다음 줄을 채우려면 Gy의 세기를 바꿔 sequence를 처음부터 다시 시작합니다.',

    // Step 4: filling k-space
    'How many measurements does an image need?':
        '영상 한 장을 만들려면 몇 번 측정해야 할까요?',
    'The coil never sees single voxels, only their sum. At every moment this sum is one number, and it is stored as one point of k-space. One readout fills one line. Then the next phase-encoding step follows.':
        'Coil은 voxel을 하나씩 구별하지 못하고 그 합만 받습니다. 매 순간의 합은 숫자 하나이고, 이 숫자가 k-space의 점 하나로 저장됩니다. Readout 한 번이 한 줄을 채우면 다음 phase encoding 단계로 넘어갑니다.',
    'An image has 16 × 16 pixels. How often must the sequence be repeated?':
        '영상이 16 × 16 pixel입니다. Sequence를 몇 번 반복해야 할까요?',
    'Once':
        '한 번',
    '16 times':
        '16번',
    '256 times':
        '256번',
    'One readout delivers a whole line of 16 samples. The number of phase-encoding steps sets the scan time: TR × steps × averages.':
        'Readout 한 번으로 sample 16개, 곧 한 줄 전체를 얻습니다. Scan time은 phase encoding 단계 수가 정합니다: TR × 단계 수 × average.',
    'Start the scan':
        '검사 시작',
    'Letter L':
        '글자 L',
    'Two blocks':
        '블록 두 개',
    'Single voxel':
        'Voxel 하나',
    'Disc':
        '원판',
    'Vertical bar':
        '세로 막대',
    'Every voxel the same':
        '모든 voxel이 같음',
    'Samples: <strong>{0}</strong> of {1} · readouts finished: <strong>{2}</strong> of {3}':
        'Sample: {1}개 중 <strong>{0}</strong>개 · 끝난 readout: {3}번 중 <strong>{2}</strong>번',
    'Receiver noise per sample':
        'Sample당 receiver noise',
    '<b>Every sample contains every voxel.</b> A point of k-space is not a pixel. It says how well the object matches one stripe pattern.':
        '<b>모든 sample에는 모든 voxel이 들어 있습니다.</b> k-space의 점은 pixel이 아닙니다. 물체가 한 줄무늬 패턴과 얼마나 잘 맞는지를 나타냅니다.',
    '<b>Why the centre is bright.</b> At kx = 0, ky = 0 the effects of the gradients cancel out (this is the echo), so all arrows line up and the sum is largest. Farther out the arrows point in many directions and nearly cancel.':
        '<b>중심이 밝은 이유.</b> kx = 0, ky = 0에서는 gradient의 효과가 서로 상쇄되어(echo) 모든 화살표가 나란하고 합이 가장 큽니다. 중심에서 멀어질수록 화살표가 제각각의 방향을 향해 거의 상쇄됩니다.',
    '<b>Scan time</b> = TR × phase-encoding steps × averages. With a TR of 500 ms, 256 steps take about 2 minutes.':
        '<b>Scan time</b> = TR × phase encoding 단계 수 × average. TR이 500 ms이면 256단계에 약 2분이 걸립니다.',
    '<b>Try this.</b> Choose <b>Single voxel</b>: every point of k-space is equally bright, only the phase differs. A single point contains all stripe patterns.':
        '<b>직접 해 보기.</b> <b>Voxel 하나</b>를 골라 보세요. k-space의 모든 점이 똑같이 밝고 phase만 다릅니다. 점 하나에는 모든 줄무늬 패턴이 들어 있기 때문입니다.',
    'The scan starts slowly and then speeds up. k-space is shown on a logarithmic scale.':
        '검사는 천천히 시작했다가 점점 빨라집니다. k-space는 로그 눈금으로 표시했습니다.',
    '1. Each voxel has its own phase':
        '1. Voxel마다 다른 phase',
    '2. The coil adds them up':
        '2. Coil이 모두 더함',
    '3. One sample in k-space':
        '3. k-space의 sample 하나',
    'Gy changes from line to line':
        '줄마다 Gy가 바뀜',
    'Signal of this readout':
        '이번 readout의 signal',
    'the scale changes from line to line':
        '세로축 눈금은 줄마다 다름',
    'shown ×{0}':
        '×{0} 확대',
    'Signal = {0}% (shown ×{1})':
        'Signal = {0}% (×{1} 확대)',
    'All in step':
        '모두 나란함',
    'Time within one TR (schematic)':
        '한 TR 안의 시간 (모식도)',
    'kx (= time during the readout)':
        'kx (= readout 동안의 시간)',
    '<strong>Before the scan</strong> k-space is empty. Every arrow is one voxel that contains tissue.':
        '<strong>검사 전</strong>에는 k-space가 비어 있습니다. 화살표 하나는 조직이 있는 voxel 하나입니다.',
    '<strong>First line, sample {0}.</strong> Gy and Gx have turned the arrows to this pattern. The coil adds them up, and the sum goes into one cell.':
        '<strong>첫째 줄, sample {0}번.</strong> Gy와 Gx가 화살표를 이런 모양으로 돌려 놓았습니다. Coil이 모두 더하고, 그 합이 한 칸에 기록됩니다.',
    '<strong>First line complete.</strong> The magnetization is excited again, and Gy gets its next strength.':
        '<strong>첫째 줄 완성.</strong> 다시 excitation시키고 Gy를 다음 세기로 바꿉니다.',
    '<strong>Central lines.</strong> The closer to the centre of k-space, the less the arrows differ. At the centre they all point the same way, and the sum is largest.':
        '<strong>중심의 줄.</strong> k-space 중심에 가까울수록 화살표끼리 방향 차이가 작습니다. 정중앙에서는 모두 같은 방향을 가리켜 합한 signal이 가장 큽니다.',
    '<strong>Line by line.</strong> Each repetition brings a new strength of Gy and fills one more line.':
        '<strong>한 줄씩.</strong> 반복할 때마다 Gy의 세기가 바뀌고 한 줄이 더 채워집니다.',
    '<strong>k-space is full:</strong> {0} repetitions with {1} samples each. It does not look like the object, but it contains everything needed for the image.':
        '<strong>k-space가 다 찼습니다:</strong> {0}번 반복, 한 번에 sample {1}개. 물체처럼 보이지는 않지만, 영상을 만드는 데 필요한 정보가 모두 들어 있습니다.',

    // Step 5: image
    'How do these numbers become a picture?':
        '이 숫자들이 어떻게 영상이 될까요?',
    'Each value in k-space tells how strongly one stripe pattern is contained in the object, and where its stripes lie. Draw all these patterns with the right strength and add them up. This is the inverse Fourier transform.':
        'k-space의 값 하나는 한 줄무늬 패턴이 물체에 얼마나 강하게 들어 있는지, 그 줄무늬가 어디에 놓이는지를 알려 줍니다. 모든 패턴을 알맞은 세기로 그려 더하면 됩니다. 이것이 inverse Fourier transform입니다.',
    'The receiver adds a little noise to every sample of k-space. Where does it show up in the image?':
        'Receiver에서 k-space의 모든 sample에 noise가 조금씩 더해집니다. 영상에서는 어디에 나타날까요?',
    'Only where there is tissue':
        '조직이 있는 곳에만',
    'Evenly everywhere, even in the air':
        '공기까지 포함해 어디에나 고르게',
    'Only at the edges':
        '가장자리에만',
    'Every sample becomes a stripe pattern across the whole image, so its noise is spread over all pixels. That is why SNR is measured against the air around the patient.':
        'Sample 하나는 영상 전체를 덮는 줄무늬 패턴이 되므로, 그 noise도 모든 pixel에 퍼집니다. 그래서 SNR을 잴 때 환자 주변 공기의 noise를 기준으로 삼습니다.',
    'Add the patterns':
        '패턴 더하기',
    'Averages (NEX)':
        'Average (NEX)',
    'No noise: the image is exact':
        'Noise 없음: 물체와 똑같은 영상',
    'Expected SNR of the finished image: <strong>{0}</strong>':
        '완성된 영상의 예상 SNR: <strong>{0}</strong>',
    'Order of adding':
        '더하는 순서',
    'centre first':
        '중심부터',
    'line by line':
        '한 줄씩',
    '<b>In a formula.</b> ρ(x, y) = (1/N²) · Σ S(kx, ky) · e<sup>+i2π(kx·x + ky·y)</sup>. Each term is one stripe pattern.':
        '<b>수식으로 쓰면.</b> ρ(x, y) = (1/N²) · Σ S(kx, ky) · e<sup>+i2π(kx·x + ky·y)</sup>. 항 하나가 줄무늬 패턴 하나입니다.',
    '<b>Coarse and fine.</b> Points near the centre of k-space are coarse stripes: they give shape and contrast. Points far out are fine stripes: they give edges and detail.':
        '<b>굵은 줄무늬와 촘촘한 줄무늬.</b> k-space 중심에 가까운 점은 굵은 줄무늬로, 모양과 contrast를 만듭니다. 중심에서 먼 점은 촘촘한 줄무늬로, 윤곽과 작은 구조를 만듭니다.',
    '<b>The order does not matter</b> for the final image, because a sum does not depend on order. A scanner calculates it all at once with a fast Fourier transform (FFT). Choose <b>line by line</b> under More controls to compare.':
        '<b>더하는 순서는</b> 최종 영상에 영향을 주지 않습니다. 합은 순서와 상관없기 때문입니다. 스캐너는 fast Fourier transform(FFT)으로 한 번에 계산합니다. 추가 설정에서 <b>한 줄씩</b>을 골라 비교해 보세요.',
    '<b>Averages.</b> SNR grows with √NEX: four averages double it, but the scan takes four times as long. In this model SNR = N · √NEX / σ for a voxel of signal 1. The signal per voxel stays the same when the matrix changes; in a real scan smaller voxels give less signal (Part 4).':
        '<b>Average.</b> SNR은 √NEX에 비례합니다. 네 번 평균하면 SNR이 두 배가 되지만 scan time은 네 배로 늘어납니다. 이 모델에서 signal이 1인 voxel의 SNR = N · √NEX / σ입니다. 여기서는 matrix를 바꿔도 voxel당 signal이 그대로지만, 실제 검사에서는 voxel이 작아지면 signal도 줄어듭니다(Part 4).',
    '<b>A common misconception:</b> a point of k-space is a pixel. Each sample contains signal from every voxel, and each pixel is built from every sample.':
        '<b>흔한 오해:</b> k-space의 점은 pixel이다. 그렇지 않습니다. 모든 sample에는 모든 voxel의 signal이 들어 있고, 모든 pixel은 모든 sample로 만들어집니다.',
    'Continue: k-space geometry →':
        '이어서: k-space geometry →',
    'used so far':
        '지금까지 쓴 부분',
    'The pattern being added':
        '지금 더하는 패턴',
    'Sum so far':
        '지금까지의 합',
    'Brightness along one row of the image':
        '영상 한 줄의 밝기',
    'the row marked in yellow':
        '노란색으로 표시한 줄',
    'Position x (pixels)':
        '위치 x (pixel)',
    'Brightness':
        '밝기',
    '<strong>k-space is full, the image is still empty.</strong> Now each sample is turned back into its stripe pattern.':
        '<strong>k-space는 다 찼지만 영상은 아직 비어 있습니다.</strong> 이제 sample을 하나씩 줄무늬 패턴으로 되돌립니다.',
    '<strong>Image complete.</strong> The noise of all samples is spread evenly over the whole picture, over tissue and air alike.':
        '<strong>영상 완성.</strong> 모든 sample의 noise가 조직과 공기를 가리지 않고 영상 전체에 고르게 퍼집니다.',
    '<strong>Image complete.</strong> Without noise the sum is exactly the object.':
        '<strong>영상 완성.</strong> Noise가 없으면 합이 물체와 정확히 같습니다.',
    '<strong>Outer lines first.</strong> They hold only fine stripes, so the picture stays dark, with only faint horizontal edges.':
        '<strong>바깥쪽 줄부터.</strong> 촘촘한 줄무늬만 들어 있어서 영상은 아직 어둡고 가로 윤곽만 희미하게 나타납니다.',
    '<strong>Now the central lines.</strong> They bring the large areas and the contrast.':
        '<strong>이제 중심의 줄.</strong> 넓은 영역과 contrast가 채워집니다.',
    '<strong>The outer lines on the other side.</strong> The shape is already there. These lines only sharpen the horizontal edges.':
        '<strong>반대쪽 바깥 줄.</strong> 모양은 이미 나타났습니다. 이 줄들은 가로 방향의 윤곽을 더 선명하게 할 뿐입니다.',
    '<strong>The centre of k-space</strong> has no stripes at all: it is the average brightness.':
        '<strong>k-space의 중심</strong>에는 줄무늬가 없습니다. 영상의 평균 밝기를 나타냅니다.',
    '<strong>Coarse stripes first.</strong> {0} of {1} patterns added: so far only broad bright and dark areas.':
        '<strong>굵은 줄무늬부터.</strong> 패턴 {1}개 중 {0}개를 더했습니다. 아직은 넓은 영역의 밝고 어두움만 보입니다.',
    '<strong>Coarse stripes first.</strong> After {0} of {1} patterns the shape is already there, but blurred.':
        '<strong>굵은 줄무늬부터.</strong> 패턴 {1}개 중 {0}개만 더해도 흐릿하지만 모양이 보입니다.',
    '<strong>Fine stripes.</strong> They sharpen the edges.':
        '<strong>촘촘한 줄무늬.</strong> 윤곽을 선명하게 만듭니다.'
}, [
    '<span class="highlight">Gradient</span> Encoding',
    'Slice selection',
    'Frequency encoding',
    'Phase encoding',
    'Pulse sequence',
    'Slice profile',
    'Protons',
    'slice {0}',
    'Frequency − f₀ (kHz)',
    'Readout gradient Gx',
    'Receiver bandwidth',
    'Receiver noise',
    'Signal = {0}%',
    'Signal (%)',
    'Real part',
    'Imaginary part',
    'Samples',
    'Matrix',
    'x: frequency encoding →',
    'k-space'
]);
