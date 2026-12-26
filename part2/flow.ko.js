/**
 * Korean text of Part 2.5. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2.5: Flow | MR Physics Simulation':
        'Part 2.5: Flow | MR Physics 시뮬레이션',
    'Why vessels are bright, black, or measured in cm/s':
        '혈관이 밝게도 검게도 보이고, 속도까지 잴 수 있는 이유',

    // Step 1: inflow
    'Why is an artery bright without a contrast agent?':
        '조영제 없이도 동맥은 왜 밝게 보일까요?',
    'Rapid pulses leave tissue with little M along B₀ (Part 1, step 7). It is then called <b>saturated</b> and looks dark. Time-of-flight (TOF) MRA does this to a thick slice, the slab. Yet the arteries in the slab are bright.':
        'Pulse를 빠르게 반복하면 조직에 B₀ 방향의 M이 조금만 남아 어둡게 보입니다(Part 1, 7단계). 이것이 <b>saturation</b>입니다. Time-of-flight(TOF) MRA에서는 두꺼운 slice인 slab 전체가 이렇게 됩니다. 그런데 그 안의 동맥은 밝습니다.',
    'Blood and tissue are hit by the same pulses. Why does an artery stand out?':
        '혈액과 조직은 같은 pulse를 받습니다. 동맥은 왜 두드러져 보일까요?',
    'Moving protons give a stronger signal':
        '움직이는 proton의 signal이 더 강하다',
    'Fresh blood comes in that no pulse has hit yet':
        'Pulse를 받은 적 없는 혈액이 새로 들어온다',
    'Blood recovers faster, its T1 is short':
        '혈액은 T1이 짧아 더 빨리 회복한다',
    'Blood enters the slab with its full M. Its T1 is long (about 1.5 s), so blood that stays in the slab ends up even darker than white matter.':
        '혈액은 M이 온전한 채로 slab에 들어옵니다. 혈액의 T1은 약 1.5 s로 길기 때문에, slab 안에 머무는 혈액은 오히려 white matter보다 더 어두워집니다.',
    'Let the blood flow':
        '혈액 흘려보내기',
    'Blood velocity':
        '혈류 속도',
    'Slab thickness':
        'Slab 두께',
    'The slab from the front':
        '앞에서 본 slab',
    'brightness = M along B₀':
        '밝기 = B₀ 방향의 M',
    'The image':
        '영상',
    'TOF image (MIP)':
        'TOF 영상 (MIP)',
    'brightest points of the slab':
        'slab에서 가장 밝은 점만 표시',
    'Signal on the way to the yellow ring':
        '노란 원까지 가는 길의 signal',
    'at the last pulse':
        '마지막 pulse 기준',
    'Signal in the yellow ring':
        '노란 원의 signal',
    'yellow ring':
        '노란 원',
    'from the heart':
        '심장에서',
    'full':
        '최대',
    'none':
        '없음',
    'Way through the slab (mm)':
        'Slab 안을 지나온 거리 (mm)',
    'Blood velocity (cm/s)':
        '혈류 속도 (cm/s)',
    'Blood':
        '혈액',
    'now':
        '현재',
    'pulse {0}':
        'pulse {0}회',
    '<strong>Blood standing still.</strong> In the slab the pulses leave {0} of M in white matter and {1} in the blood. Outside the slab M is full.':
        '<strong>멈춰 있는 혈액.</strong> Slab 안에서는 pulse가 반복되어 M이 white matter에 {0}, 혈액에 {1}만 남습니다. Slab 밖에서는 M이 온전합니다.',
    '<strong>No flow, no fresh blood.</strong> The blood gets every pulse, like the tissue. No blood with full M comes in.':
        '<strong>흐름이 없으면 새 혈액도 없습니다.</strong> 혈액도 조직처럼 모든 pulse를 받습니다. M이 온전한 혈액은 들어오지 않습니다.',
    '<strong>Fresh blood comes in</strong> with its full M. The numbers count the pulses that each portion has met. Every pulse uses up part of its M.':
        '<strong>새 혈액</strong>이 온전한 M을 지닌 채 들어옵니다. 숫자는 각 부분이 지금까지 받은 pulse의 횟수입니다. Pulse를 받을 때마다 M이 일부씩 줄어듭니다.',
    '<strong>Fresh blood comes in</strong> with its full M. It moves {0} mm from pulse to pulse. Every pulse that it meets uses up part of its M.':
        '<strong>새 혈액</strong>이 온전한 M을 지닌 채 들어옵니다. Pulse와 pulse 사이에 {0} mm 움직이며, pulse를 받을 때마다 M이 일부씩 줄어듭니다.',
    '<strong>Less contrast.</strong> With this flip angle and TR the tissue keeps {0} of its M. Even fresh blood gives only {1} times its signal.':
        '<strong>Contrast가 낮습니다.</strong> 이 flip angle과 TR에서는 조직에 M이 {0}나 남아 있습니다. 새로 들어온 혈액의 signal도 조직의 {1}배에 그칩니다.',
    '<strong>The artery is bright.</strong> Pulses met on the way to the yellow ring: {0}. The blood there gives {1} times the signal of white matter.':
        '<strong>동맥이 밝습니다.</strong> 노란 원까지 오면서 받은 pulse는 {0}회입니다. 이곳 혈액의 signal은 white matter의 {1}배입니다.',
    '<strong>The artery fades.</strong> Pulses met on the way to the yellow ring: {0}. The blood there is only a little brighter than white matter.':
        '<strong>동맥이 어두워집니다.</strong> 노란 원까지 오면서 받은 pulse는 {0}회입니다. 이곳 혈액은 white matter보다 조금 밝을 뿐입니다.',
    '<strong>The artery disappears.</strong> After {0} pulses the blood in the yellow ring does not stand out from the tissue. An open vessel can look occluded.':
        '<strong>동맥이 사라집니다.</strong> Pulse를 {0}회 받은 노란 원의 혈액은 조직과 구별되지 않습니다. 열려 있는 혈관이 막힌 것처럼 보일 수 있습니다.',
    '<b>Time of flight.</b> A spoiled gradient echo with a short TR saturates everything that stays in the slab. The signal of blood depends on the number of pulses it has met: its way through the slab divided by (velocity × TR). An artery that winds has a long way: in the 50 mm slab shown at first, the blood travels about 120 mm to the yellow ring on the middle cerebral artery (MCA).':
        '<b>Time of flight.</b> TR이 짧은 spoiled gradient echo는 slab 안에 머무는 모든 것을 saturation시킵니다. 혈액의 signal은 그동안 받은 pulse의 횟수에 달려 있고, 이 횟수는 slab 안을 지나온 거리를 (속도 × TR)로 나눈 값입니다. 구불구불한 동맥에서는 이 거리가 길어집니다. 처음 화면의 slab은 두께가 50 mm이지만, 혈액이 middle cerebral artery(MCA)의 노란 원까지 가려면 약 120 mm를 움직여야 합니다.',
    '<b>What helps.</b> Fast flow, a thin slab, a longer TR, and vessels that cross the slab straight, at a right angle. A larger flip angle makes the tissue darker, but also uses up the blood sooner. TOF of the head therefore often uses several thin overlapping slabs, or a flip angle that rises along the slab.':
        '<b>유리한 조건.</b> 혈류가 빠를수록, slab이 얇을수록, TR이 길수록, 혈관이 slab을 곧게, 직각으로 지날수록 혈관이 잘 보입니다. Flip angle을 키우면 조직은 더 어두워지지만 혈액의 M도 더 빨리 줄어듭니다. 그래서 머리 TOF에서는 얇은 slab 여러 개를 조금씩 겹쳐 쓰거나, slab을 따라 flip angle을 점점 키우는 방법을 자주 씁니다.',
    '<b>What goes wrong.</b> Blood that meets many pulses fades: slow blood, as in an aneurysm sac or beyond a tight stenosis, but also fast blood in a vessel that runs within the slab for a long way. In and just behind a stenosis the flow is turbulent as well: the protons of a voxel lose step and the signal drops. TOF therefore makes a stenosis look tighter than it is. A vessel that is missing on TOF is not proof of an occlusion. The reverse also happens: fat and methaemoglobin in a subacute clot are bright because of their short T1, without any flow.':
        '<b>주의할 점.</b> Pulse를 여러 번 받은 혈액은 어두워집니다. Aneurysm 안쪽이나 심한 stenosis 너머의 느린 혈액이 그렇고, slab 안을 길게 달리는 혈관에서는 빠른 혈액도 그렇습니다. Stenosis 부위와 바로 뒤에서는 난류 때문에 한 voxel 안의 proton끼리 phase가 어긋나 signal이 더 줄어듭니다. 그래서 TOF에서는 stenosis가 실제보다 심해 보입니다. TOF에서 혈관이 보이지 않는다고 해서 반드시 막힌 것은 아닙니다. 반대의 경우도 있습니다. Fat이나 subacute clot의 methemoglobin은 T1이 짧아서 흐름이 없어도 밝습니다.',
    '<b>Arteries only.</b> Most veins of the head flow the other way and enter the slab from the top. A saturation band above the slab darkens this blood before it comes in.':
        '<b>동맥만 보려면.</b> 머리의 정맥은 대부분 반대 방향으로 흘러 slab의 위쪽에서 들어옵니다. Slab 위에 saturation band를 두면 이 혈액은 들어오기 전에 어두워집니다.',
    '<b>About the model.</b> All blood moves at one speed, without pulsation or a slow layer at the wall. Signal at the n-th pulse: sin α · [M<sub>ss</sub> + (1 − M<sub>ss</sub>)(E₁ cos α)<sup>n−1</sup>], with E₁ = e<sup>−TR/T1</sup> and M<sub>ss</sub> the steady state. Typical values for 1.5 T, blood T1 1480 ms. The brain and its arteries are those of a healthy volunteer (7 T MRI, OpenNeuro ds003563, CC0). The arteries are extended at the lower end; veins, communicating arteries and small branches are left out. Where an artery leaves the slab and comes back, the time outside is left out. The brain in the TOF image is a single slice, shown for orientation. All pictures of this lesson show the patient\'s right side on the left.':
        '<b>모델에 대하여.</b> 혈액은 모두 같은 속도로 움직이며, 박동이나 혈관벽 근처의 느린 층은 없습니다. n번째 pulse의 signal은 sin α · [M<sub>ss</sub> + (1 − M<sub>ss</sub>)(E₁ cos α)<sup>n−1</sup>]이고, E₁ = e<sup>−TR/T1</sup>, M<sub>ss</sub>는 steady state의 M입니다. 1.5 T의 대표적인 값을 썼고 혈액의 T1은 1480 ms입니다. 뇌와 동맥은 건강한 자원자의 실제 모습입니다(7 T MRI, OpenNeuro ds003563, CC0). 동맥은 아래쪽 끝을 연장해 그렸고, 정맥과 communicating artery, 작은 가지는 그리지 않았습니다. 동맥이 slab을 벗어났다가 다시 들어오는 곳에서는 slab 밖에 있던 시간을 계산에 넣지 않았습니다. TOF 영상의 뇌는 위치를 알아보기 쉽도록 slice 한 장만 보여 준 것입니다. 이 강의의 모든 그림에서 환자의 오른쪽은 화면의 왼쪽입니다.',

    // Step 2: flow void
    'Then why are arteries black on a T2 image?':
        '그런데 T2 영상에서는 동맥이 왜 검게 보일까요?',
    'On a T2-weighted spin echo arteries are black, here in the neck. A spin echo needs two pulses on the same slice: a 90° pulse and, half an echo time later, a 180° pulse.':
        'T2-weighted spin echo에서는 동맥이 검습니다. 여기서는 목의 동맥을 봅니다. Spin echo에서는 같은 slice가 pulse를 두 번 받아야 합니다. 먼저 90° pulse를, TE의 절반이 지난 뒤에 180° pulse를 받습니다.',
    'The slice is 5 mm thick, TE is 100 ms, blood flows at 30 cm/s. What happens to blood that got the 90° pulse?':
        'Slice 두께는 5 mm, TE는 100 ms, 혈류 속도는 30 cm/s입니다. 90° pulse를 받은 혈액은 어떻게 될까요?',
    'It also gets the 180° pulse and gives an echo':
        '180° pulse도 받아 echo를 만든다',
    'It leaves the slice before the 180° pulse: no echo':
        '180° pulse 전에 slice를 벗어나 echo가 없다',
    'It gives a stronger echo, because it is fresh':
        '새로 들어온 혈액이라 echo가 더 강하다',
    'In the 50 ms between the pulses the blood moves 15 mm, three times the thickness of the slice. Without the 180° pulse it gives no echo. The black vessel is called a flow void.':
        '두 pulse 사이의 50 ms 동안 혈액은 slice 두께의 세 배인 15 mm를 움직입니다. 180° pulse를 받지 못하므로 echo를 만들지 못합니다. 이렇게 혈관이 검게 보이는 것을 flow void라고 합니다.',
    'Make a spin echo':
        'Echo 만들기',
    'Slice thickness':
        'Slice 두께',
    'The neck from the front':
        '앞에서 본 목',
    'brightness = signal':
        '밝기 = signal',
    'every vessel at this velocity':
        '모든 혈관이 이 속도일 때',
    'Echo signal for each blood velocity':
        '혈류 속도에 따른 echo signal',
    'got the 90° pulse':
        '90° pulse를 받음',
    'got only the 90° pulse':
        '90° pulse만 받음',
    'got both pulses':
        '두 pulse를 모두 받음',
    '{0} got both pulses':
        '{0}가 두 pulse를 모두 받음',
    'read at TE':
        '영상은 TE에 얻음',
    'blood: read at TE':
        '혈액 signal은 TE에 측정',
    'large sinuses':
        '큰 sinus',
    'arteries':
        '동맥',
    '<strong>Before the 90° pulse.</strong> The slice holds tissue and a portion of blood (dashed outline).':
        '<strong>90° pulse 전.</strong> Slice 안에 조직과 일부 혈액(점선 테두리)이 있습니다.',
    '<strong>After the 90° pulse</strong> the tissue and the blood of this slice give signal. It fades while the protons dephase, and the blood moves on.':
        '<strong>90° pulse 후.</strong> 이 slice의 조직과 혈액이 signal을 냅니다. Proton의 phase가 어긋나면서 signal은 약해지고, 그동안 혈액은 계속 움직입니다.',
    '<strong>After the 90° pulse</strong> the tissue and the blood of this slice give signal. It fades while the protons dephase.':
        '<strong>90° pulse 후.</strong> 이 slice의 조직과 혈액이 signal을 냅니다. Proton의 phase가 어긋나면서 signal은 약해집니다.',
    '<strong>180° pulse.</strong> It hits the same slice, but the outlined blood is already outside. The blood now in the slice never got the 90° pulse.':
        '<strong>180° pulse.</strong> 같은 slice에 주지만, 테두리로 표시한 혈액은 이미 벗어났습니다. 지금 slice 안에 있는 혈액은 90° pulse를 받지 않은 혈액입니다.',
    '<strong>180° pulse.</strong> The blood has not moved. It gets both pulses, like the tissue.':
        '<strong>180° pulse.</strong> 혈액이 움직이지 않았으므로 조직처럼 두 pulse를 모두 받습니다.',
    '<strong>180° pulse.</strong> {0} of the outlined blood is still in the slice and gets both pulses. The rest is already outside.':
        '<strong>180° pulse.</strong> 테두리로 표시한 혈액의 {0}는 아직 slice 안에 있어 두 pulse를 모두 받습니다. 나머지는 이미 벗어났습니다.',
    '<strong>Coming back.</strong> Tissue and blood got both pulses. Their protons return in step.':
        '<strong>Rephasing.</strong> 조직도 혈액도 두 pulse를 모두 받았으므로 proton의 phase가 다시 맞아 갑니다.',
    '<strong>Coming back.</strong> Only protons that got both pulses return in step. All others stay dephased.':
        '<strong>Rephasing.</strong> 두 pulse를 모두 받은 proton만 phase가 다시 맞아 갑니다. 나머지는 어긋난 채로 남습니다.',
    '<strong>Echo and flow void.</strong> Between the pulses the blood moved {0} mm and left the {1} mm slice. It gives no echo, so the vessels are black.':
        '<strong>Echo와 flow void.</strong> 두 pulse 사이에 혈액은 {0} mm 움직여 두께 {1} mm인 slice를 벗어났습니다. Echo가 없으므로 혈관이 검게 보입니다.',
    '<strong>No flow void.</strong> Blood at rest gets both pulses and is bright here. When a flow void is missing, the flow may be slow or stopped.':
        '<strong>Flow void가 없습니다.</strong> 멈춰 있는 혈액은 두 pulse를 모두 받아 여기서는 밝습니다. Flow void가 보이지 않으면 혈류가 느리거나 멈췄을 수 있습니다.',
    '<strong>Partial signal.</strong> {0} of the blood gives an echo. The slower the flow and the shorter TE, the brighter the vessel.':
        '<strong>일부만 signal을 냅니다.</strong> 혈액의 {0}가 echo를 만듭니다. 혈류가 느릴수록, TE가 짧을수록 혈관이 밝아집니다.',
    '<b>How fast is fast enough?</b> The share of blood that gets both pulses is 1 − v·(TE/2)/d, with d the slice thickness. It is zero when the blood moves more than one slice thickness in half an echo time.':
        '<b>얼마나 빨라야 할까요?</b> 두 pulse를 모두 받는 혈액의 비율은 1 − v·(TE/2)/d이고, d는 slice 두께입니다. TE의 절반 동안 slice 두께보다 멀리 움직이면 이 비율은 0이 됩니다.',
    '<b>Bright in step 1, black here.</b> A gradient echo has no 180° pulse. Blood that was excited in the slice gives its echo even after it has moved out. A spin echo has to hit the same blood twice.':
        '<b>1단계에서는 밝고 여기서는 검은 이유.</b> Gradient echo에는 180° pulse가 없습니다. Slice 안에서 excitation된 혈액은 밖으로 나간 뒤에도 echo를 만듭니다. Spin echo에서는 같은 혈액이 pulse를 두 번 받아야 합니다.',
    '<b>In the clinic.</b> Black carotid and basilar arteries and black large sinuses on T2 images are normal: the blood is fast. When the flow void of an artery is missing, think of slow flow, dissection or occlusion, and check with MRA. In the transverse and sigmoid sinus slow normal flow can also remove the flow void. Compare with other sequences before you call it a thrombosis. A black vessel is not proof of flow either: a fresh clot with deoxyhaemoglobin can be dark too.':
        '<b>임상 영상.</b> T2 영상에서 carotid artery, basilar artery와 큰 sinus가 검게 보이는 것은 정상입니다. 혈류가 빠르기 때문입니다. 동맥의 flow void가 보이지 않으면 느린 혈류, dissection, occlusion을 생각하고 MRA로 확인합니다. Transverse sinus와 sigmoid sinus에서는 정상이지만 느린 혈류 때문에 flow void가 사라지기도 합니다. Thrombosis라고 판단하기 전에 다른 sequence와 비교해야 합니다. 혈관이 검다고 해서 반드시 혈류가 있는 것도 아닙니다. Deoxyhemoglobin이 든 급성기 clot도 어두울 수 있습니다.',
    '<b>Other images.</b> With a short TE (T1, proton density) less blood escapes and the void is weaker. Slow blood that enters the first slices of a stack can even be bright, for the reason shown in step 1. Fast spin echo needs many 180° pulses, so blood misses them even more easily.':
        '<b>다른 영상에서는.</b> TE가 짧은 T1, proton density 영상에서는 빠져나가는 혈액이 적어 flow void가 약합니다. 여러 slice 가운데 맨 처음 몇 장으로 들어오는 느린 혈액은 1단계에서 본 이유로 오히려 밝을 수도 있습니다. Fast spin echo는 180° pulse가 여러 번 필요하므로 혈액이 pulse를 놓치기가 더 쉽습니다.',
    '<b>About the model.</b> All blood moves at one speed at a right angle to the slice, and both pulses hit the same sharp slice. TR 4000 ms, typical values for 1.5 T, blood T2 240 ms. Blood that misses the 180° pulse stays dephased by the gradients of the sequence and counts as zero. In the front view the signal fades faster than in real tissue, so that the echo is easy to see. Two things are left out: turbulence, which makes the void stronger, and slow blood near the wall, which can leave a thin bright rim.':
        '<b>모델에 대하여.</b> 혈액은 모두 같은 속도로 slice를 직각으로 지나고, 두 pulse는 경계가 뚜렷한 같은 slice에 작용합니다. TR은 4000 ms이고 1.5 T의 대표적인 값을 썼으며 혈액의 T2는 240 ms입니다. 180° pulse를 받지 못한 혈액은 sequence의 gradient 때문에 phase가 어긋난 채로 남으므로 signal을 0으로 보았습니다. 앞에서 본 그림에서는 echo가 잘 보이도록 signal이 실제 조직보다 빨리 약해지게 그렸습니다. 난류는 넣지 않았으며, 난류가 있으면 flow void가 더 뚜렷해집니다. 혈관벽 근처의 느린 혈액도 넣지 않았는데, 이 혈액 때문에 가장자리가 얇게 밝아 보일 수 있습니다.',
    '<b>The pictures.</b> The front view is the neck of a healthy volunteer (3 T MRI, OpenNeuro ds005616, CC0). The image is a measured T2 image of the neck of another person, higher up, where each carotid artery has already divided into two (1.5 T, fast spin echo, TE 111 ms; VAREPOP-APOLLO, The Cancer Imaging Archive, CC BY 4.0). The signal in the arteries and veins is computed. The brightness of the rest at each TE is an estimate, with the spinal cord taken as grey matter.':
        '<b>그림에 대하여.</b> 앞에서 본 그림은 건강한 자원자의 목입니다(3 T MRI, OpenNeuro ds005616, CC0). 영상은 다른 사람의 목을 실제로 촬영한 T2 영상으로, 양쪽 carotid artery가 이미 둘로 갈라진 더 위쪽입니다(1.5 T, fast spin echo, TE 111 ms, VAREPOP-APOLLO, The Cancer Imaging Archive, CC BY 4.0). 동맥과 정맥의 signal은 계산한 값입니다. 나머지 조직의 각 TE에서의 밝기는 추정한 값이며, spinal cord는 gray matter로 보고 계산했습니다.',

    // Step 3: phase contrast
    'Can the image show how fast blood flows, and which way?':
        '혈액이 얼마나 빨리, 어느 쪽으로 흐르는지도 영상으로 알 수 있을까요?',
    'A gradient makes protons precess faster on one side than on the other. Reverse it, and protons that stay in place end up in step again (Part 1, step 6). Now the blood moves in between.':
        'Gradient를 켜면 한쪽 proton이 다른 쪽보다 빨리 precession합니다. Gradient를 뒤집으면 제자리에 있던 proton은 phase가 다시 맞습니다(Part 1, 6단계). 이번에는 그사이에 혈액이 움직입니다.',
    'After the gradient and its reversal, what is left in moving blood?':
        'Gradient를 켰다가 뒤집고 나면, 움직이는 혈액에는 무엇이 남을까요?',
    'Nothing, the reversal cancels it':
        '뒤집으면 상쇄되어 아무것도 남지 않는다',
    'A phase that grows with the velocity':
        '속도에 따라 커지는 phase가 남는다',
    'Random phases that cancel out':
        '제각각인 phase가 남아 서로 상쇄된다',
    'During the second half the blood is in another place, so the two halves do not cancel. The phase left over is proportional to the velocity. Its sign shows the direction.':
        'Gradient의 후반에는 혈액이 다른 위치에 있으므로 전반과 후반이 상쇄되지 않습니다. 남은 phase는 속도에 비례하고, 그 부호가 방향을 나타냅니다.',
    'Play the gradient':
        'Gradient 켜기',
    'Peak velocity in the artery':
        '동맥의 최고 속도',
    'VENC (velocity for 180°)':
        'VENC (180°가 되는 속도)',
    'Protons in the gradient':
        'Gradient 속의 proton',
    'Phase image':
        'Phase 영상',
    'colour = precession speed':
        '색 = precession 속도',
    'bright = to the head':
        '밝음 = 머리 쪽으로',
    'Phase of the six protons':
        'Proton 6개의 phase',
    'Velocity along the yellow line':
        '노란 선을 따라 본 속도',
    'Continue: Part 3, Encoding →':
        '이어서: Part 3, Encoding →',
    'Gradient: off':
        'Gradient: 꺼짐',
    'Gradient: on':
        'Gradient: 켜짐',
    'Gradient: reversed':
        'Gradient: 뒤집힘',
    'blood ↑':
        '혈액 ↑',
    'blood':
        '혈액',
    'artery':
        '동맥',
    'vein':
        '정맥',
    'read after both halves':
        '영상은 gradient가 끝난 뒤 얻음',
    'reversed':
        '뒤집힘',
    'Tissue':
        '조직',
    'tissue':
        '조직',
    'True velocity':
        '실제 속도',
    'Shown by the image':
        '영상의 속도',
    'Position (mm)':
        '위치 (mm)',
    'Velocity (cm/s)':
        '속도 (cm/s)',
    '<strong>All in step.</strong> Three protons in tissue and three in blood, at the same heights.':
        '<strong>모두 phase가 맞습니다.</strong> 조직과 혈액에서 proton이 3개씩, 같은 높이에서 출발합니다.',
    '<strong>Gradient on.</strong> The precession speed depends on the height, so the arrows of each column fan out, in the tissue and in the blood.':
        '<strong>Gradient 켜짐.</strong> 높이에 따라 precession 속도가 달라, 조직에서도 혈액에서도 세 화살표의 방향이 서로 벌어집니다.',
    '<strong>Gradient reversed.</strong> The tissue unwinds exactly. The blood has moved to another place in the meantime, so its two halves do not cancel.':
        '<strong>Gradient 뒤집힘.</strong> 조직에서는 어긋난 phase가 정확히 되돌아옵니다. 혈액은 그사이 다른 위치로 옮겨 갔으므로 전반과 후반이 상쇄되지 않습니다.',
    '<strong>Gradient reversed.</strong> All arrows unwind exactly, in the tissue and in the blood, because nothing has moved.':
        '<strong>Gradient 뒤집힘.</strong> 움직인 것이 없으므로 조직에서도 혈액에서도 어긋난 phase가 정확히 되돌아옵니다.',
    '<strong>Nothing is left in the artery.</strong> Without motion the two halves cancel, in the blood as in the tissue. Only the vein still flows.':
        '<strong>동맥에는 남은 phase가 없습니다.</strong> 움직임이 없으면 혈액에서도 조직처럼 전반과 후반이 상쇄됩니다. 정맥만 흐르고 있습니다.',
    '<strong>Lost in noise.</strong> The phase in the centre of the artery is {0}°, the noise {1}°. The artery hardly stands out. Slow flow needs a lower VENC.':
        '<strong>Noise에 묻힙니다.</strong> 동맥 중심의 phase는 {0}°, noise는 {1}°여서 동맥이 잘 보이지 않습니다. 느린 흐름을 보려면 VENC를 낮춰야 합니다.',
    '<strong>At the limit.</strong> The phase in the centre of the artery is close to 180°. Noise already gives single voxels the wrong sign.':
        '<strong>한계에 가깝습니다.</strong> 동맥 중심의 phase가 180°에 가깝습니다. Noise만으로도 일부 voxel의 부호가 뒤바뀝니다.',
    '<strong>At the limit.</strong> The phase in the centre of the vein is close to −180°. Noise already gives single voxels the wrong sign.':
        '<strong>한계에 가깝습니다.</strong> 정맥 중심의 phase가 −180°에 가깝습니다. Noise만으로도 일부 voxel의 부호가 뒤바뀝니다.',
    '<strong>Only the motion is left.</strong> The tissue is in step again. Faster blood has a larger phase, shown in the image as velocity.':
        '<strong>움직임만 남았습니다.</strong> 조직은 phase가 다시 맞습니다. 혈액은 빠를수록 phase가 크고, 영상은 이 phase를 속도로 보여 줍니다.',
    '<strong>Only the motion is left.</strong> The tissue is in step again. Faster blood has a larger phase, shown in the image as velocity. Now lower VENC below {0} cm/s.':
        '<strong>움직임만 남았습니다.</strong> 조직은 phase가 다시 맞고, 혈액에는 속도에 비례하는 phase가 남아 영상에 속도로 나타납니다. 이제 VENC를 {0} cm/s보다 낮춰 보세요.',
    '<strong>Aliasing.</strong> A phase of {0}° looks the same as {1}°. In the centre of the {2} the image shows {3} cm/s instead of {4}.':
        '<strong>Aliasing.</strong> {0}°의 phase는 {1}°와 똑같이 보입니다. {2} 중심의 속도가 {4} cm/s가 아니라 {3} cm/s로 나타납니다.',
    '<strong>Aliasing.</strong> A phase of {0}° looks the same as 180° or −180°. In the centre of the {1} the image shows {2} or −{3} cm/s instead of {4}.':
        '<strong>Aliasing.</strong> {0}°의 phase는 180°나 −180°와 똑같이 보입니다. {1} 중심의 속도가 {4} cm/s가 아니라 {2} 또는 −{3} cm/s로 나타납니다.',
    '<b>VENC</b> (velocity encoding) is the velocity that gives a phase of 180°. Phase = 180° × v / VENC. A stronger or longer gradient pair makes the scan more sensitive, so its VENC is lower.':
        '<b>VENC</b>(velocity encoding)는 phase가 180°가 되는 속도입니다. Phase = 180° × v / VENC입니다. Gradient 쌍이 강하거나 길수록 속도에 더 민감해지므로 VENC가 낮아집니다.',
    '<b>Choosing VENC.</b> Too low: the fastest blood, usually in the centre of the vessel, is aliased. Too high: slow flow is lost in noise. A common rule is 20 to 25% above the highest velocity expected. Typical choices are about 80 to 100 cm/s for arteries inside the skull, 100 to 150 cm/s for the carotid artery in the neck, 150 to 200 cm/s for the aorta, 20 to 40 cm/s for veins, and 10 to 20 cm/s for CSF in the aqueduct, more in normal pressure hydrocephalus.':
        '<b>VENC 정하기.</b> 너무 낮으면 가장 빠른 혈액, 보통 혈관 중심에서 aliasing이 생깁니다. 너무 높으면 느린 흐름이 noise에 묻힙니다. 흔히 예상되는 최고 속도보다 20~25% 높게 잡습니다. 대표적인 값은 머리 안의 동맥에서 약 80~100 cm/s, 목의 carotid artery에서 100~150 cm/s, aorta에서 150~200 cm/s, 정맥에서 20~40 cm/s, aqueduct의 CSF에서 10~20 cm/s이고, normal pressure hydrocephalus에서는 더 높게 잡습니다.',
    '<b>Other phases.</b> Field inhomogeneity also changes the phase. The scanner repeats the measurement without the gradient pair and subtracts the two. Only the phase of motion is left. (Many scanners use two opposite pairs of half the strength, with the same result.)':
        '<b>다른 원인의 phase.</b> 자기장 불균일도 phase를 바꿉니다. 그래서 스캐너는 gradient 쌍 없이 한 번 더 측정한 뒤 두 결과를 뺍니다. 그러면 움직임이 만든 phase만 남습니다. (세기가 절반이고 방향이 반대인 두 gradient 쌍을 쓰는 스캐너도 많으며, 결과는 같습니다.)',
    '<b>Compare with diffusion (2.4).</b> There a much stronger gradient pair meets random motion: the phases differ from proton to proton and the signal drops. Here all protons of a voxel move together: the signal stays, and only its phase changes. Velocity × area of the vessel gives the flow in ml/s, if the slice crosses the vessel at a right angle.':
        '<b>Diffusion(2.4)과 비교.</b> Diffusion에서는 훨씬 강한 gradient 쌍을 쓰고 움직임이 무작위입니다. Proton마다 phase가 달라져 signal이 줄어듭니다. 여기서는 한 voxel의 proton이 모두 함께 움직이므로 signal은 그대로이고 phase만 바뀝니다. Slice가 혈관을 직각으로 자르면 속도 × 혈관 단면적으로 혈류량(ml/s)을 구할 수 있습니다.',
    '<b>About the model.</b> Two gradient halves of 3 ms each, 1.3 mT/m at a VENC of 100 cm/s. The velocity falls from the centre of a vessel to its wall. The jugular veins flow the other way at up to 30 cm/s, the vertebral arteries at 60% of the velocity in the carotid arteries. The velocities are typical values, not measured; voxels of 0.7 mm, phase noise of 8°. The anatomy is real: the neck of the front view in step 2, higher up.':
        '<b>모델에 대하여.</b> Gradient는 전반과 후반이 각각 3 ms이고, VENC 100 cm/s에서 세기는 1.3 mT/m입니다. 혈관의 중심에서 벽으로 갈수록 속도가 줄어듭니다. Jugular vein은 최고 30 cm/s로 반대쪽으로 흐르고, vertebral artery의 속도는 carotid artery의 60%입니다. 속도는 측정한 값이 아니라 대표적인 값이고, voxel은 0.7 mm, phase noise는 8°입니다. 해부 구조는 실제 영상이며, 2단계와 같은 목을 더 위쪽에서 자른 slice입니다.'
}, [
    'Flow',
    'Inflow',
    'Flow void',
    'Phase contrast',
    'Flip angle',
    'TR',
    'Echo time TE',
    'White matter',
    'CSF',
    'MCA',
    'carotid',
    'vertebral',
    'jugular',
    'Spinal cord',
    'slab',
    'slice',
    'echo',
    '90° pulse',
    '180° pulse',
    'gradient',
    'Phase (°)',
    'cm/s',
    'phase {0}°',
    '+VENC',
    '−VENC',
    '±VENC'
]);
