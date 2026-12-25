/**
 * Korean text of Part 1. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 1: NMR Signal | MR Physics Simulation':
        'Part 1: NMR Signal | MR Physics 시뮬레이션',
    'From protons in a magnet to echoes and the steady state':
        '자석 속 proton에서 echo와 steady state까지',
    'slower':
        '느림',
    'average':
        '평균',
    'faster':
        '빠름',
    'all equal':
        '모두 같음',
    'Gradient: reverses':
        'Gradient: 뒤집힘',
    'up to ±{0} Hz':
        '최대 ±{0} Hz',
    'Field inhomogeneity: stays':
        '자기장 불균일: 그대로',
    'Position along the gradient →':
        'Gradient 방향의 위치 →',
    'Magnet':
        '자석',
    'Why put the patient in a magnet?':
        '환자를 왜 자석 안에 넣을까요?',
    'Each hydrogen proton is a tiny magnet. Without a field they point every way and cancel out. Switch the field on and watch the sum, M, at four field strengths.':
        '수소 proton 하나하나는 아주 작은 자석입니다. 자기장이 없으면 제각각의 방향을 향해 서로 상쇄됩니다. 자기장을 켜고, 그 합인 M이 자기장 세기에 따라 얼마나 다른지 지켜보세요.',
    'Once B₀ is on, what do the protons do?':
        'B₀를 켜면 proton은 어떻게 될까요?',
    'They all line up along B₀':
        '모두 B₀ 방향으로 정렬한다',
    'They stay spread out, with a tiny surplus toward B₀':
        '여전히 흩어져 있지만 B₀ 쪽이 아주 조금 더 많다',
    'They stop moving':
        '움직임을 멈춘다',
    'Heat keeps them spread out. The surplus at 1.5 T is only about 5 per million, but there are so many protons that it adds up to a measurable M.':
        '열 때문에 proton은 계속 흩어져 있습니다. 1.5 T에서 B₀ 쪽을 향한 proton은 100만 개당 약 5개 더 많을 뿐입니다. 하지만 proton이 워낙 많아서 모두 합치면 측정할 수 있는 M이 됩니다.',
    'Switch B₀ on':
        'B₀ 켜기',
    'Field strength B₀':
        '자기장 세기 B₀',
    'Surplus pointing along B₀: <strong>{0} per million</strong>':
        'B₀ 쪽 proton이 더 많은 정도: <strong>100만 개당 {0}개</strong>',
    'Tissue T1':
        '조직의 T1',
    '<b>Why a stronger magnet helps.</b> M₀ is proportional to B₀, so 3 T starts with twice the magnetization of 1.5 T. M is the raw material of every MR signal: SNR grows roughly in proportion to B₀.':
        '<b>강한 자석이 유리한 이유.</b> M₀는 B₀에 비례합니다. 그래서 3 T에서는 1.5 T의 두 배인 magnetization으로 시작합니다. 모든 MR signal은 M에서 나오므로 SNR도 대략 B₀에 비례해 커집니다.',
    '<b>Why a stronger magnet helps.</b> M₀ is proportional to B₀, so 3 T starts with twice the magnetization of 1.5 T.':
        '<b>강한 자석이 유리한 이유.</b> M₀는 B₀에 비례합니다. 그래서 3 T에서는 1.5 T의 두 배인 magnetization으로 시작합니다.',
    '<b>What else changes.</b> The protons also precess faster, 42.58 MHz per tesla. T1 of most tissues gets longer at higher field; to keep the comparison simple, all four curves use the same T1 here.':
        '<b>함께 달라지는 것.</b> Precession도 1 T마다 42.58 MHz씩 빨라집니다. 자기장이 강할수록 대부분의 조직에서 T1이 길어지지만, 여기서는 비교하기 쉽도록 네 곡선에 같은 T1을 썼습니다.',
    '<b>Why M grows slowly.</b> The balance shifts as protons exchange energy with their surroundings (T1 relaxation): M<sub>z</sub> = M₀(1 − e<sup>−t/T1</sup>). After one T1 it reaches 63%, after five T1 it is complete.':
        '<b>M이 천천히 커지는 이유.</b> Proton이 주변과 에너지를 주고받는 동안 방향의 분포가 서서히 바뀝니다(T1 relaxation). M<sub>z</sub> = M₀(1 − e<sup>−t/T1</sup>)이므로 T1만큼 지나면 63%에 이르고, T1의 다섯 배가 지나면 회복이 끝납니다.',
    '<b>A common misconception.</b> Textbook drawings show protons locked either "up" or "down". In tissue they point in all directions and only their average leans toward B₀. That average, M, is all that MRI ever measures.':
        '<b>흔한 오해.</b> 교과서 그림에서는 proton이 "위"나 "아래"로만 고정되어 있습니다. 실제 조직에서는 proton이 모든 방향을 향하고, 그 평균만 B₀ 쪽으로 기울어 있습니다. 이 평균이 M이고, MRI가 측정하는 것은 오직 M뿐입니다.',
    '<b>About the picture.</b> The lean and the M arrow are enlarged more than 10,000 times, and precession (64 million turns per second at 1.5 T) is slowed. All M arrows share one scale. One proton is drawn brighter, so you can follow its turns.':
        '<b>그림에 대하여.</b> 기울어진 정도와 M 화살표는 만 배 넘게 확대했습니다. Precession은 1.5 T에서 초당 6,400만 바퀴이지만, 여기서는 느리게 보여 줍니다. M 화살표는 모두 같은 비율로 그렸습니다. Proton 하나는 회전을 눈으로 따라갈 수 있도록 더 밝게 그렸습니다.',
    'Protons and their sum M':
        'Proton과 그 합 M',
    'drag to rotate':
        '끌어서 회전',
    'M at each field strength':
        '자기장 세기에 따른 M',
    'all on one scale':
        '모두 같은 비율',
    'Net magnetization along B₀':
        'B₀ 방향의 net magnetization',
    'same T1 for every field':
        'T1은 모두 같다고 가정',
    'now':
        '현재',
    'Time in the magnet (ms)':
        '자석에 들어간 후 시간 (ms)',
    '<strong>No field.</strong> The protons point every way, so they cancel: M = 0.':
        '<strong>자기장이 없는 상태.</strong> Proton이 제각각의 방향을 향해 서로 상쇄되므로 M = 0입니다.',
    '<strong>Field on.</strong> Every proton starts to precess around B₀. M starts from zero and begins to grow.':
        '<strong>자기장을 켠 직후.</strong> 모든 proton이 B₀ 둘레로 precession을 시작합니다. M은 0에서 출발해 커지기 시작합니다.',
    '<strong>T1 relaxation.</strong> Slightly more protons lean toward B₀, so M grows along it. The stronger the field, the larger M becomes.':
        '<strong>T1 relaxation.</strong> B₀ 쪽으로 기운 proton이 조금 더 많아지면서 M이 B₀ 방향으로 커집니다. 자기장이 강할수록 M이 더 커집니다.',
    '<strong>T1 relaxation.</strong> Slightly more protons lean toward B₀, so M grows along it.':
        '<strong>T1 relaxation.</strong> B₀ 쪽으로 기운 proton이 조금 더 많아지면서 M이 B₀ 방향으로 커집니다.',
    '<strong>Equilibrium at 1.5 T.</strong> The surplus is only {0} per million, yet 1 mL of water holds about 7 × 10²² protons. M is now big enough to use.':
        '<strong>1.5 T에서의 equilibrium.</strong> B₀ 쪽을 향한 proton은 100만 개당 {0}개 더 많을 뿐이지만, 물 1 mL에 proton이 약 7 × 10²²개나 있어 M이 쓸 수 있을 만큼 커집니다.',
    '<strong>Equilibrium at {0} T.</strong> The surplus is {1} per million: {2}× the M of 1.5 T. M grows in proportion to the field, and so does the signal you can get from it.':
        '<strong>{0} T에서의 equilibrium.</strong> B₀ 쪽을 향한 proton이 100만 개당 {1}개 더 많습니다. M은 1.5 T의 {2}배입니다. M도, 얻을 수 있는 signal도 자기장 세기에 비례합니다.',
    'How do we get a signal out of M?':
        'M에서 signal을 어떻게 얻을까요?',
    'M lies along B₀ and is not moving, so the coil beside it senses nothing. A radio pulse at the right frequency tips M over.':
        'M은 B₀ 방향을 향한 채 움직이지 않으므로 옆에 있는 coil은 아무것도 감지하지 못합니다. Frequency가 맞는 RF pulse를 주면 M이 기울어집니다.',
    'Which flip angle gives the largest signal right after the pulse?':
        'Pulse 직후 signal이 가장 큰 flip angle은 몇 도일까요?',
    'Only the part of M perpendicular to B₀ sweeps past the coil. That part is sin α, which is largest at 90° and zero at 180°.':
        'M에서 B₀에 수직인 성분만 coil 옆을 지나갑니다. 이 성분의 크기는 sin α이므로 90°에서 가장 크고 180°에서는 0입니다.',
    'Send the RF pulse':
        'RF pulse 보내기',
    'Signal right after the pulse: <strong>sin {0}° = {1}</strong> of the maximum':
        'Pulse 직후 signal: 최댓값 × <strong>sin {0}° = {1}</strong>',
    '<b>Resonance.</b> The RF pulse must match the precession (Larmor) frequency, f = 42.58 MHz/T × B₀: 63.9 MHz at 1.5 T. The step Off resonance shows what happens otherwise.':
        '<b>Resonance.</b> RF pulse의 frequency는 precession frequency(Larmor frequency)와 맞아야 합니다. f = 42.58 MHz/T × B₀이므로 1.5 T에서는 63.9 MHz입니다. 맞지 않으면 어떻게 되는지는 Off resonance 단계에서 확인해 보세요.',
    "<b>Induction.</b> A magnet that swings past a coil induces a voltage in it (Faraday's law). M tipped into the transverse plane does this 64 million times a second. That voltage is the MR signal.":
        '<b>Induction.</b> 자석이 coil 옆을 스쳐 지나가면 coil에 전압이 유도됩니다(Faraday 법칙). Transverse plane으로 기울어진 M은 1초에 6,400만 번 coil 옆을 지나갑니다. 이때 생기는 전압이 MR signal입니다.',
    '<b>Flip angle.</b> α = γB₁τ: a stronger or longer pulse tips M further. A 90° pulse of 1 ms needs only about 5.9 µT.':
        '<b>Flip angle.</b> α = γB₁τ이므로 pulse가 강하거나 길수록 M이 더 많이 기울어집니다. 1 ms 길이의 90° pulse에는 약 5.9 µT면 충분합니다.',
    '<b>About the picture.</b> A real 1 ms pulse holds about 64,000 turns; here there are four. The few turns drawn after it last under 0.2 µs, far too short for any decay to show. Decay follows in step 4.':
        '<b>그림에 대하여.</b> 실제 1 ms pulse 동안 M은 약 64,000바퀴를 돌지만, 여기서는 네 바퀴만 그렸습니다. Pulse 뒤에 그린 몇 바퀴는 실제로는 0.2 µs도 되지 않아 decay가 나타나기에는 너무 짧습니다. Decay는 4단계에서 다룹니다.',
    'M and the receive coil':
        'M과 receive coil',
    'Voltage in the coil':
        'Coil에 생기는 전압',
    'Time (turns of M, slowed)':
        '시간 (M의 회전 수, 느리게 표시)',
    'Turn':
        '회전 수',
    'Voltage (rel.)':
        '전압 (상대값)',
    'RF pulse on':
        'RF pulse 켜짐',
    'RF pulse on (receiver off)':
        'RF pulse 켜짐 (receiver 꺼짐)',
    'Coil voltage':
        'Coil 전압',
    '<strong>M is still.</strong> A steady magnet induces no voltage, so there is no signal.':
        '<strong>M이 멈춰 있는 상태.</strong> 가만히 있는 자석은 전압을 유도하지 않으므로 signal이 없습니다.',
    '<strong>RF on.</strong> B₁ turns at the same speed as M and tips it a little further each turn: now {0}°.':
        '<strong>RF를 켠 상태.</strong> B₁이 M과 같은 속도로 돌면서 한 바퀴마다 M을 조금씩 더 기울입니다. 지금은 {0}°입니다.',
    'same speed':
        '같은 속도',
    '<strong>180°: no signal.</strong> M points against B₀, so nothing sweeps past the coil.':
        '<strong>180°: signal 없음.</strong> M이 B₀의 반대 방향을 향하므로 coil 옆을 지나가는 성분이 없습니다.',
    '<strong>RF off: this is the MR signal.</strong> The transverse part of M ({0}) sweeps past the coil and induces a voltage.':
        '<strong>RF를 끈 상태: 이것이 MR signal입니다.</strong> M의 transverse 성분({0})이 coil 옆을 지나가면서 전압을 유도합니다.',
    'M turns 64 million times a second. How can we follow anything else?':
        '1초에 6,400만 번 도는 M, 다른 변화는 어떻게 알아볼까요?',
    'Step onto a turntable that turns as fast as the RF pulse. This view is called the rotating frame. Watch the same 90° pulse from the room and from the turntable.':
        'RF와 같은 속도로 도는 회전판에 올라탔다고 생각해 보세요. 이렇게 함께 돌면서 보는 시점이 rotating frame입니다. 같은 90° pulse를 검사실에서 볼 때와 회전판에서 볼 때를 비교해 보세요.',
    'You ride on the turntable at exactly the speed of M. What does M do once the pulse has ended?':
        '회전판이 M과 똑같은 속도로 돕니다. Pulse가 끝난 뒤 회전판에서 본 M은 어떻게 움직일까요?',
    'It keeps circling around B₀':
        '계속 B₀ 둘레를 돈다',
    'It stands still':
        '멈춰 있다',
    'It swings straight back to B₀':
        '곧바로 B₀ 방향으로 돌아간다',
    'You turn as fast as M does, so its precession disappears from view. Only a difference in speed stays visible. That is why the next steps use this frame.':
        'M과 같은 속도로 함께 돌기 때문에 precession이 보이지 않습니다. 눈에 남는 것은 속도의 차이뿐입니다. 그래서 다음 단계부터는 이 frame에서 봅니다.',
    'M compared with the turntable':
        '회전판과 비교한 M의 속도',
    '100 Hz slower':
        '100 Hz 느림',
    '100 Hz faster':
        '100 Hz 빠름',
    '<b>Rotating frame.</b> The axes x′ and y′ turn with the RF, so B₁ stands still along x′. If M turns at the same speed (resonance), precession drops out completely: M simply tips around B₁ and then stays where it is.':
        '<b>Rotating frame.</b> x′축과 y′축이 RF와 함께 돌기 때문에 B₁은 x′ 방향에 멈춰 있습니다. M도 같은 속도로 돌면(resonance) precession이 완전히 사라져 보입니다. M은 B₁ 둘레로 기울어지기만 하고, pulse가 끝나면 그 자리에 머무릅니다.',
    '<b>The signal is still there.</b> M stands still only because you turn with it. The coil stays in the room, and M keeps sweeping past it. The scanner does the same by electronics: it subtracts the RF frequency from the received signal and keeps the slow difference.':
        '<b>Signal은 그대로 있습니다.</b> M이 멈춰 보이는 것은 함께 돌고 있기 때문입니다. Coil은 검사실에 고정되어 있고, M은 계속 그 옆을 지나갑니다. 스캐너도 전자회로로 같은 일을 합니다. 수신된 signal에서 RF frequency를 빼고 느린 차이만 남깁니다.',
    '<b>What stays visible</b> is a difference in speed. A group of protons that is 100 Hz faster runs ahead of the turntable, 36° in every millisecond. The next steps show many such groups at once.':
        '<b>눈에 남는 것</b>은 속도의 차이입니다. 100 Hz 빠른 proton 무리는 회전판보다 1 ms마다 36°씩 앞서갑니다. 다음 단계에서는 이런 무리 여러 개를 한꺼번에 봅니다.',
    '<b>About the picture.</b> Both pictures show the same moment from the same direction; drag one and the other turns with it. The pulse lasts 1 ms (B₁ = 5.9 µT). The room view shows 4 turns per millisecond instead of about 64,000. Decay is left out here; it is the next step.':
        '<b>그림에 대하여.</b> 두 그림은 같은 순간을 같은 방향에서 본 모습입니다. 한쪽을 끌어서 돌리면 다른 쪽도 함께 돕니다. Pulse의 길이는 1 ms입니다(B₁ = 5.9 µT). 검사실 시점에서는 1 ms에 약 64,000바퀴 대신 4바퀴만 돌도록 그렸습니다. Decay는 여기서 뺐고 다음 단계에서 다룹니다.',
    'Standing in the room':
        '검사실에 서서 본 모습',
    'Riding on the turntable':
        '회전판에 타고 본 모습',
    'The transverse part of M, along one axis':
        'M의 transverse 성분 (한 축 방향)',
    'M along y or y′':
        'y 또는 y′ 성분',
    'From the room: M keeps turning':
        '검사실에서 본 M: 계속 회전',
    'From the turntable':
        '회전판에서 본 M',
    '<strong>Before the pulse</strong> M lies along B₀ in both views. The disc with x′ and y′ is the turntable: it turns in the room and stands still for you.':
        '<strong>Pulse를 주기 전</strong>에는 두 시점 모두에서 M이 B₀ 방향을 향합니다. x′, y′가 그려진 원판이 회전판입니다. 검사실에서는 돌고, 올라타서 보면 멈춰 있습니다.',
    '<strong>Pulse on.</strong> From the room M spirals down. From the turntable B₁ stands still and M simply tips around it.':
        '<strong>Pulse를 켠 상태.</strong> 검사실에서 보면 M이 나선을 그리며 내려옵니다. 회전판에서 보면 B₁은 멈춰 있고 M은 그 둘레로 기울어지기만 합니다.',
    '<strong>Pulse off.</strong> On the turntable M stands still, because you turn with it. In the room it keeps sweeping past the coil, and that is the signal.':
        '<strong>Pulse를 끈 상태.</strong> 회전판에서는 함께 돌고 있으므로 M이 멈춰 보입니다. 검사실에서는 M이 계속 coil 옆을 지나가고, 이것이 signal이 됩니다.',
    '<strong>Faster than the turntable.</strong> M runs ahead by 36° every millisecond. All that is left to see is the difference in speed.':
        '<strong>회전판보다 빠른 경우.</strong> M이 1 ms마다 36°씩 앞서갑니다. 눈에 남는 것은 속도의 차이뿐입니다.',
    '<strong>Slower than the turntable.</strong> M falls behind by 36° every millisecond. All that is left to see is the difference in speed.':
        '<strong>회전판보다 느린 경우.</strong> M이 1 ms마다 36°씩 뒤처집니다. 눈에 남는 것은 속도의 차이뿐입니다.',
    'Why does the signal fade so fast?':
        'Signal은 왜 이렇게 빨리 사라질까요?',
    'Look down along B₀ in the rotating frame. Each arrow is a group of many protons with the same average speed. Watch two things: the arrows spread, and each arrow gets shorter.':
        'Rotating frame에서 B₀ 축을 위에서 내려다본 모습입니다. 화살표 하나는 평균 속도가 같은 많은 proton의 무리입니다. 두 가지를 지켜보세요. 화살표가 서로 벌어지고, 화살표 하나하나는 짧아집니다.',
    'After a 90° pulse the protons keep precessing. Why is the signal gone within tens of milliseconds?':
        '90° pulse가 끝나도 proton은 계속 precession합니다. 그런데 signal은 왜 수십 ms 만에 사라질까요?',
    'M has already returned along B₀ (T1)':
        'M이 이미 B₀ 방향으로 돌아갔다 (T1)',
    'The protons fall out of step and cancel':
        'Proton끼리 phase가 어긋나 상쇄된다',
    'The coil is switched off':
        'Coil이 꺼졌다',
    'The groups drift apart, and inside each group the protons lose step too. Both make the sum smaller. Return along B₀ (T1) is far slower.':
        '무리와 무리 사이가 벌어지고, 각 무리 안에서도 proton끼리 phase가 어긋납니다. 둘 다 합을 작게 만듭니다. B₀ 방향으로 돌아가는 T1 recovery는 이보다 훨씬 느립니다.',
    'Tip M by 90°':
        'M을 90° 기울이기',
    'Field inhomogeneity (spread, T2′)':
        '자기장 불균일 (벌어짐, T2′)',
    'Field inhomogeneity':
        '자기장 불균일',
    'Tissue T2 (arrow length)':
        '조직의 T2 (화살표 길이)',
    'Tissue T2':
        '조직의 T2',
    'T2 = <strong>{0} ms</strong>, the signal fades with T2* = <strong>{1}</strong>':
        'T2 = <strong>{0} ms</strong>, signal은 T2* = <strong>{1}</strong>에 따라 줄어듭니다',
    '<b>Why does each arrow get shorter?</b> An arrow is itself a sum over many protons. Every proton is a tiny magnet and slightly changes the field of its neighbours. As the molecules tumble, this extra field changes at random, so each proton runs a little faster or slower at random. The protons inside one arrow lose step and their sum shrinks. This is <b>T2</b> (spin-spin relaxation), and it cannot be undone.':
        '<b>화살표 하나하나는 왜 짧아질까요?</b> 화살표 하나도 많은 proton을 더한 합입니다. Proton은 저마다 작은 자석이어서 이웃 proton이 받는 자기장을 조금씩 바꿉니다. 분자가 이리저리 움직이는 동안 이 작은 자기장도 무작위로 변하고, proton마다 조금씩 빨라졌다 느려졌다 합니다. 그래서 한 화살표 안에서도 proton끼리 phase가 어긋나 합이 줄어듭니다. 이것이 <b>T2</b>(spin-spin relaxation)이며, 되돌릴 수 없습니다.',
    '<b>Why is T2 long in CSF?</b> In free water the molecules tumble so fast that these disturbances average out. Water near large molecules tumbles slowly, so less averages out and T2 is short.':
        '<b>CSF의 T2는 왜 길까요?</b> 자유로운 물에서는 분자가 아주 빨리 움직여 이런 변화가 평균되어 거의 상쇄됩니다. 큰 분자 주변의 물은 느리게 움직여 덜 상쇄되므로 T2가 짧습니다.',
    '<b>The arrow does not tilt back up.</b> The part along B₀ grows back separately (T1), and much more slowly: with a T1 of 900 ms only about 10% has recovered after 100 ms.':
        '<b>화살표가 다시 일어서는 것은 아닙니다.</b> B₀ 방향의 성분은 따로 회복되며(T1) 훨씬 느립니다. T1이 900 ms이면 100 ms가 지나도 약 10%만 회복됩니다.',
    '<b>Why do the arrows spread?</b> The magnet, air, iron or calcium make the field slightly uneven (field inhomogeneity). Each group runs at a steady but different speed. This is <b>T2′</b>, and an echo can undo it (next step).':
        '<b>화살표는 왜 서로 벌어질까요?</b> 자석, 공기, 철, 칼슘 때문에 자기장이 위치마다 조금씩 다릅니다. 이것을 자기장 불균일(field inhomogeneity)이라고 합니다. 각 무리의 속도는 일정하지만 무리마다 서로 다릅니다. 이것이 <b>T2′</b>이며, echo로 되돌릴 수 있습니다(다음 단계).',
    'Together they give T2*: 1/T2* = 1/T2 + 1/T2′. The decaying signal is the <b>free induction decay (FID)</b>.':
        '둘을 합친 것이 T2*입니다: 1/T2* = 1/T2 + 1/T2′. 이렇게 줄어드는 signal을 <b>free induction decay (FID)</b>라고 합니다.',
    '<b>About the picture.</b> Only the tiny surplus from step 1 is drawn; all other protons still cancel. The thin curve is the received signal as an oscillation, drawn at a far lower frequency than the real one. The spread is a Lorentzian line with half-width Δf, so 1/T2′ = 2πΔf.':
        '<b>그림에 대하여.</b> 1단계에서 본 아주 적은 차이에 해당하는 proton만 그렸습니다. 나머지 proton은 여전히 서로 상쇄됩니다. 가는 곡선은 수신된 signal의 진동이며, 실제보다 훨씬 낮은 frequency로 그렸습니다. Frequency가 퍼진 모양은 half-width가 Δf인 Lorentzian line이므로 1/T2′ = 2πΔf입니다.',
    'The spread is a Lorentzian line with half-width Δf, so 1/T2′ = 2πΔf.':
        'Frequency가 퍼진 모양은 half-width가 Δf인 Lorentzian line입니다. 따라서 1/T2′ = 2πΔf입니다.',
    'All groups: the arrows spread':
        '전체 무리: 화살표가 벌어짐',
    'rotating frame, from above':
        'rotating frame, 위에서 본 모습',
    'Inside arrow A: it gets shorter':
        '화살표 A의 내부: 짧아짐',
    'protons of one group':
        '한 무리의 proton',
    'Sum = {0}':
        '합 = {0}',
    'Sum = length of arrow A = {0}':
        '합 = 화살표 A의 길이 = {0}',
    'Time after the 90° pulse (ms)':
        '90° pulse 후 시간 (ms)',
    'Received signal':
        '수신된 signal',
    'Length of each arrow (T2)':
        '각 화살표의 길이 (T2)',
    'Sum of all arrows':
        '모든 화살표의 합',
    '<strong>Right after the pulse</strong> all groups point the same way and every arrow has its full length: full signal.':
        '<strong>Pulse 직후</strong>에는 모든 무리가 같은 방향을 향하고 화살표의 길이도 최대입니다. Signal이 최대입니다.',
    '<strong>Perfect field.</strong> The arrows do not spread. They only get shorter, because the protons inside each arrow lose step (T2).':
        '<strong>균일한 자기장.</strong> 화살표가 벌어지지 않습니다. 각 화살표 안에서 proton끼리 phase가 어긋나(T2) 짧아지기만 합니다.',
    '<strong>Two effects at once.</strong> The arrows spread (T2′), and inside each arrow the protons lose step at random, so it gets shorter (T2).':
        '<strong>두 가지가 동시에 일어납니다.</strong> 화살표끼리 벌어지고(T2′), 각 화살표 안에서도 proton끼리 phase가 어긋나 화살표가 짧아집니다(T2).',
    '<strong>Out of step.</strong> T2 has left {0} of each arrow. Because the arrows also point different ways, their sum is down to {1} (T2*).':
        '<strong>Phase가 어긋난 상태.</strong> T2 때문에 화살표의 길이는 처음의 {0}만 남았습니다. 방향까지 서로 달라서 합은 {1}까지 줄었습니다(T2*).',
    'Can we get the lost signal back?':
        '사라진 signal을 되찾을 수 있을까요?',
    'Field inhomogeneity dephases the groups in an orderly way: a fast group stays fast. A 180° pulse at half the echo time uses this to bring them back together.':
        '자기장 불균일로 생기는 dephasing에는 규칙이 있습니다. 빠른 무리는 계속 빠르고 느린 무리는 계속 느립니다. TE의 절반에 180° pulse를 주면 이 점을 이용해 무리를 다시 모을 수 있습니다.',
    'Some groups run ahead, others lag. How do you bring them back in step?':
        '어떤 무리는 앞서가고 어떤 무리는 뒤처집니다. 어떻게 하면 phase를 다시 맞출 수 있을까요?',
    'Wait until they meet again':
        '다시 만날 때까지 기다린다',
    'Flip all the arrows over with a 180° pulse, so the leaders are now behind':
        '벌어진 화살표 전체를 180° pulse로 뒤집어 앞서가던 무리를 뒤로 보낸다',
    'Send a stronger 90° pulse':
        '더 강한 90° pulse를 준다',
    'The flip puts the fast groups behind. They keep their speed, so they catch up exactly at TE.':
        '뒤집으면 빠른 무리가 뒤에 놓입니다. 속도는 그대로이므로 TE가 되는 순간 정확히 따라잡습니다.',
    'Make a spin echo':
        'Spin echo 만들기',
    'Signal at TE: <strong>{0}</strong> with the 180° pulse, {1} without it':
        'TE에서의 signal: 180° pulse가 있으면 <strong>{0}</strong>, 없으면 {1}',
    '<b>The 180° pulse</b> turns the whole fan of arrows over around y′ at TE/2, like a page. It does not bring the arrows together by itself; it only reverses their order. Whatever a group gained in the first half it loses in the second, so the echo height depends on T2 only: e<sup>−TE/T2</sup>.':
        '<b>180° pulse</b>는 벌어진 화살표 전체를 TE/2에 y′축 둘레로 책장 넘기듯 뒤집습니다. Pulse 자체가 화살표를 모으는 것은 아니고 순서만 바꿉니다. 앞의 절반 동안 생긴 phase 차이가 뒤의 절반 동안 그대로 상쇄되므로 echo의 높이는 T2로만 정해집니다: e<sup>−TE/T2</sup>.',
    '<b>What does not come back.</b> Inside each arrow the protons lose step at random (T2), and random steps cannot be reversed. At TE the arrows are together again, but each one is shorter.':
        '<b>돌아오지 않는 것.</b> 화살표 안에서 proton끼리 phase가 어긋나는 과정(T2)은 무작위여서 되돌릴 수 없습니다. TE에 화살표는 다시 모이지만 하나하나는 짧아져 있습니다.',
    '<b>In the clinic.</b> Spin-echo images are robust near metal, air and bone, because the effect of field inhomogeneity is refocused.':
        '<b>임상 영상.</b> Spin echo는 자기장 불균일의 효과를 refocusing하므로 금속, 공기, 뼈 주변에서도 영상이 비교적 안정적입니다.',
    'Spin-echo image':
        'Spin echo 영상',
    'The readout gradient is left out here, so only the effect of field inhomogeneity is visible.':
        '여기에는 readout gradient를 넣지 않았습니다. 그래서 자기장 불균일의 효과만 보입니다.',
    'All groups from above':
        '위에서 본 전체 무리',
    'Who is ahead, who is behind?':
        '앞선 무리와 뒤처진 무리',
    'Signal of the spin echo':
        'Spin echo의 signal',
    'behind ← 0° → ahead':
        '뒤처짐 ← 0° → 앞섬',
    '{0}° ahead':
        '{0}° 앞섬',
    '{0}° behind':
        '{0}° 뒤처짐',
    '<strong>Right after the 90° pulse</strong> all groups are in step: full signal.':
        '<strong>90° pulse 직후</strong>에는 모든 무리의 phase가 맞습니다. Signal이 최대입니다.',
    '<strong>Perfect field.</strong> The groups never fall out of step, so there is nothing to refocus. Only T2 shortens the arrows.':
        '<strong>균일한 자기장.</strong> 무리 사이의 phase가 어긋나지 않으므로 refocusing할 것이 없습니다. T2 때문에 화살표가 짧아지기만 합니다.',
    '<strong>Fanning out.</strong> Fast groups run ahead, slow ones fall behind. The signal drops with T2*.':
        '<strong>벌어지는 중.</strong> 빠른 무리는 앞서가고 느린 무리는 뒤처집니다. Signal은 T2*에 따라 줄어듭니다.',
    '<strong>180° pulse at TE/2.</strong> The whole fan of arrows turns over like a page. The sum stays the same, but the order is reversed: the leaders are now behind.':
        '<strong>TE/2의 180° pulse.</strong> 벌어진 화살표 전체가 책장이 넘어가듯 한꺼번에 뒤집힙니다. 합은 그대로이고 순서만 바뀝니다. 앞서가던 무리가 이제 뒤에 있습니다.',
    '<strong>Coming back.</strong> Every group keeps its speed (colour), so the fast ones catch up with the slow ones.':
        '<strong>다시 모이는 중.</strong> 무리마다 속도(색)는 그대로이므로 빠른 무리가 느린 무리를 따라잡습니다.',
    '<strong>Echo.</strong> At TE all arrows come together again, but each has only {0} of its length. The pulse undoes the spread (T2′), not the loss inside each arrow (T2).':
        '<strong>Echo.</strong> TE에서 화살표가 모두 다시 모이지만 길이는 처음의 {0}입니다. Pulse는 벌어진 것(T2′)만 되돌리고, 화살표 안에서 잃은 것(T2)은 되돌리지 못합니다.',
    '<strong>After TE</strong> the groups dephase again. The scanner reads the signal in a window centred on TE.':
        '<strong>TE가 지나면</strong> 무리가 다시 dephasing됩니다. 스캐너는 TE를 중심으로 한 구간에서 signal을 읽습니다.',
    'Can we make an echo without a 180° pulse?':
        '180° pulse 없이도 echo를 만들 수 있을까요?',
    'A gradient is an extra field that the scanner switches on. It rises evenly from one side of the patient to the other, so speed depends on position. Reverse it, and the fast places become the slow ones.':
        'Gradient는 스캐너가 추가로 켜는 자기장입니다. 환자의 한쪽에서 반대쪽으로 갈수록 일정하게 세지므로 precession 속도가 위치마다 달라집니다. 방향을 뒤집으면 빠르던 위치가 느려집니다.',
    'Reversing the gradient brings an echo. What does it undo?':
        'Gradient를 뒤집으면 echo가 생깁니다. 이때 무엇이 되돌려질까요?',
    'Everything, T2 included':
        'T2까지 포함해 전부',
    'Only the dephasing that the gradient itself made':
        '그 gradient가 만든 dephasing만',
    'Only the dephasing from field inhomogeneity':
        '자기장 불균일로 생긴 dephasing만',
    'The gradient cancels only its own effect. Field inhomogeneity (T2′) and T2 act all the time, so the echo follows T2*.':
        'Gradient는 자기가 만든 효과만 없앱니다. 자기장 불균일(T2′)과 T2는 처음부터 끝까지 작용하므로 echo는 T2*를 따릅니다.',
    'Make a gradient echo':
        'Gradient echo 만들기',
    'At TE: gradient echo <strong>{0}</strong>, spin echo {1}':
        'TE에서 gradient echo <strong>{0}</strong>, spin echo {1}',
    '<b>Gradient echo.</b> There is no 180° pulse. A gradient dephases the protons on purpose and is then reversed. It undoes its own effect, but not that of field inhomogeneity, so the echo height follows T2*: e<sup>−TE/T2*</sup>.':
        '<b>Gradient echo.</b> 180° pulse가 없습니다. Gradient로 proton을 일부러 dephasing시킨 다음 gradient의 방향을 뒤집습니다. 이렇게 하면 gradient가 만든 효과는 없어지지만 자기장 불균일의 효과는 남습니다. 그래서 echo의 높이는 T2*를 따릅니다: e<sup>−TE/T2*</sup>.',
    '<b>Compare the two.</b> The 180° pulse reverses the order and every group keeps its speed. The gradient reversal leaves the order and changes the speeds.':
        '<b>둘을 비교하면.</b> 180° pulse는 순서를 뒤집고 각 무리의 속도는 그대로 둡니다. Gradient 반전은 순서를 그대로 두고 속도를 바꿉니다.',
    '<b>In the clinic.</b> Blood products, calcium and tissue next to air make the field uneven. They are dark on gradient echo, T2* and SWI images, but much less so on spin echo.':
        '<b>임상 영상.</b> 혈액 산물, 칼슘, 공기와의 경계는 자기장을 고르지 않게 만듭니다. 이런 부위는 gradient echo, T2*, SWI 영상에서 어둡게 보이고, spin echo에서는 훨씬 덜 어둡습니다.',
    '<b>When does the echo come?</b> When the areas (strength × time) of the two gradient directions cancel. Both are equally strong here, so that is at twice the time of the reversal. Scanners often use a shorter, stronger first part.':
        '<b>Echo는 언제 생길까요?</b> 두 방향 gradient의 면적(세기 × 시간)이 서로 상쇄될 때입니다. 여기서는 세기가 같으므로 뒤집은 시각의 두 배가 되는 때입니다. 실제 스캐너는 앞부분을 더 짧고 강하게 주는 경우가 많습니다.',
    '<b>Why use it?</b> Without a 180° pulse TE and TR can be very short, and small flip angles are enough. Gradient echoes are the basis of fast imaging (next step).':
        '<b>왜 쓸까요?</b> 180° pulse가 없어 TE와 TR을 아주 짧게 할 수 있고 flip angle도 작아도 됩니다. 그래서 gradient echo는 빠른 영상 기법의 바탕이 됩니다(다음 단계).',
    'Arrows of all places, from above':
        '위에서 본 모든 위치의 화살표',
    'The same arrows in order of position':
        '같은 화살표를 위치 순서로',
    'colour = speed right now':
        '색 = 지금의 속도',
    'Signal of the gradient echo':
        'Gradient echo의 signal',
    'Continue: Part 2, Contrast →':
        '이어서: Part 2, Contrast →',
    'gradient reverses':
        'gradient 반전',
    'Spin echo (step 5)':
        'Spin echo (5단계)',
    '<strong>Right after the 90° pulse</strong> all places are in step: full signal.':
        '<strong>90° pulse 직후</strong>에는 모든 위치의 phase가 맞습니다. Signal이 최대입니다.',
    '<strong>Gradient on.</strong> Protons on the right precess faster, those on the left slower. The arrows wind up along the row and their sum vanishes.':
        '<strong>Gradient를 켠 상태.</strong> 오른쪽 proton은 빠르게, 왼쪽 proton은 느리게 precession합니다. 위치를 따라 화살표가 차례로 꼬이면서 합이 0에 가까워집니다.',
    '<strong>The gradient is reversed.</strong> The reversal itself turns no arrow, but the fast side becomes the slow side. The field inhomogeneity stays as it is.':
        '<strong>Gradient를 뒤집는 순간.</strong> 뒤집는 것 자체로는 화살표가 돌지 않지만 빠르던 쪽이 느려집니다. 자기장 불균일은 바뀌지 않습니다.',
    '<strong>Coming back.</strong> Those who ran ahead are now slower, and the others catch up. The winding along the row undoes itself.':
        '<strong>다시 모이는 중.</strong> 앞서가던 쪽이 이제 느려져 따라잡힙니다. 위치를 따라 꼬였던 화살표가 풀립니다.',
    '<strong>Echo.</strong> In a perfect field the gradient echo is as high as the spin echo: only T2 is lost.':
        '<strong>Echo.</strong> 자기장이 균일하면 gradient echo도 spin echo만큼 높습니다. T2로 잃은 만큼만 낮습니다.',
    '<strong>Echo.</strong> The winding is gone, but field inhomogeneity was not undone: the arrows still point different ways. {0} (T2*) instead of {1} with a spin echo.':
        '<strong>Echo.</strong> 꼬인 것은 풀렸지만 자기장 불균일의 효과는 그대로 남아 화살표의 방향이 아직 서로 다릅니다. Signal은 {0}(T2*)입니다. Spin echo라면 {1}입니다.',
    '<strong>After TE</strong> the gradient stays on and winds the arrows up the other way. The scanner reads the signal around TE.':
        '<strong>TE가 지나도</strong> gradient가 켜져 있어 화살표가 반대 방향으로 꼬입니다. 스캐너는 TE 전후의 signal을 읽습니다.',
    'Why must the RF match the Larmor frequency?':
        'RF를 왜 Larmor frequency에 맞춰야 할까요?',
    'In the rotating frame a pulse is simple as long as M and the RF turn at the same speed. Now make the protons faster or slower than the RF and send the same 1 ms pulse.':
        'M과 RF가 같은 속도로 돌면 rotating frame에서 본 pulse의 작용은 단순합니다. 이번에는 proton을 RF보다 빠르거나 느리게 하고 같은 1 ms pulse를 보내 보세요.',
    'The protons are 1000 Hz faster than the RF. What does the "90°" pulse do to M?':
        'Proton의 precession이 RF보다 1000 Hz 빠릅니다. 이때 "90°" pulse를 주면 M은 어떻게 될까요?',
    'It still tips M by 90°':
        '그래도 90° 기울어진다',
    'It barely tips M':
        '거의 기울어지지 않는다',
    'It tips M by 180°':
        '180° 기울어진다',
    'Off resonance M circles around the tilted effective field and ends up close to where it started. Slice selection uses exactly this effect.':
        'Off-resonance에서는 M이 기울어진 effective field 둘레를 돌다가 결국 처음 위치 가까이로 돌아옵니다. Slice selection은 바로 이 효과를 이용합니다.',
    'Protons minus RF':
        'Proton − RF (frequency 차이)',
    'Signal after the pulse: <strong>{0}</strong> of the maximum':
        'Pulse 직후 signal: 최댓값의 <strong>{0}</strong>',
    'Signal after the pulse':
        'Pulse 직후 signal',
    '<b>On resonance</b> B₀ drops out completely in the rotating frame, and M simply turns around B₁.':
        '<b>On-resonance</b>에서는 rotating frame에서 B₀의 효과가 완전히 사라지고, M은 B₁ 둘레를 돌기만 합니다.',
    '<b>Off resonance</b> part of B₀ remains, so M turns around the tilted field B_eff instead. The further off resonance, the less M leaves the direction of B₀.':
        '<b>Off-resonance</b>에서는 B₀의 일부가 남습니다. 그래서 M은 B₁이 아니라 기울어진 자기장 B_eff 둘레를 돕니다. Frequency 차이가 클수록 M은 B₀ 방향에서 덜 벗어납니다.',
    '<b>Why it matters.</b> With a gradient switched on, the Larmor frequency differs from place to place, so one RF pulse excites only the slice whose frequency it matches (Part 3).':
        '<b>왜 중요할까요?</b> Gradient를 켜면 Larmor frequency가 위치마다 달라집니다. 그래서 RF pulse 하나는 frequency가 맞는 slice만 excitation시킵니다(Part 3).',
    'The pulse is a 1 ms rectangular pulse with B₁ = 5.9 µT (250 Hz), a 90° pulse on resonance.':
        '여기서 쓴 pulse는 B₁ = 5.9 µT(250 Hz)인 1 ms rectangular pulse이며, on-resonance에서 90° pulse가 됩니다.',
    'Signal for each frequency difference':
        'Frequency 차이에 따른 signal',
    'Protons minus RF (Hz)':
        'Proton − RF (Hz)',
    'this pulse: {0}':
        '이 pulse: {0}',
    '<strong>Before the pulse</strong> M lies along B₀ in both frames.':
        '<strong>Pulse를 주기 전</strong>에는 두 frame 모두에서 M이 B₀ 방향을 향합니다.',
    '<strong>On resonance.</strong> In the room M spirals down; riding along it simply tips around B₁.':
        '<strong>On-resonance.</strong> 검사실에서 보면 M이 나선을 그리며 내려옵니다. 함께 돌면서 보면 B₁ 둘레로 기울어지기만 합니다.',
    '<strong>On resonance:</strong> M ends in the transverse plane. Full signal.':
        '<strong>On-resonance:</strong> M이 transverse plane에 도달합니다. Signal이 최대입니다.',
    '<strong>Off resonance.</strong> Part of B₀ is left over, so M turns around the tilted field B_eff instead of B₁.':
        '<strong>Off-resonance.</strong> B₀의 일부가 남아 M이 B₁이 아니라 기울어진 자기장 B_eff 둘레를 돕니다.',
    '<strong>Off resonance by {0} Hz:</strong> {1} of the maximum signal.':
        '<strong>Off-resonance {0} Hz:</strong> signal은 최댓값의 {1}입니다.',
    'laboratory frame, drag turns both':
        'laboratory frame, 끌면 함께 회전',
    'What if the next pulse comes before M has recovered?':
        'M이 회복하기 전에 다음 pulse가 오면 어떻게 될까요?',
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
    '<b>Balanced SSFP</b> keeps it and reuses it. Its signal depends on T2/T1, so fluid and blood are bright (cardiac cine). An α/2 pulse half a TR before the train avoids large oscillations. Shown on resonance; off resonance, dark bands appear.':
        '<b>Balanced SSFP</b>는 transverse magnetization을 없애지 않고 다시 씁니다. Signal이 T2/T1에 따라 정해지므로 체액과 혈액이 밝습니다(cardiac cine). Pulse train보다 TR의 절반만큼 앞서 α/2 pulse를 주면 signal이 크게 출렁이지 않습니다. 화면은 on-resonance일 때이며, off-resonance에서는 어두운 띠가 나타납니다.',
    'The number of pulses shown adjusts to how long the steady state takes to build up.':
        '화면에 나오는 pulse 수는 steady state에 이르는 데 걸리는 시간에 맞춰 달라집니다.',
    'M from pulse to pulse':
        'Pulse마다 변하는 M',
    'Signal after each pulse':
        '각 pulse 직후의 signal',
    'Steady state for each flip angle':
        'Flip angle에 따른 steady state',
    'Pulse number':
        'Pulse 번호',
    '<strong>Full magnetization</strong> before the first pulse.':
        '<strong>Magnetization이 온전한 상태.</strong> 첫 pulse를 주기 전입니다.',
    '<strong>Approach.</strong> Each pulse uses up part of M and T1 restores only a little before the next one.':
        '<strong>Steady state로 가는 중.</strong> Pulse마다 M의 일부를 쓰는데, 다음 pulse 전까지 T1 recovery로 채워지는 양은 적습니다.',
    '<strong>Steady state.</strong> What each pulse removes, relaxation now restores: signal {0}.':
        '<strong>Steady state.</strong> 이제 pulse가 없앤 만큼 relaxation이 다시 채웁니다. Signal은 {0}입니다.',
    'M enlarged ×{0}':
        'M을 {0}배 확대',
    'pulse {0} of {1}':
        'pulse {0} / {1}',
    'A gradient echo needs no 180° pulse, so the next pulse can follow after a few milliseconds. This interval is TR. It leaves M hardly any time to grow back along B₀ (T1, step 1). After many pulses, recovery and tipping balance out.':
        'Gradient echo에는 180° pulse가 없어 몇 ms 만에 다음 pulse를 줄 수 있습니다. 이 간격이 TR입니다. TR이 이렇게 짧으면 B₀ 방향의 M이 T1에 따라 회복할 시간이 거의 없습니다(1단계). Pulse를 여러 번 반복하면 M이 회복되는 양과 pulse로 줄어드는 양이 균형을 이룹니다.',
    '<b>Spoiled GRE</b> destroys leftover transverse magnetization before each pulse. Signal right after the pulse: sin α (1 − E₁)/(1 − E₁ cos α) with E₁ = e<sup>−TR/T1</sup>. It is T1-weighted (Part 2) when α is larger than the Ernst angle.':
        '<b>Spoiled GRE</b>는 pulse를 줄 때마다 그 직전에 남아 있던 transverse magnetization을 없앱니다. Pulse 직후의 signal은 sin α (1 − E₁)/(1 − E₁ cos α)이고, 여기서 E₁ = e<sup>−TR/T1</sup>입니다. α가 Ernst angle보다 크면 T1-weighted(Part 2)가 됩니다.'
}, [
    'Rotating frame',
    'Off resonance',
    '180° pulse',
    'T2: {0}',
    'Receive coil',
    '<span class="highlight">NMR</span> Signal',
    'B_eff',
    'Mz (ppm)',
    'RF pulse',
    'Flip angle α',
    'sin α = {0}',
    'Decay',
    'Free induction decay (FID)',
    'Echo',
    'Echo time TE',
    'Spin echo',
    'Gradient echo',
    'T2 decay',
    'T2* decay',
    'Pulse',
    'Resonance',
    'rotating frame',
    'Steady state',
    'Sequence',
    'Spoiled GRE (FLASH, SPGR, T1-FFE)',
    'Balanced SSFP (TrueFISP, FIESTA, bFFE)',
    'Steady-state signal <strong>{0}</strong> · Ernst angle <strong>{1}°</strong>',
    'Flip angle (°)',
    'Spoiled GRE',
    'Balanced SSFP',
    'Ernst {0}°'
]);
