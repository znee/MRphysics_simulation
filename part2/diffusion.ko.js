/**
 * Korean text of Part 2.4. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2.4: Diffusion | MR Physics Simulation':
        'Part 2.4: Diffusion | MR Physics 시뮬레이션',
    'How moving water becomes contrast':
        '물의 움직임이 contrast가 되는 과정',

    // Step 1: random walk
    'How far does a water molecule get in 40 ms?':
        '물 분자는 40 ms 동안 얼마나 멀리 갈까요?',
    'Every collision sends a water molecule another way. This random walk is called <b>diffusion</b>.':
        '물 분자는 부딪칠 때마다 방향이 바뀝니다. 이 무작위 움직임이 <b>diffusion</b>입니다.',
    'In an acute infarct the cells swell. How far does the water get now?':
        'Acute infarct에서는 세포가 붓습니다. 이제 물은 얼마나 멀리 갈까요?',
    'Farther: the cells hold more water':
        '더 멀리 간다. 세포 안에 물이 더 많다',
    'Less far: the gaps close':
        '덜 간다. 세포 사이의 틈이 좁아진다',
    'Just as far: the speed is the same':
        '똑같이 간다. 분자의 속도가 같다',
    'The molecules are as fast as before, but they meet a membrane sooner. This is called restricted diffusion.':
        '분자의 속도는 그대로지만 더 빨리 세포막에 부딪칩니다. 이것을 restricted diffusion이라고 합니다.',
    'Let them walk':
        '움직이기',
    'Changed tissue':
        '달라진 조직',
    'Swollen cells (acute infarct)':
        '부은 세포 (acute infarct)',
    'Fluid between the cells (vasogenic oedema)':
        '세포 사이에 고인 물 (vasogenic edema)',
    'Space between the cells':
        '세포 사이의 공간',
    'Paths drawn':
        '경로를 그릴 분자 수',
    '<b>Typical distance</b> is the root mean square distance from the start. In free water its square grows evenly with time: distance² = 4·D·t in the plane of the picture. With D = 3.0 × 10⁻³ mm²/s, the diffusion coefficient of water at 37 °C, this gives 22 µm after 40 ms.':
        '<b>이동 거리의 대푯값</b>은 출발점에서 잰 거리의 root mean square입니다. 자유로운 물에서는 거리의 제곱이 시간에 비례합니다. 그림의 평면에서는 거리² = 4·D·t입니다. 37 °C 물의 diffusion coefficient인 D = 3.0 × 10⁻³ mm²/s를 넣으면 40 ms 뒤에 22 µm가 됩니다.',
    '<b>Why 40 ms?</b> This is about the time a diffusion sequence gives the water to move (step 2). So structures of a few micrometres change the signal, although a pixel is 1 to 2 mm wide.':
        '<b>왜 40 ms일까요?</b> Diffusion sequence에서 물이 움직이는 시간이 이 정도이기 때문입니다(2단계). 그래서 pixel은 1~2 mm이지만 몇 µm 크기의 구조가 signal을 바꿉니다.',
    '<b>Swelling and oedema.</b> In severe ischaemia the cells take up water (cytotoxic oedema), and the space between them falls from about 20% to less than half of that. In vasogenic oedema fluid leaks out of the vessels into the space between the cells, and water moves more freely there.':
        '<b>세포가 붓는 경우와 vasogenic edema.</b> 심한 ischemia에서는 세포가 물을 빨아들여 붓고(cytotoxic edema), 세포 사이의 공간이 약 20%에서 그 절반 아래로 줄어듭니다. Vasogenic edema에서는 혈관에서 새어 나온 액체가 세포 사이에 고여 물이 더 자유롭게 움직입니다.',
    '<b>About the model.</b> A real random walk: every molecule makes 800 steps, and a membrane lets 3 of 100 attempts through. Only the space between the cells differs between the pictures. The circle and the curves use 1000 molecules, 400 of them are drawn. Why water moves less in ischaemia is still debated. Cell swelling is one important cause.':
        '<b>모델에 대하여.</b> 실제로 계산한 random walk입니다. 분자마다 800번씩 무작위로 움직이고, 세포막은 100번 중 3번만 통과시킵니다. 두 조직 그림의 차이는 세포 사이의 공간뿐입니다. 원과 곡선은 분자 1000개로 계산했고, 그림에는 그중 400개만 그렸습니다. Ischemia에서 물이 덜 움직이는 이유는 아직 논란이 있지만, 세포가 붓는 것이 중요한 원인 가운데 하나입니다.',
    'Free water':
        '자유로운 물',
    'Normal tissue':
        '정상 조직',
    'you set the space':
        '공간을 직접 조절',
    'no obstacles':
        '장애물 없음',
    'normal cells':
        '정상 세포',
    'swollen cells':
        '부은 세포',
    'cells pushed apart':
        '세포 간격이 넓음',
    'pushed apart':
        '간격 넓음',
    'free water':
        '자유로운 물',
    'Typical distance from the start':
        '출발점에서 이동한 거리 (대푯값)',
    'Distance after 40 ms and the space between the cells':
        '40 ms 뒤의 거리와 세포 사이의 공간',
    'Distance (µm)':
        '거리 (µm)',
    'Space between the cells (%)':
        '세포 사이의 공간 (%)',
    'shown when the walk is over':
        '움직임이 끝나면 표시됩니다',
    '<strong>Start.</strong> 400 molecules sit within 5 µm of the centre. The cells are about 10 µm wide. Blue: the space between them.':
        '<strong>출발.</strong> 분자 400개가 중심에서 5 µm 안에 모여 있습니다. 세포의 폭은 약 10 µm이고, 파란색이 세포 사이의 공간입니다.',
    '<strong>The first steps.</strong> The molecules set off in all directions. Among cells they soon meet a membrane, and only few get through.':
        '<strong>첫걸음.</strong> 분자가 사방으로 흩어집니다. 조직에서는 곧 세포막에 부딪치고, 일부만 통과합니다.',
    '<strong>The clouds grow at different rates.</strong> The dashed circle is the typical distance from the start.':
        '<strong>퍼지는 속도가 서로 다릅니다.</strong> 점선 원의 반지름은 이동 거리의 대푯값입니다.',
    '<strong>The clouds grow at different rates.</strong> The dashed circle is the typical distance from the start. Yellow: the path of one molecule.':
        '<strong>퍼지는 속도가 서로 다릅니다.</strong> 점선 원의 반지름은 이동 거리의 대푯값입니다. 노란 선은 분자 하나의 경로입니다.',
    '<strong>The clouds grow at different rates.</strong> The dashed circle is the typical distance from the start. Yellow: the paths of some molecules.':
        '<strong>퍼지는 속도가 서로 다릅니다.</strong> 점선 원의 반지름은 이동 거리의 대푯값입니다. 노란 선은 몇몇 분자의 경로입니다.',
    '<strong>After 40 ms:</strong> {0} µm in free water, {1} µm in both tissues, because their cells now have the same space.':
        '<strong>40 ms 동안 이동한 거리:</strong> 자유로운 물 {0} µm, 두 조직 모두 {1} µm입니다. 세포 사이의 공간이 서로 같기 때문입니다.',
    '<strong>After 40 ms:</strong> {0} µm in free water, {1} µm in normal tissue, {2} µm among swollen cells. The water is the same, only the obstacles differ.':
        '<strong>40 ms 동안 이동한 거리:</strong> 자유로운 물 {0} µm, 정상 조직 {1} µm, 세포가 부은 조직 {2} µm입니다. 물은 똑같고 장애물만 다릅니다.',
    '<strong>After 40 ms:</strong> {0} µm in free water, {1} µm in normal tissue, {2} µm where the cells are pushed apart. The water is the same, only the obstacles differ.':
        '<strong>40 ms 동안 이동한 거리:</strong> 자유로운 물 {0} µm, 정상 조직 {1} µm, 세포 간격이 넓은 조직 {2} µm입니다. 물은 똑같고 장애물만 다릅니다.',

    // Step 2: two gradients
    'Two gradients':
        'Gradient 두 번',
    'How can a scanner see a movement of 10 µm?':
        '스캐너는 10 µm의 움직임을 어떻게 알아챌까요?',
    'Two equal gradient pulses surround the 180° pulse of a spin echo. The first turns each arrow by an angle that depends on its place. The second should undo it.':
        'Spin echo의 180° pulse 앞뒤에 똑같은 gradient pulse를 넣습니다. 첫 번째는 화살표를 위치에 따라 다른 각도로 돌리고, 두 번째는 이 회전을 되돌리려는 것입니다.',
    'A proton moves 10 µm between the two pulses. What happens to its arrow?':
        '두 pulse 사이에 proton이 10 µm 움직였습니다. 화살표는 어떻게 될까요?',
    'It is back in step with the others':
        '다른 화살표와 다시 나란해진다',
    'It ends up pointing in another direction':
        '다른 방향을 가리키게 된다',
    'It gets shorter':
        '짧아진다',
    'The second pulse turns it back by the amount of the new place, not of the old one. Here 10 µm leave an error of about 90°.':
        '두 번째 pulse는 처음 위치가 아니라 새 위치에 맞는 만큼 화살표를 되돌립니다. 여기서는 10 µm를 움직이면 약 90°의 오차가 남습니다.',
    'Play the pulses':
        'Pulse 재생',
    'Movement along the gradient':
        'Gradient 방향의 움직임',
    'Normal':
        '정상',
    'Typical distance along the gradient':
        'Gradient 방향 이동 거리 (대푯값)',
    '<b>Compare with the gradient echo</b> (Part 1, step 6). There the gradient is reversed. Here the 180° pulse mirrors the arrows, so two pulses of the same direction undo each other.':
        '<b>Gradient echo와 비교</b>(Part 1, 6단계). Gradient echo에서는 gradient의 방향을 뒤집습니다. 여기서는 180° pulse가 화살표를 거울처럼 뒤집으므로, 방향이 같은 두 pulse가 서로를 상쇄합니다.',
    '<b>The numbers.</b> Two pulses of 29 mT/m, 20 ms long, 47 ms from start to start. Each pulse turns an arrow by 9° per µm, one full turn over 40 µm. Only movement along the gradient counts. In this one direction the typical distance is √(2·D·t): 8 µm in normal tissue, against 11 µm in the plane of step 1.':
        '<b>사용한 값.</b> 29 mT/m, 20 ms짜리 pulse 두 개이고, 시작 시각의 간격은 47 ms입니다. Pulse 하나가 화살표를 1 µm마다 9°씩 돌리므로 40 µm마다 한 바퀴입니다. Gradient 방향의 움직임만 영향을 줍니다. 이 한 방향의 이동 거리(대푯값)는 √(2·D·t)이고 정상 조직에서 8 µm입니다. 1단계의 평면에서는 11 µm였습니다.',
    '<b>Why the sum gets shorter but does not turn.</b> As many protons move to the right as to the left, so their errors cancel sideways.':
        '<b>합이 짧아지기만 하고 돌아가지 않는 이유.</b> 오른쪽으로 가는 proton과 왼쪽으로 가는 proton의 수가 같아서 옆으로 벗어난 성분은 서로 상쇄됩니다.',
    '<b>When the whole head moves</b> by a few µm, all arrows turn by the same angle, and this angle differs from one excitation to the next. DWI therefore usually collects the whole image after one excitation (single-shot EPI, Part 4).':
        '<b>머리 전체가 움직이면</b> 단 몇 µm라도 모든 화살표가 같은 각도로 돌아가고, 이 각도는 excitation마다 달라집니다. 그래서 DWI에서는 보통 excitation 한 번으로 영상 전체를 얻습니다(single-shot EPI, Part 4).',
    '<b>About the model.</b> The picture shows one full turn. A real pixel holds dozens of them. The protons are drawn moving only between the pulses. The calculation uses 40 ms, which includes the movement during the pulses. T2 decay is left out.':
        '<b>모델에 대하여.</b> 그림은 한 바퀴에 해당하는 폭만 보여 줍니다. 실제 pixel에는 수십 바퀴가 들어 있습니다. Proton은 두 pulse 사이에서만 움직이게 그렸지만, 계산에는 pulse 도중의 움직임까지 포함한 40 ms를 썼습니다. T2 decay는 뺐습니다.',
    'Protons that stay':
        '제자리에 있는 proton',
    'Protons that move':
        '움직이는 proton',
    'All arrows added up':
        '모든 화살표의 합',
    'The sequence and its signal':
        'Sequence와 signal',
    'T2 decay left out':
        'T2 decay 제외',
    'gradient on':
        'gradient 켜짐',
    'gradient off':
        'gradient 꺼짐',
    'slower':
        '느림',
    'faster':
        '빠름',
    'Nobody moves':
        '움직임 없음',
    'Everybody moves':
        '움직임 있음',
    'Sum = {0}':
        '합 = {0}',
    'Time after the 90° pulse (ms)':
        '90° pulse 이후 시간 (ms)',
    '<strong>Right after the 90° pulse</strong> all arrows point the same way. Every row holds one proton. Its colour shows its place at the first pulse.':
        '<strong>90° pulse 직후</strong>에는 모든 화살표가 같은 방향을 가리킵니다. 한 줄에 proton이 하나씩 있고, 색은 첫 번째 pulse 때의 위치를 나타냅니다.',
    '<strong>First gradient pulse.</strong> Protons on the right precess faster, on the left slower. In the end every arrow tells the place of its proton: 9° per µm.':
        '<strong>첫 번째 gradient pulse.</strong> 오른쪽 proton은 빠르게, 왼쪽은 느리게 precession합니다. 끝나면 화살표의 각도가 위치를 나타냅니다(1 µm마다 9°).',
    '<strong>Waiting.</strong> The gradient is off. The moving protons wander and take their arrows along. Dashed circles: the old places.':
        '<strong>기다리는 시간.</strong> Gradient가 꺼져 있습니다. Proton이 화살표를 지닌 채 이리저리 움직입니다. 점선 원은 원래 위치입니다.',
    '<strong>Waiting.</strong> The gradient is off. The distance is set to 0 µm, so nobody moves in the second picture either.':
        '<strong>기다리는 시간.</strong> Gradient가 꺼져 있습니다. 거리를 0 µm로 두었으므로 가운데 그림의 proton도 움직이지 않습니다.',
    '<strong>180° pulse.</strong> It mirrors every arrow (Part 1, step 5). An equal gradient pulse will now turn the arrows back instead of further away.':
        '<strong>180° pulse.</strong> 모든 화살표를 거울처럼 뒤집습니다(Part 1, 5단계). 이제 똑같은 gradient pulse를 주면 화살표가 더 벌어지지 않고 되돌아옵니다.',
    '<strong>Still waiting.</strong> Together with the time during the pulses, the water has about 40 ms to move.':
        '<strong>계속 기다립니다.</strong> Pulse가 켜져 있는 시간까지 합하면 물이 움직일 시간은 약 40 ms입니다.',
    '<strong>Second gradient pulse.</strong> Every arrow is turned back, by the amount that fits the place where its proton is now.':
        '<strong>두 번째 gradient pulse.</strong> 모든 화살표를 되돌립니다. 되돌리는 각도는 proton이 지금 있는 위치로 정해집니다.',
    '<strong>Echo.</strong> Nobody has moved, so every arrow is back in step: full signal.':
        '<strong>Echo.</strong> 움직인 proton이 없어 모든 화살표가 다시 나란합니다. Signal이 온전히 돌아옵니다.',
    '<strong>Echo.</strong> Whoever moved keeps an error of 9° per µm. The numbers give distance and error. The arrows point different ways, so the sum is shorter.':
        '<strong>Echo.</strong> 움직인 proton에는 1 µm마다 9°의 오차가 남습니다. 숫자는 움직인 거리와 오차입니다. 화살표의 방향이 서로 달라 합이 짧아집니다.',
    '<strong>Echo.</strong> Whoever moved keeps an error of 9° per µm. The arrows point different ways, so the sum is shorter.':
        '<strong>Echo.</strong> 움직인 proton에는 1 µm마다 9°의 오차가 남습니다. 화살표의 방향이 서로 달라 합이 짧아집니다.',
    '<strong>Echo.</strong> Whoever moved keeps an error of 9° per µm. At this short distance the errors are too small to cost signal.':
        '<strong>Echo.</strong> 움직인 proton에는 1 µm마다 9°의 오차가 남습니다. 이렇게 짧은 거리에서는 오차가 작아 signal이 줄지 않습니다.',

    // Step 3: b-value and ADC
    'b-value & ADC':
        'b-value와 ADC',
    'How do we turn the lost signal into a number?':
        '줄어든 signal을 어떻게 숫자로 나타낼까요?',
    'The <b>b-value</b> says how sensitive the two pulses are to movement: stronger pulses or a longer wait give a larger b. The farther water moves, the faster the signal falls with b. This rate is the <b>apparent diffusion coefficient (ADC)</b>.':
        '<b>b-value</b>는 두 pulse가 움직임에 얼마나 민감한지를 나타냅니다. Pulse가 강하거나 기다리는 시간이 길수록 커집니다. 물이 멀리 움직이는 곳일수록 b에 따라 signal이 빨리 줄어듭니다. 이 줄어드는 정도가 <b>apparent diffusion coefficient(ADC)</b>입니다.',
    'You raise b from 0 to 1000 s/mm². Which part of a normal brain loses the most signal?':
        'b를 0에서 1000 s/mm²로 올립니다. 정상 뇌에서 signal을 가장 많이 잃는 곳은 어디일까요?',
    'Water in CSF moves freely, and only 5% of its signal is left. Brain tissue keeps 40 to 50%.':
        'CSF의 물은 막힘없이 움직여 signal이 5%만 남습니다. 뇌 조직에는 40~50%가 남습니다.',
    'White matter keeps <strong>{0}</strong> of its signal: ADC <strong>{1} × 10⁻³ mm²/s</strong>':
        'White matter에 남은 signal은 <strong>{0}</strong>입니다. ADC는 <strong>{1} × 10⁻³ mm²/s</strong>입니다.',
    'White matter has its full signal. Its ADC is still unknown.':
        'White matter의 signal은 아직 그대로입니다. ADC는 아직 알 수 없습니다.',
    'Same brightness scale at every b':
        '모든 b에서 같은 밝기 기준',
    'same brightness scale at every b':
        '모든 b에서 같은 밝기 기준',
    'Noise (% of white matter at b = 0)':
        'Noise (b = 0에서 white matter의 %)',
    '<b>The b-value</b> is b = γ² G² δ² (Δ − δ/3), with the gradient strength G, the duration δ of a pulse and the time Δ from one start to the other. With δ = 20 ms and Δ = 47 ms, 29 mT/m give b = 1000 s/mm². The slider changes G.':
        '<b>b-value</b>는 b = γ² G² δ² (Δ − δ/3)입니다. G는 gradient 세기, δ는 pulse의 길이, Δ는 두 pulse의 시작 시각 사이의 간격입니다. δ = 20 ms, Δ = 47 ms일 때 29 mT/m이면 b = 1000 s/mm²가 됩니다. 슬라이더는 G를 바꿉니다.',
    '<b>The ADC.</b> From S = S₀ · e<sup>−b·ADC</sup> follows ADC = ln(S₀ / S<sub>b</sub>) / b, for every pixel. Some scanners use the unit 10⁻⁶ mm²/s: 0.70 is then 700. It is called apparent because membranes hold the water back: it describes the obstacles as much as the water.':
        '<b>ADC.</b> S = S₀ · e<sup>−b·ADC</sup>이므로 pixel마다 ADC = ln(S₀ / S<sub>b</sub>) / b로 계산합니다. 10⁻⁶ mm²/s 단위를 쓰는 스캐너에서는 0.70이 700으로 표시됩니다. Apparent라는 말이 붙은 것은 세포막이 물을 막기 때문입니다. ADC는 물뿐 아니라 장애물의 영향까지 담은 값입니다.',
    '<b>Why b = 1000?</b> With a small b the loss is hardly larger than the noise. With a large b little signal is left. For the brain 1000 s/mm² is the usual compromise. Change the noise under “More controls” to see both.':
        '<b>왜 b = 1000일까요?</b> b가 작으면 줄어든 signal이 noise와 비슷하고, b가 크면 남는 signal이 적습니다. 뇌에서는 보통 그 중간인 1000 s/mm²를 씁니다. “추가 설정”에서 noise를 바꾸면 두 경우를 모두 볼 수 있습니다.',
    '<b>Limits.</b> Below b of about 200, blood flow in the capillaries adds to the loss. Far above 1000 the lines of real tissue are no longer straight.':
        '<b>한계.</b> b가 약 200보다 작으면 모세혈관의 혈류도 signal을 줄입니다. b가 1000보다 훨씬 크면 실제 조직의 선은 더 이상 직선이 아닙니다.',
    '<b>About the model.</b> One ADC per tissue, typical values of adults: CSF 3.0, grey matter 0.85, white matter 0.70. TR 5000 ms, TE 80 ms. The slice is that of a real head: a 7 T MRI, split into tissues. The scalp is missing because its fat is suppressed, as in almost every DWI. The brightness of the image is scaled to white matter, as at the workstation. So white matter looks the same at every b, and its loss shows in the curves and in the growing noise. Tick “Same brightness scale at every b” under “More controls” to see the image get darker.':
        '<b>모델에 대하여.</b> 조직마다 성인의 대표적인 ADC 값을 하나씩 썼습니다. CSF 3.0, gray matter 0.85, white matter 0.70입니다. TR은 5000 ms, TE는 80 ms입니다. Slice는 실제 머리의 7 T MRI를 조직별로 나눈 것입니다. 거의 모든 DWI처럼 fat suppression을 적용했으므로 scalp이 보이지 않습니다. 영상의 밝기는 판독 화면에서처럼 white matter에 맞추었습니다. 그래서 white matter는 어느 b에서나 똑같아 보이고, 줄어든 signal은 곡선과 점점 커지는 noise에서 드러납니다. “추가 설정”에서 “모든 b에서 같은 밝기 기준”을 켜면 영상이 어두워지는 것을 볼 수 있습니다.',
    'Grey matter':
        'Gray matter',
    'Image at this b-value':
        '이 b-value의 영상',
    'from two images':
        '두 영상으로 계산',
    'brightness scaled to white matter':
        '밝기는 white matter 기준',
    'Raise b':
        'b를 올려 보세요',
    'two images are needed':
        '영상 두 장이 필요합니다',
    'Signal left':
        '남은 signal',
    'The same, logarithmic scale':
        '같은 값, log scale',
    'slope = ADC':
        '기울기 = ADC',
    'of S at b = 0':
        'b = 0 대비',
    'all start here':
        '모두 여기서 출발',
    '<strong>b = 0.</strong> The gradient pulses are off. This is a T2-weighted image, and CSF is bright. Now raise b.':
        '<strong>b = 0.</strong> Gradient pulse가 꺼져 있습니다. T2-weighted 영상이므로 CSF가 밝습니다. 이제 b를 올려 보세요.',
    '<strong>b = {0}.</strong> Brain tissue has lost so little signal that the noise makes the ADC map grainy. CSF has lost the most.':
        '<strong>b = {0}.</strong> 뇌 조직의 signal이 아주 조금만 줄어서 noise 때문에 ADC map이 거칩니다. 가장 많이 줄어든 곳은 CSF입니다.',
    '<strong>b = {0}.</strong> The noise of the two images makes the ADC map grainy. CSF has lost the most: {1} of its signal is left.':
        '<strong>b = {0}.</strong> 두 영상의 noise 때문에 ADC map이 거칩니다. Signal이 가장 많이 줄어든 곳은 CSF이고 {1}만 남았습니다.',
    '<strong>b = {0}.</strong> CSF loses signal fastest: {1} is left. It started so bright that it is still the brightest.':
        '<strong>b = {0}.</strong> CSF의 signal이 가장 빨리 줄어 {1}만 남았습니다. 처음에 워낙 밝아서 아직도 가장 밝습니다.',
    '<strong>b = {0}.</strong> CSF loses signal fastest: {1} is left. It is now about as bright as the brain.':
        '<strong>b = {0}.</strong> CSF의 signal이 가장 빨리 줄어 {1}만 남았습니다. 이제 뇌 조직과 밝기가 비슷합니다.',
    '<strong>b = {0}.</strong> CSF keeps only {1} of its signal. It is dark on this image and bright on the ADC map, because its water moves far.':
        '<strong>b = {0}.</strong> CSF의 signal은 {1}만 남았습니다. 물이 멀리 움직이므로 이 영상에서는 어둡고 ADC map에서는 밝습니다.',

    // Step 4: reading DWI
    'Reading DWI':
        'DWI 판독',
    'Bright on DWI: is diffusion really restricted?':
        'DWI에서 밝으면 정말 restricted diffusion일까요?',
    'A <b>diffusion-weighted image (DWI)</b> starts as the T2-weighted image at b = 0 and loses signal where water moves. The ADC map shows the movement alone.':
        '<b>Diffusion-weighted image(DWI)</b>는 b = 0의 T2-weighted 영상에서 출발해, 물이 움직이는 곳의 signal이 줄어든 영상입니다. ADC map은 움직임만 보여 줍니다.',
    'A ten-day-old infarct is still bright on DWI, but its ADC is normal. Why is it bright?':
        '열흘 된 infarct가 DWI에서 아직 밝은데 ADC는 정상입니다. 왜 밝을까요?',
    'Its cells are still swollen':
        '세포가 아직 부어 있다',
    'Its long T2 shines through':
        '긴 T2가 비쳐 보인다',
    'Water moves faster in it':
        '물이 더 빨리 움직인다',
    'The b = 0 image is already bright there, and the DWI inherits this. It is called T2 shine-through.':
        'b = 0 영상에서 이미 밝고, 이 밝기가 DWI에도 그대로 남습니다. 이것을 T2 shine-through라고 합니다.',
    '<b>Infarct and time.</b> In the first hours the ADC is already dark while b = 0 and FLAIR can still be normal. The example is about two days old. In the second week the ADC passes through normal values (pseudonormalisation), and the DWI is still bright. The DWI fades over weeks. It is dark once the dead tissue has become a cavity filled with fluid (encephalomalacia).':
        '<b>Infarct의 시기.</b> 처음 몇 시간 동안은 ADC가 이미 어두워도 b = 0 영상과 FLAIR는 정상일 수 있습니다. 여기의 acute infarct는 약 이틀 된 경우입니다. 둘째 주에는 ADC가 정상 값을 지나가지만(pseudonormalization) DWI는 아직 밝습니다. DWI의 밝기는 몇 주에 걸쳐 줄고, 죽은 조직이 액체로 찬 공간(encephalomalacia)으로 바뀌면 어두워집니다.',
    '<b>Vasogenic oedema:</b> ADC bright. The DWI is dark, normal or slightly bright, depending on T2, TE and b. The picture shows it in both occipital lobes, as in posterior reversible encephalopathy syndrome (PRES).':
        '<b>Vasogenic edema:</b> ADC map에서 밝습니다. DWI에서는 T2, TE, b에 따라 어둡거나, 정상과 비슷하거나, 조금 밝습니다. 그림에서는 posterior reversible encephalopathy syndrome(PRES)처럼 양쪽 occipital lobe에 두었습니다.',
    '<b>A dark ADC is not always an infarct.</b> Pus and cell-rich tumours such as lymphoma can also have a low ADC. The necrotic centre of a tumour usually has a high one. Blood products disturb both images.':
        '<b>ADC가 어둡다고 모두 infarct는 아닙니다.</b> Pus나 lymphoma처럼 세포가 빽빽한 tumor도 ADC가 낮을 수 있습니다. Tumor의 necrotic center는 대개 ADC가 높습니다. 혈액 산물은 DWI와 ADC map에 모두 영향을 줍니다.',
    '<b>The two factors.</b> The DWI signal is S₀ · e<sup>−b·ADC</sup>. S₀ is the b = 0 signal with its T2 decay. A shorter TE weakens the T2 part, a larger b strengthens the diffusion part.':
        '<b>두 가지 요인.</b> DWI의 signal은 S₀ · e<sup>−b·ADC</sup>입니다. S₀는 T2 decay를 거친 b = 0의 signal입니다. TE를 줄이면 T2의 영향이 약해지고, b를 올리면 diffusion의 영향이 강해집니다.',
    '<b>About the model.</b> One set of typical values per lesion, not measurements of one patient (T2 in ms, ADC in 10⁻³ mm²/s): acute infarct 120, 0.45; ten-day-old infarct 150, 0.75; old infarct 250, 2.0; vasogenic oedema 160, 1.4; pus 150, 0.5; white matter 80, 0.70. TR 5000 ms, fat suppressed. The DWI is shown with a window that keeps white matter equally bright, as at the workstation. In fact every tissue loses signal when b rises. The acute infarct only loses less than the rest: at b = 1500 it keeps 51%, white matter 35%. Real DWI is usually read out with EPI and is distorted near air and bone (Part 4). This is left out here.':
        '<b>모델에 대하여.</b> 환자 한 명의 측정값이 아니라 lesion마다 대표적인 값을 하나씩 썼습니다(T2는 ms, ADC는 10⁻³ mm²/s). Acute infarct 120, 0.45; 10일 된 infarct 150, 0.75; old infarct 250, 2.0; vasogenic edema 160, 1.4; pus 150, 0.5; white matter 80, 0.70입니다. TR은 5000 ms이고 fat suppression을 적용했습니다. DWI는 판독 화면에서처럼 white matter의 밝기가 늘 같게 보이도록 window를 맞추었습니다. 실제로는 b를 올리면 모든 조직의 signal이 줄어듭니다. Acute infarct는 다른 곳보다 덜 줄어들 뿐입니다. b = 1500에서 acute infarct에는 51%, white matter에는 35%가 남습니다. 실제 DWI는 대개 EPI로 얻으므로 공기와 뼈 근처가 왜곡됩니다(Part 4). 여기서는 이 왜곡을 넣지 않았습니다.',
    'Vasogenic oedema':
        'Vasogenic edema',
    'Infarct, day 10':
        'Infarct, 10일째',
    'Acute infarct (day 2)':
        'Acute infarct (2일째)',
    'Old infarct (months)':
        'Old infarct (몇 달 뒤)',
    'scaled to white matter':
        'white matter 기준 밝기',
    'diffusion alone':
        'diffusion만',
    'Brightness of the lesion compared with white matter':
        'White matter와 비교한 lesion의 밝기',
    '← darker':
        '← 어두움',
    'brighter →':
        '밝음 →',
    'Continue: 2.5 Flow →':
        '이어서: 2.5 Flow →',
    '<strong>b = 0.</strong> The gradient pulses are off, so the DWI is still the T2-weighted image. Raise b to make movement count.':
        '<strong>b = 0.</strong> Gradient pulse가 꺼져 있어 DWI가 아직 T2-weighted 영상 그대로입니다. b를 올려 물의 움직임을 반영해 보세요.',
    '<strong>b = {0}.</strong> The pulses are weak: brain tissue has lost little signal, and the ADC map is grainy. Raise b further.':
        '<strong>b = {0}.</strong> Pulse가 약해서 뇌 조직의 signal이 조금만 줄었고 ADC map이 거칩니다. b를 더 올려 보세요.',
    '<strong>Acute infarct.</strong> Bright on DWI and dark on the ADC map: the water moves less than normal (restricted diffusion). Its longer T2 adds to the brightness.':
        '<strong>Acute infarct.</strong> DWI에서 밝고 ADC map에서 어둡습니다. 물이 정상보다 덜 움직입니다(restricted diffusion). T2도 길어서 DWI가 더 밝습니다.',
    '<strong>Infarct after ten days.</strong> Still bright on DWI, but no longer visible on the ADC map. Only its long T2 shines through.':
        '<strong>열흘 된 infarct.</strong> DWI에서는 아직 밝지만 ADC map에서는 더 이상 보이지 않습니다. 긴 T2만 비쳐 보이는 것입니다.',
    '<strong>Old infarct.</strong> The cells are gone and water moves freely: bright at b = 0, bright on the ADC map, dark on DWI.':
        '<strong>Old infarct.</strong> 세포가 없어져 물이 자유롭게 움직입니다. b = 0 영상과 ADC map에서 밝고 DWI에서 어둡습니다.',
    '<strong>Old infarct.</strong> The cells are gone and water moves freely: bright on the ADC map. With these settings its long T2 still makes up for the loss on DWI.':
        '<strong>Old infarct.</strong> 세포가 없어져 물이 자유롭게 움직이므로 ADC map에서 밝습니다. 이 설정에서는 DWI에서 줄어든 signal을 긴 T2가 아직 메웁니다.',
    '<strong>Vasogenic oedema.</strong> Bright on the ADC map: water moves more than normal. With these settings the long T2 wins, so the DWI is bright too.':
        '<strong>Vasogenic edema.</strong> 물이 정상보다 많이 움직여 ADC map에서 밝습니다. 이 설정에서는 긴 T2의 영향이 더 커서 DWI에서도 밝습니다.',
    '<strong>Vasogenic oedema.</strong> Bright on the ADC map: water moves more than normal. With these settings the DWI is darker than normal white matter.':
        '<strong>Vasogenic edema.</strong> 물이 정상보다 많이 움직여 ADC map에서 밝습니다. 이 설정에서는 DWI에서 정상 white matter보다 어둡습니다.',
    '<strong>Vasogenic oedema.</strong> Bright at b = 0 and on the ADC map, but hardly visible on DWI: the long T2 and the fast diffusion cancel out.':
        '<strong>Vasogenic edema.</strong> b = 0 영상과 ADC map에서 밝지만 DWI에서는 거의 보이지 않습니다. 긴 T2와 빠른 diffusion의 영향이 서로 상쇄됩니다.',
    '<strong>Abscess.</strong> Pus is viscous and full of cells, so its water moves little: bright on DWI, dark on the ADC map. The oedema around it is bright there.':
        '<strong>Abscess.</strong> Pus는 끈적하고 세포가 많아 물이 잘 움직이지 못합니다. DWI에서 밝고 ADC map에서 어둡습니다. 주변의 edema는 ADC map에서 밝습니다.',

    // Extra step: fibre direction
    'Fibre direction':
        'Fiber 방향',
    'Does the direction of the gradient matter?':
        'Gradient의 방향도 중요할까요?',
    'The cells of step 1 were as long as they were wide. Nerve fibres are long: water moves easily along them, but hardly across. The two pulses only see movement along their own gradient.':
        '1단계의 세포는 길이와 너비가 비슷했습니다. Nerve fiber는 길쭉해서 물이 fiber를 따라서는 쉽게 움직이고 가로질러서는 거의 움직이지 못합니다. 그런데 두 pulse는 gradient 방향의 움직임만 알아챕니다.',
    'The gradient points from front to back. How does the corpus callosum look, whose fibres run from left to right?':
        'Gradient가 앞뒤 방향입니다. Fiber가 좌우로 지나가는 corpus callosum은 어떻게 보일까요?',
    'Bright, a little like an infarct':
        'Infarct와 조금 비슷하게 밝다',
    'Dark, like CSF':
        'CSF처럼 어둡다',
    'Like the other white matter':
        '다른 white matter와 같다',
    'The gradient sees only movement across these fibres, and there is little of it. Three directions combined into the mean ADC remove this trap.':
        '이 gradient는 fiber를 가로지르는 움직임만 알아채는데, 그런 움직임은 거의 없습니다. 세 방향을 합쳐 평균 ADC로 만들면 이런 함정이 없어집니다.',
    'Gradient direction':
        'Gradient 방향',
    'Left to right':
        '좌우',
    'Front to back':
        '앞뒤',
    'Head to foot':
        '위아래',
    '<b>Trace image.</b> The scanner measures at least three directions at right angles. The three images are multiplied and the cube root is taken (geometric mean). This is the same as averaging the ADC. A plain average of the signals would leave some of the direction in the image. The DWI and the ADC map of everyday work are combined in this way.':
        '<b>Trace image.</b> 스캐너는 서로 직각인 방향을 적어도 세 개 측정합니다. 세 영상을 곱한 다음 세제곱근을 구합니다(geometric mean). 이렇게 하면 ADC를 평균한 것과 같습니다. Signal을 그냥 평균하면 방향의 영향이 영상에 조금 남습니다. 평소에 보는 DWI와 ADC map은 이렇게 합친 영상입니다.',
    '<b>From directions to tracts.</b> With six or more directions the scanner can calculate, for every pixel, in which direction water moves most easily. This is diffusion tensor imaging (DTI). The usual colours are red for left to right, green for front to back, and blue for head to foot.':
        '<b>방향에서 tract로.</b> 여섯 방향 이상을 측정하면 물이 어느 쪽으로 가장 쉽게 움직이는지 pixel마다 계산할 수 있습니다. 이것이 diffusion tensor imaging(DTI)입니다. 보통 좌우 방향은 빨간색, 앞뒤 방향은 초록색, 위아래(머리에서 발) 방향은 파란색으로 표시합니다.',
    '<b>About the model.</b> ADC along the fibres 1.7, across them 0.2 × 10⁻³ mm²/s, typical of the corpus callosum and the pyramidal tract. The three tracts are drawn into the slice by hand, each with one direction. Only the front part of the corpus callosum (genu) lies in this slice. The part of the internal capsule drawn here is the posterior limb, where the pyramidal tract runs from head to foot. Most fibres of the anterior limb run from front to back. The cells on the left are those of step 1, stretched. Real axons are only about 1 µm thick.':
        '<b>모델에 대하여.</b> ADC는 fiber를 따라서는 1.7, 가로질러서는 0.2 × 10⁻³ mm²/s로 두었습니다. Corpus callosum과 pyramidal tract의 대표적인 값입니다. 세 tract는 slice에 손으로 그려 넣었고 방향은 하나씩입니다. 이 slice에는 corpus callosum의 앞부분(genu)만 들어 있습니다. 여기에 그린 부분은 internal capsule의 posterior limb이며, pyramidal tract가 위아래로 지나갑니다. Anterior limb의 fiber는 대부분 앞뒤로 달립니다. 왼쪽 그림의 세포는 1단계의 세포를 길게 늘인 것입니다. 실제 axon의 굵기는 약 1 µm에 지나지 않습니다.',
    'after {0} ms':
        '{0} ms 뒤',
    'One direction':
        '한 방향',
    'Three directions combined':
        '세 방향을 합친 영상',
    'Signal and the angle between gradient and fibres':
        'Gradient와 fiber 사이의 각도에 따른 signal',
    'Angle between gradient and fibres (°)':
        'Gradient와 fiber 사이의 각도 (°)',
    'Angle (°)':
        '각도 (°)',
    'signal at the mean ADC of three directions: {0}':
        '세 방향의 평균 ADC일 때 signal: {0}',
    'signal at the mean ADC: {0}':
        '평균 ADC일 때 signal: {0}',
    '<strong>Left to right.</strong> The gradient runs along the callosal fibres, so the corpus callosum is dark. The internal capsule and the optic radiation are bright.':
        '<strong>좌우 방향.</strong> Gradient가 corpus callosum의 fiber와 나란하므로 corpus callosum이 어둡습니다. Internal capsule과 optic radiation은 밝습니다.',
    '<strong>Front to back.</strong> The gradient crosses the fibres of the corpus callosum and the internal capsule. Both look bright, although nothing is wrong with them.':
        '<strong>앞뒤 방향.</strong> Gradient가 corpus callosum과 internal capsule의 fiber를 가로지릅니다. 둘 다 이상이 없는데도 밝게 보입니다.',
    '<strong>Head to foot.</strong> The gradient runs along the internal capsule, which turns dark. The corpus callosum is bright.':
        '<strong>위아래 방향.</strong> Gradient가 internal capsule의 fiber와 나란하므로 internal capsule이 어두워집니다. Corpus callosum은 밝습니다.'
}, [
    'Random walk',
    'CSF',
    '{0} ms',
    '10 µm',
    'gradient',
    '180°',
    'TE',
    'Signal',
    'White matter',
    'white matter',
    'b-value (s/mm²)',
    'b',
    'ADC map',
    'ADC',
    'log scale',
    'Lesion',
    'Acute infarct',
    'Abscess',
    'b = 0',
    'T2-weighted',
    'DWI',
    '× diffusion',
    '= DWI',
    'Echo time TE',
    'Corpus callosum',
    'b = 1000',
    'trace image',
    'corpus callosum',
    'internal capsule',
    'optic radiation',
    'internal capsule, optic radiation',
    'corpus callosum, internal capsule',
    'corpus callosum, optic radiation'
]);
