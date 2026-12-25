/**
 * Korean text of Part 1. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 1: NMR Signal | MR Physics Simulation':
        'Part 1: NMR Signal | MR Physics 시뮬레이션',
    'From protons in a magnet to the brightness of a pixel':
        '자석 속 proton에서 pixel의 밝기까지',
    '<b>Why M grows slowly.</b> The balance shifts as protons exchange energy with their surroundings (T1 relaxation): M<sub>z</sub> = M₀(1 − e<sup>−t/T1</sup>). After one T1 it reaches 63%, after five T1 it is complete.':
        '<b>M이 천천히 커지는 이유.</b> Proton이 주변과 에너지를 주고받는 동안 방향의 분포가 서서히 바뀝니다(T1 relaxation). M<sub>z</sub> = M₀(1 − e<sup>−t/T1</sup>)이므로 T1만큼 지나면 63%에 이르고, T1의 다섯 배가 지나면 회복이 끝납니다.',
    '<b>Why a stronger magnet helps.</b> M₀ is proportional to B₀, so 3 T starts with twice the magnetization of 1.5 T.':
        '<b>강한 자석이 유리한 이유.</b> M₀는 B₀에 비례합니다. 그래서 3 T에서는 1.5 T의 두 배인 magnetization으로 시작합니다.',
    '<b>A common misconception.</b> Textbook drawings show protons locked either "up" or "down". In tissue they point in all directions and only their average leans toward B₀. That average, M, is all that MRI ever measures.':
        '<b>흔한 오해.</b> 교과서 그림에서는 proton이 "위"나 "아래"로만 고정되어 있습니다. 실제 조직에서는 proton이 모든 방향을 향하고, 그 평균만 B₀ 쪽으로 기울어 있습니다. 이 평균이 M이고, MRI가 측정하는 것은 오직 M뿐입니다.',
    '<b>About the picture.</b> The lean and the M arrow are enlarged about 100,000 times, and precession (64 million turns per second at 1.5 T) is slowed.':
        '<b>그림에 대하여.</b> 기울어진 정도와 M 화살표는 약 10만 배 확대했습니다. Precession은 1.5 T에서 초당 6,400만 바퀴이지만, 여기서는 느리게 보여 줍니다.',
    '<b>Resonance.</b> The RF pulse must match the precession (Larmor) frequency, f = 42.58 MHz/T × B₀: 63.9 MHz at 1.5 T. See the Resonance step for what happens otherwise.':
        '<b>Resonance.</b> RF pulse의 frequency는 precession frequency(Larmor frequency)와 맞아야 합니다. f = 42.58 MHz/T × B₀이므로 1.5 T에서는 63.9 MHz입니다. 맞지 않으면 어떻게 되는지는 Resonance 단계에서 확인해 보세요.',
    "<b>Induction.</b> A magnet that swings past a coil induces a voltage in it (Faraday's law). M tipped into the transverse plane does this 64 million times a second. That voltage is the MR signal.":
        '<b>Induction.</b> 자석이 coil 옆을 스쳐 지나가면 coil에 전압이 유도됩니다(Faraday 법칙). Transverse plane으로 기울어진 M은 1초에 6,400만 번 coil 옆을 지나갑니다. 이때 생기는 전압이 MR signal입니다.',
    '<b>Flip angle.</b> α = γB₁τ: a stronger or longer pulse tips M further. A 90° pulse of 1 ms needs only about 5.9 µT.':
        '<b>Flip angle.</b> α = γB₁τ이므로 pulse가 강하거나 길수록 M이 더 많이 기울어집니다. 1 ms 길이의 90° pulse에는 약 5.9 µT면 충분합니다.',
    '<b>About the picture.</b> A real 1 ms pulse holds about 64,000 turns; here there are four. The few turns drawn after it last under 0.2 µs, far too short for any decay to show. Decay is the next step.':
        '<b>그림에 대하여.</b> 실제 1 ms pulse 동안 M은 약 64,000바퀴를 돌지만, 여기서는 네 바퀴만 그렸습니다. Pulse 뒤에 그린 몇 바퀴는 실제로는 0.2 µs도 되지 않아 decay가 나타나기에는 너무 짧습니다. Decay는 다음 단계에서 다룹니다.',
    'Two causes of dephasing.':
        'Dephasing의 두 가지 원인.',
    '<b>T2:</b> random jostling between molecules. It cannot be undone; here it shortens every arrow.':
        '<b>T2:</b> 분자끼리 무작위로 부딪치면서 생깁니다. 되돌릴 수 없으며, 여기서는 모든 화살표가 짧아지는 것으로 나타냅니다.',
    '<b>T2′:</b> fixed field differences from the magnet, air, iron or calcium. The groups run at steady but different speeds; here they fan out.':
        '<b>T2′:</b> 자석, 공기, 철, 칼슘 때문에 생기는 고정된 자기장 차이입니다. 각 무리의 속도는 일정하지만 무리마다 서로 다릅니다. 여기서는 화살표가 부채처럼 벌어지는 것으로 나타냅니다.',
    'Together they give T2*: 1/T2* = 1/T2 + 1/T2′. The decaying signal is the <b>free induction decay (FID)</b>.':
        '둘을 합친 것이 T2*입니다: 1/T2* = 1/T2 + 1/T2′. 이렇게 줄어드는 signal을 <b>free induction decay (FID)</b>라고 합니다.',
    '<b>Turning frame.</b> The view turns with the average Larmor frequency, so an average group stands still. The thin curve is the received signal as an oscillation, drawn at a far lower frequency than the real one.':
        '<b>함께 도는 시점.</b> 화면이 평균 Larmor frequency로 함께 돌기 때문에 평균 속도의 무리는 멈춰 있는 것처럼 보입니다. 가는 곡선은 수신된 signal의 진동이며, 실제보다 훨씬 낮은 frequency로 그렸습니다.',
    'The spread is a Lorentzian line with half-width Δf, so 1/T2′ = 2πΔf.':
        'Frequency가 퍼진 모양은 half-width가 Δf인 Lorentzian line입니다. 따라서 1/T2′ = 2πΔf입니다.',
    'precesses faster':
        '빠른 precession',
    'average':
        '평균',
    'precesses slower':
        '느린 precession',
    '<b>Spin echo.</b> The 180° pulse mirrors the fan at TE/2. Whatever a group gained in the first half it loses in the second, so the echo height depends on T2 only: e<sup>−TE/T2</sup>.':
        '<b>Spin echo.</b> 180° pulse는 TE/2에서 벌어진 부채를 거울처럼 뒤집습니다. 각 무리가 전반에 얻은 phase를 후반에 그대로 잃으므로 echo의 높이는 T2로만 정해집니다: e<sup>−TE/T2</sup>.',
    '<b>Gradient echo.</b> There is no 180° pulse. A gradient dephases the groups on purpose and is then reversed. It undoes its own effect, but not the field differences, so the echo height follows T2*: e<sup>−TE/T2*</sup>.':
        '<b>Gradient echo.</b> 180° pulse가 없습니다. Gradient로 무리를 일부러 dephasing시킨 다음 gradient의 방향을 뒤집습니다. 이렇게 하면 gradient가 만든 효과는 없어지지만 자기장 차이의 효과는 남습니다. 그래서 echo의 높이는 T2*를 따릅니다: e<sup>−TE/T2*</sup>.',
    '<b>In the clinic.</b> That is why blood products, calcium and tissue next to air are dark on gradient echo, T2* and SWI images, but much less so on spin echo.':
        '<b>임상 영상.</b> 이런 이유로 혈액 산물, 칼슘, 공기와 맞닿은 조직이 gradient echo, T2*, SWI 영상에서 어둡게 보입니다. Spin echo에서는 훨씬 덜 어둡습니다.',
    'For clarity the spin-echo side leaves out its readout gradient, so only the field differences are visible.':
        '이해하기 쉽도록 spin echo 쪽에는 readout gradient를 넣지 않았습니다. 그래서 자기장 차이의 효과만 보입니다.',
    '<b>Short TR</b> keeps slow tissues from recovering, so T1 differences show: CSF is dark. <b>Long TE</b> lets fast-decaying tissues fade, so T2 differences show: CSF is bright.':
        '<b>TR이 짧으면</b> 느린 조직이 미처 회복하지 못해 T1 차이가 드러납니다. 이때 CSF는 어둡습니다. <b>TE가 길면</b> decay가 빠른 조직의 signal이 먼저 사라져 T2 차이가 드러납니다. 이때 CSF는 밝습니다.',
    '<b>Long TR with short TE</b> removes most of both, leaving proton density.':
        '<b>TR이 길고 TE가 짧으면</b> 두 차이가 대부분 없어지고 proton density가 남습니다.',
    'The brain is computed from S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup> with T1/T2 of 600/80 ms for white matter and 4500/2200 ms for CSF (1.5 T).':
        '뇌 영상은 S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup> 식으로 계산했습니다. T1/T2는 white matter 600/80 ms, CSF 4500/2200 ms입니다(1.5 T).',
    '<b>Spoiled GRE</b> destroys leftover transverse magnetization before each pulse. Signal: sin α (1 − E₁)/(1 − E₁ cos α) with E₁ = e<sup>−TR/T1</sup>. It is T1-weighted when α is larger than the Ernst angle.':
        '<b>Spoiled GRE</b>는 pulse를 줄 때마다 그 직전에 남아 있던 transverse magnetization을 없앱니다. Signal은 sin α (1 − E₁)/(1 − E₁ cos α)이고, 여기서 E₁ = e<sup>−TR/T1</sup>입니다. α가 Ernst angle보다 크면 T1-weighted가 됩니다.',
    '<b>Balanced SSFP</b> keeps it and reuses it. Its signal depends on T2/T1, so fluid and blood are bright (cardiac cine). An α/2 pulse half a TR before the train avoids large oscillations. Shown on resonance; off resonance, dark bands appear.':
        '<b>Balanced SSFP</b>는 transverse magnetization을 없애지 않고 다시 씁니다. Signal이 T2/T1에 따라 정해지므로 체액과 혈액이 밝습니다(cardiac cine). Pulse train보다 TR의 절반만큼 앞서 α/2 pulse를 주면 signal이 크게 출렁이지 않습니다. 화면은 on-resonance일 때이며, off-resonance에서는 어두운 띠가 나타납니다.',
    'The number of pulses shown adjusts to how long the steady state takes to build up.':
        '화면에 나오는 pulse 수는 steady state에 이르는 데 걸리는 시간에 맞춰 달라집니다.',
    '<b>Rotating frame.</b> Seen from a frame that turns with the RF, B₁ stands still. On resonance B₀ drops out completely and M simply turns around B₁.':
        '<b>Rotating frame.</b> RF와 함께 도는 frame에서 보면 B₁은 멈춰 있습니다. On-resonance에서는 B₀의 효과가 완전히 사라지고, M은 B₁ 둘레를 돌기만 합니다.',
    '<b>Off resonance</b> part of B₀ remains, so M turns around the tilted field B_eff instead. The further off resonance, the less M leaves the direction of B₀.':
        '<b>Off-resonance</b>에서는 B₀의 일부가 남습니다. 그래서 M은 B₁이 아니라 기울어진 자기장 B_eff 둘레를 돕니다. Frequency 차이가 클수록 M은 B₀ 방향에서 덜 벗어납니다.',
    '<b>Why it matters.</b> With a gradient switched on, the Larmor frequency differs from place to place, so one RF pulse excites only the slice whose frequency it matches (Part 3).':
        '<b>왜 중요할까요?</b> Gradient를 켜면 Larmor frequency가 위치마다 달라집니다. 그래서 RF pulse 하나는 frequency가 맞는 slice만 excitation시킵니다(Part 3).',
    'The pulse is a 1 ms rectangular pulse with B₁ = 5.9 µT (250 Hz), a 90° pulse on resonance.':
        '여기서 쓴 pulse는 B₁ = 5.9 µT(250 Hz)인 1 ms rectangular pulse이며, on-resonance에서 90° pulse가 됩니다.',
    'Magnet':
        '자석',
    'Why put the patient in a magnet?':
        '환자를 왜 자석 안에 넣을까요?',
    'Each hydrogen proton is a tiny magnet. Without a field they point every way and cancel out. Switch the field on and watch the sum, M.':
        '수소 proton 하나하나는 아주 작은 자석입니다. 자기장이 없으면 제각각의 방향을 향해 서로 상쇄됩니다. 자기장을 켜고 그 합인 M을 지켜보세요.',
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
    'Protons and their sum M':
        'Proton과 그 합 M',
    'drag to rotate':
        '끌어서 회전',
    'Net magnetization along B₀':
        'B₀ 방향의 net magnetization',
    'Time in the magnet (ms)':
        '자석에 들어간 후 시간 (ms)',
    '<strong>No field.</strong> The protons point every way, so they cancel: M = 0.':
        '<strong>자기장이 없는 상태.</strong> Proton이 제각각의 방향을 향해 서로 상쇄되므로 M = 0입니다.',
    '<strong>Field on.</strong> Every proton starts to precess around B₀. The sum is still almost zero.':
        '<strong>자기장을 켠 직후.</strong> 모든 proton이 B₀ 둘레로 precession을 시작합니다. 합은 아직 거의 0입니다.',
    '<strong>T1 relaxation.</strong> Slightly more protons lean toward B₀, so M grows along it.':
        '<strong>T1 relaxation.</strong> B₀ 쪽으로 기운 proton이 조금 더 많아지면서 M이 B₀ 방향으로 커집니다.',
    '<strong>Equilibrium.</strong> The surplus is only {0} per million, yet 1 mL of water holds about 7 × 10²² protons. M is now big enough to use.':
        '<strong>Equilibrium.</strong> B₀ 쪽을 향한 proton은 100만 개당 {0}개 더 많을 뿐이지만, 물 1 mL에 proton이 약 7 × 10²²개나 있어 M이 쓸 수 있을 만큼 커집니다.',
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
    'RF pulse on (receiver off)':
        'RF pulse 켜짐 (receiver 꺼짐)',
    'Coil voltage':
        'Coil 전압',
    '<strong>M is still.</strong> A steady magnet induces no voltage, so there is no signal.':
        '<strong>M이 멈춰 있는 상태.</strong> 가만히 있는 자석은 전압을 유도하지 않으므로 signal이 없습니다.',
    '<strong>RF on.</strong> B₁ turns at the same speed as M and tips it a little further each turn: now {0}°.':
        '<strong>RF를 켠 상태.</strong> B₁이 M과 같은 속도로 돌면서 한 바퀴마다 M을 조금씩 더 기울입니다. 지금은 {0}°입니다.',
    '<strong>180°: no signal.</strong> M points against B₀, so nothing sweeps past the coil.':
        '<strong>180°: signal 없음.</strong> M이 B₀의 반대 방향을 향하므로 coil 옆을 지나가는 성분이 없습니다.',
    '<strong>RF off: this is the MR signal.</strong> The transverse part of M ({0}) sweeps past the coil and induces a voltage.':
        '<strong>RF를 끈 상태: 이것이 MR signal입니다.</strong> M의 transverse 성분({0})이 coil 옆을 지나가면서 전압을 유도합니다.',
    'Why does the signal fade so fast?':
        'Signal은 왜 이렇게 빨리 사라질까요?',
    'Look down along B₀ and turn along with the average proton. Each arrow is a group of protons that shares one local field, so one speed.':
        'B₀ 축을 위에서 내려다보면서 평균 속도의 proton과 함께 돈다고 생각해 보세요. 화살표 하나는 같은 국소 자기장을 받아 같은 속도로 도는 proton 무리입니다.',
    'After a 90° pulse the protons keep precessing. Why is the signal gone within tens of milliseconds?':
        '90° pulse가 끝나도 proton은 계속 precession합니다. 그런데 signal은 왜 수십 ms 만에 사라질까요?',
    'M has already returned along B₀ (T1)':
        'M이 이미 B₀ 방향으로 돌아갔다 (T1)',
    'The groups fall out of step and cancel':
        'Proton 무리끼리 phase가 어긋나 상쇄된다',
    'The coil is switched off':
        'Coil이 꺼졌다',
    'The arrows are nearly as long as before, but they point in different directions, so their sum shrinks. T1 recovery is far slower.':
        '화살표의 길이는 처음과 거의 같지만 방향이 서로 달라서 합이 작아집니다. T1 recovery는 이보다 훨씬 느립니다.',
    'Tip M by 90°':
        'M을 90° 기울이기',
    'Field unevenness':
        '자기장 불균일',
    'T2 = <strong>{0} ms</strong>, the signal fades with T2* = <strong>{1}</strong>':
        'T2 = <strong>{0} ms</strong>, signal은 T2* = <strong>{1}</strong>에 따라 줄어듭니다',
    'Tissue T2':
        '조직의 T2',
    'Looking down along B₀':
        'B₀ 축을 위에서 내려다본 모습',
    'turning with the average proton':
        '평균 속도의 proton과 함께 회전',
    'Sum = {0}':
        '합 = {0}',
    'Time after the 90° pulse (ms)':
        '90° pulse 후 시간 (ms)',
    'Received signal':
        '수신된 signal',
    'Size of the sum (T2*)':
        '합의 크기 (T2*)',
    'T2 alone (perfect field)':
        'T2만 있을 때 (균일한 자기장)',
    '<strong>Right after the pulse</strong> all groups point the same way: full signal.':
        '<strong>Pulse 직후</strong>에는 모든 무리가 같은 방향을 향합니다. Signal이 최대입니다.',
    '<strong>Perfect field.</strong> No fanning out; only T2 shrinks the arrows.':
        '<strong>균일한 자기장.</strong> 화살표가 벌어지지 않고, T2 때문에 짧아지기만 합니다.',
    '<strong>Fanning out.</strong> Faster groups pull ahead, slower ones fall behind. The arrows start to cancel.':
        '<strong>벌어지는 중.</strong> 빠른 무리는 앞서가고 느린 무리는 뒤처집니다. 화살표가 서로 상쇄되기 시작합니다.',
    '<strong>Out of step.</strong> The arrows still have {0} of their length, but their sum is down to {1}.':
        '<strong>Phase가 어긋난 상태.</strong> 화살표의 길이는 아직 처음의 {0}이지만, 합은 {1}까지 줄었습니다.',
    'Can we get the lost signal back?':
        '사라진 signal을 되찾을 수 있을까요?',
    'Fixed field differences dephase the groups in an orderly way, so that part can be reversed. Compare two ways to make an echo.':
        '고정된 자기장 차이는 무리를 규칙적으로 dephasing시키므로 그 부분은 되돌릴 수 있습니다. Echo를 만드는 두 가지 방법을 비교해 보세요.',
    'Some groups run ahead, others lag. How do you bring them back in step?':
        '어떤 무리는 앞서가고 어떤 무리는 뒤처집니다. 어떻게 하면 phase를 다시 맞출 수 있을까요?',
    'Wait until they meet again':
        '다시 만날 때까지 기다린다',
    'Flip the fan over with a 180° pulse, so the leaders are now behind':
        '180° pulse로 부채를 뒤집어 앞서가던 무리를 뒤로 보낸다',
    'Send a stronger 90° pulse':
        '더 강한 90° pulse를 준다',
    'After the flip the fast groups start from behind and catch up exactly at TE. Without a 180° pulse (gradient echo) the field differences are never undone.':
        '뒤집고 나면 빠른 무리가 뒤에서 출발해 TE가 되는 순간 정확히 따라잡습니다. 180° pulse가 없는 gradient echo에서는 자기장 차이의 효과가 끝까지 남습니다.',
    'Make the echoes':
        'Echo 만들기',
    'At TE: spin echo <strong>{0}</strong>, gradient echo <strong>{1}</strong>':
        'TE에서 spin echo <strong>{0}</strong>, gradient echo <strong>{1}</strong>',
    '90° then 180°':
        '90° 다음 180°',
    'gradient reversed, no 180°':
        'gradient 반전, 180° 없음',
    'Signal of both sequences':
        '두 sequence의 signal',
    'TE/2: 180° | gradient flips':
        'TE/2: 180° | gradient 반전',
    '<strong>Right after the 90° pulse</strong> both have full signal.':
        '<strong>90° pulse 직후</strong>에는 둘 다 signal이 최대입니다.',
    '<strong>Both fan out.</strong> Spin echo: field differences alone. Gradient echo: a gradient adds extra spread on purpose.':
        '<strong>둘 다 벌어지는 중.</strong> Spin echo에서는 자기장 차이만으로 벌어집니다. Gradient echo에서는 gradient로 일부러 더 벌립니다.',
    '<strong>TE/2.</strong> Spin echo: the 180° pulse turns the fan over, so the leaders are now behind. Gradient echo: the gradient is reversed instead.':
        '<strong>TE/2.</strong> Spin echo에서는 180° pulse가 부채를 뒤집어 앞서가던 무리가 뒤에 놓입니다. Gradient echo에서는 그 대신 gradient의 방향을 뒤집습니다.',
    '<strong>Coming back.</strong> Spin echo: the fast groups catch up. Gradient echo: only the gradient spread is undone.':
        '<strong>다시 모이는 중.</strong> Spin echo에서는 빠른 무리가 따라잡습니다. Gradient echo에서는 gradient로 벌어진 만큼만 되돌아옵니다.',
    '<strong>Echo.</strong> The spin echo recovers to the T2 curve ({0}); the gradient echo only reaches the T2* curve ({1}).':
        '<strong>Echo.</strong> Spin echo는 T2 곡선까지 회복합니다({0}). Gradient echo는 T2* 곡선까지만 올라옵니다({1}).',
    '<strong>After TE</strong> both dephase again. The scanner reads the signal in a window centred on TE.':
        '<strong>TE가 지나면</strong> 둘 다 다시 dephasing됩니다. 스캐너는 TE를 중심으로 한 구간에서 signal을 읽습니다.',
    'Brightness':
        '밝기',
    'So what does this mean for the image?':
        '그렇다면 영상에서는 어떻게 나타날까요?',
    'Tissues differ in T1 and T2. The time between pulses (TR) and the echo time (TE) decide which difference you see.':
        '조직마다 T1과 T2가 다릅니다. Pulse 사이의 시간(TR)과 echo time(TE)에 따라 어떤 차이가 보일지 정해집니다.',
    'CSF recovers slowly (long T1) and fades slowly (long T2). How does it look with a long TR and a long TE?':
        'CSF는 회복도 느리고(긴 T1) decay도 느립니다(긴 T2). TR과 TE가 모두 길면 어떻게 보일까요?',
    'Dark':
        '어둡다',
    'Bright':
        '밝다',
    'The same as white matter':
        'White matter와 같다',
    'The long TR gives CSF time to recover, and at a long TE it is the tissue that has faded least. This is a T2-weighted image.':
        'TR이 길면 CSF가 회복할 시간이 있습니다. TE가 길 때 signal이 가장 적게 줄어드는 조직도 CSF입니다. 이것이 T2-weighted 영상입니다.',
    'Spin-echo image':
        'Spin echo 영상',
    '1. Between pulses: T1 recovery':
        '1. Pulse 사이: T1 recovery',
    '2. After the pulse: T2 decay':
        '2. Pulse 이후: T2 decay',
    'Continue: Part 2, Contrast →':
        '이어서: Part 2, Contrast →',
    'Time since the last pulse (ms)':
        '직전 pulse 후 시간 (ms)',
    'Recovered Mz':
        '회복된 Mz',
    '<strong>CSF is brighter than white matter.</strong> CSF has recovered to {0} within TR and hardly fades until TE, while white matter fades fast.':
        '<strong>CSF가 white matter보다 밝습니다.</strong> CSF는 TR 동안 {0}까지 회복했고 TE까지 거의 줄지 않습니다. White matter는 빠르게 줄어듭니다.',
    '<strong>White matter is brighter than CSF.</strong> Within TR white matter has recovered to {0}, but CSF only to {1}.':
        '<strong>White matter가 CSF보다 밝습니다.</strong> TR 동안 white matter는 {0}까지 회복했지만 CSF는 {1}까지만 회복했습니다.',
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
    'M from pulse to pulse':
        'Pulse마다 변하는 M',
    'Signal after each pulse':
        '각 pulse 직후의 signal',
    'Steady state for each flip angle':
        'Flip angle에 따른 steady state',
    'Pulse number':
        'Pulse 번호',
    'now':
        '현재',
    'pulse {0} of {1}':
        'pulse {0} / {1}',
    '<strong>Full magnetization</strong> before the first pulse.':
        '<strong>Magnetization이 온전한 상태.</strong> 첫 pulse를 주기 전입니다.',
    '<strong>Approach.</strong> Each pulse uses up part of M and T1 restores only a little before the next one.':
        '<strong>Steady state로 가는 중.</strong> Pulse마다 M의 일부를 쓰는데, 다음 pulse 전까지 T1 recovery로 채워지는 양은 적습니다.',
    '<strong>Steady state.</strong> What each pulse removes, relaxation now restores: signal {0}.':
        '<strong>Steady state.</strong> 이제 pulse가 없앤 만큼 relaxation이 다시 채웁니다. Signal은 {0}입니다.',
    'Why must the RF match the Larmor frequency?':
        'RF를 왜 Larmor frequency에 맞춰야 할까요?',
    'The same 1 ms pulse, seen twice: standing in the room, and riding along with the RF. Riding along, precession disappears and the pulse becomes simple.':
        '같은 1 ms pulse를 두 시점에서 봅니다. 하나는 검사실에 서서, 다른 하나는 RF와 함께 돌면서 보는 시점입니다. 함께 돌면 precession이 사라져 pulse의 작용이 단순해집니다.',
    'The RF is 1000 Hz off. What does the "90°" pulse do to M?':
        'RF frequency가 1000 Hz 어긋나 있습니다. 이때 "90°" pulse를 주면 M은 어떻게 될까요?',
    'It still tips M by 90°':
        '그래도 90° 기울어진다',
    'It barely tips M':
        '거의 기울어지지 않는다',
    'It tips M by 180°':
        '180° 기울어진다',
    'Off resonance M circles around the tilted effective field and ends up close to where it started. Slice selection uses exactly this effect.':
        'Off-resonance에서는 M이 기울어진 effective field 둘레를 돌다가 결국 처음 위치 가까이로 돌아옵니다. Slice selection은 바로 이 효과를 이용합니다.',
    'RF error (off resonance)':
        'RF 오차 (off-resonance)',
    'Signal after the pulse: <strong>{0}</strong> of the maximum':
        'Pulse 직후 signal: 최댓값의 <strong>{0}</strong>',
    'Standing in the room':
        '검사실에 서서 본 모습',
    'Riding along with the RF':
        'RF와 함께 돌면서 본 모습',
    'Signal for each RF error':
        'RF 오차에 따른 signal',
    'RF error (Hz)':
        'RF 오차 (Hz)',
    'Signal after the pulse':
        'Pulse 직후 signal',
    'this pulse: {0}':
        '이 pulse: {0}',
    '<strong>Before the pulse</strong> M lies along B₀ in both frames.':
        '<strong>Pulse를 주기 전</strong>에는 두 frame 모두에서 M이 B₀ 방향을 향합니다.',
    '<strong>On resonance.</strong> In the room M spirals down; riding along it simply tips around B₁.':
        '<strong>On-resonance.</strong> 검사실에서 보면 M이 나선을 그리며 내려옵니다. 함께 돌면서 보면 B₁ 둘레로 기울어지기만 합니다.',
    '<strong>On resonance:</strong> M ends in the transverse plane. Full signal.':
        '<strong>On-resonance:</strong> M이 transverse plane에 도달합니다. Signal이 최대입니다.',
    '<strong>Off resonance.</strong> M turns around the tilted field B_eff instead of B₁.':
        '<strong>Off-resonance.</strong> M이 B₁이 아니라 기울어진 자기장 B_eff 둘레를 돕니다.',
    '<strong>Off resonance by {0} Hz:</strong> {1} of the maximum signal.':
        '<strong>Off-resonance {0} Hz:</strong> signal은 최댓값의 {1}입니다.',
    '<strong>Perfect field.</strong> Spin echo: there is nothing to refocus. Gradient echo: the gradient spreads the arrows and then brings them all back.':
        '<strong>균일한 자기장.</strong> Spin echo에는 refocusing할 것이 없습니다. Gradient echo에서는 gradient가 화살표를 벌렸다가 모두 되돌립니다.',
    '<strong>Echo.</strong> Without field differences both echoes reach the T2 curve.':
        '<strong>Echo.</strong> 자기장 차이가 없으면 두 echo 모두 T2 곡선까지 올라옵니다.',
    '<strong>After TE</strong> only the gradient echo dephases again; the spin echo just keeps fading with T2.':
        '<strong>TE가 지나면</strong> gradient echo만 다시 dephasing됩니다. Spin echo는 T2에 따라 줄어들기만 합니다.'
}, [
    '<span class="highlight">NMR</span> Signal',
    'Receive coil',
    'sin α = 1.00',
    'B_eff',
    'Mz (ppm)',
    'M₀ = {0} ppm',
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
    'Ernst {0}°',
    'Resonance',
    'laboratory frame',
    'rotating frame',
    'sin α = {0}'
]);
