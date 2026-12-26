/**
 * Korean text of Part 2.6. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2.6: Perfusion | MR Physics Simulation':
        'Part 2.6: Perfusion | MR Physics 시뮬레이션',
    'How much blood reaches the tissue, and when':
        '조직에 혈액이 얼마나, 언제 도달하는가',
    'Grey matter':
        'Gray matter',
    'grey matter':
        'gray matter',

    // Step 1: first pass
    'How much blood does this lesion hold?':
        '이 lesion에는 혈액이 얼마나 들어 있을까요?',
    'A fast injection sends the agent through the brain as a bolus. For a few seconds the vessels are packed with it, and the intact barrier keeps it there (2.3, step 2). A gradient echo (Part 1, step 6) takes image after image.':
        '조영제를 빠르게 주사하면 bolus가 되어 뇌를 지나갑니다. 몇 초 동안 혈관은 조영제로 가득 차고, barrier가 온전하므로 조영제는 혈관 안에만 머뭅니다(2.3, 2단계). 그동안 gradient echo(Part 1, 6단계)로 영상을 계속 얻습니다.',
    'The agent stays in the vessels. What does the brain do on a T2*-weighted image?':
        '조영제는 혈관 안에만 있습니다. T2*-weighted 영상에서 뇌는 어떻게 될까요?',
    'Nothing: no agent is in the tissue':
        '변화 없음: 조직에는 조영제가 없다',
    'It gets brighter, as after contrast on T1':
        'T1 조영증강 영상처럼 밝아진다',
    'It gets darker for some seconds':
        '몇 초 동안 어두워진다',
    'The dense agent disturbs the field around each vessel, as a bleed does (2.1, step 5). The water there loses step. The cortex loses about a quarter of its signal, although only 4% of it is blood.':
        '진한 조영제는 출혈처럼 혈관 주변의 자기장을 흐트러뜨립니다(2.1, 5단계). 그곳에 있는 물의 phase가 어긋납니다. Cortex에서 혈액은 4%뿐인데도 signal은 약 4분의 1이 사라집니다.',
    'Follow the bolus':
        'Bolus 따라가기',
    'Blood volume of the lesion':
        'Lesion의 혈액량',
    'Vessels cut across':
        '혈관의 단면',
    'enlarged, from the side, B₀ up':
        '옆에서 본 확대 그림, B₀는 위쪽',
    'T2*-weighted image':
        'T2*-weighted 영상',
    'same moment':
        '같은 순간',
    'Agent in the tissue':
        '조직의 조영제',
    'calculated from the signal':
        'signal에서 계산',
    '{0}: {1}% blood':
        '{0}: 혈액 {1}%',
    'agent':
        '조영제',
    'arrow = phase at TE':
        '화살표 = TE에서의 phase',
    'slower':
        '느림',
    'faster':
        '빠름',
    'Time after the injection (s)':
        '주사 후 시간 (s)',
    'Time (s)':
        '시간 (s)',
    '% of the first image':
        '첫 영상 대비 %',
    'Rise of 1/T2* (1/s)':
        '1/T2* 증가 (1/s)',
    'area ratio: {0}':
        '면적비: {0}',
    '<strong>Before the agent arrives.</strong> The field in the tissue is even. All water precesses at the same speed, and all arrows point the same way.':
        '<strong>조영제 도착 전.</strong> 조직의 자기장은 균일합니다. 모든 물이 같은 속도로 precession하고, 화살표는 모두 같은 방향을 가리킵니다.',
    '<strong>On the way.</strong> The agent has not reached the brain yet.':
        '<strong>오는 중.</strong> 조영제가 아직 뇌에 도착하지 않았습니다.',
    '<strong>The bolus arrives.</strong> Next to each vessel the water precesses faster or slower. The arrows fan out within TE, and the signal drops.':
        '<strong>Bolus 도착.</strong> 혈관 옆의 물은 더 빠르게 또는 더 느리게 precession합니다. TE 동안 화살표가 벌어지고 signal이 떨어집니다.',
    '<strong>Darkest moment.</strong> The more blood in the tissue, the deeper the drop. An intact barrier does not prevent it: normal brain darkens too.':
        '<strong>가장 어두운 순간.</strong> 조직에 혈액이 많을수록 signal이 더 많이 떨어집니다. Barrier가 온전해도 마찬가지여서 정상 뇌도 어두워집니다.',
    '<strong>The bolus leaves.</strong> The signal recovers, but not completely: diluted agent comes round with the blood again.':
        '<strong>Bolus가 빠져나갑니다.</strong> Signal이 회복되지만 완전하지는 않습니다. 묽어진 조영제가 혈액과 함께 다시 돌아오기 때문입니다.',
    '<strong>The area</strong> under each agent curve is proportional to blood volume. Its ratio to white matter is the relative blood volume (rCBV).':
        '<strong>곡선 아래 면적.</strong> 조영제 곡선의 면적은 혈액량에 비례합니다. White matter에 대한 면적의 비율이 상대적 혈액량인 rCBV입니다.',
    '<b>From signal to agent.</b> The more agent is in the tissue, the faster T2* takes the signal away: 1/T2* rises by −ln(S/S₀)/TE. This rise, written ΔR2*, is proportional to the amount of agent. Its area over time gives the cerebral blood volume (CBV). The method is called dynamic susceptibility contrast (DSC) perfusion. It uses a gradient echo. With a spin echo, whose 180° pulse undoes most of this signal loss, it needs more agent and shows mainly the smallest vessels.':
        '<b>Signal에서 조영제의 양으로.</b> 조직에 조영제가 많을수록 T2* decay가 빨라져서 1/T2*이 −ln(S/S₀)/TE만큼 커집니다. 이 증가량을 ΔR2*라고 쓰며, 조영제의 양에 비례합니다. 시간에 따른 ΔR2* 곡선의 면적에서 뇌혈액량(cerebral blood volume, CBV)을 구합니다. 이 방법이 dynamic susceptibility contrast(DSC) perfusion입니다. DSC에는 gradient echo를 씁니다. Spin echo는 180° pulse가 이 signal 감소를 대부분 되돌리므로 조영제가 더 많이 필요하고 주로 가장 가는 혈관을 보여 줍니다.',
    '<b>Timing.</b> The curve also shows when the blood comes and how long it stays. The mean transit time (MTT) is the average time that the blood spends in the tissue. It is the blood volume divided by the cerebral blood flow (CBF): MTT = CBV ÷ CBF. T<sub>max</sub> shows how late the bolus reaches the tissue compared with a large artery. In acute stroke, tissue with a T<sub>max</sub> above 6 s is usually taken as critically underperfused.':
        '<b>시간 정보.</b> 곡선에서는 혈액이 언제 오고 얼마나 머무는지도 알 수 있습니다. Mean transit time(MTT)은 혈액이 조직에 머무는 평균 시간이며, 뇌혈액량을 뇌혈류량(cerebral blood flow, CBF)으로 나눈 값입니다(MTT = CBV ÷ CBF). T<sub>max</sub>는 bolus가 큰 동맥에 비해 조직에 얼마나 늦게 도착하는지를 나타냅니다. 급성 뇌졸중에서는 보통 T<sub>max</sub>가 6초를 넘는 조직을 혈류가 위험할 만큼 줄어든 곳으로 봅니다.',
    '<b>What rCBV is used for.</b> A ratio to normal white matter is easier to compare than an absolute value. High-grade gliomas often have a raised rCBV. After radiotherapy a raised rCBV speaks for recurrent tumour, a low one for radiation necrosis. It also helps to choose the place for a biopsy.':
        '<b>rCBV의 쓰임.</b> 절댓값보다 정상 white matter에 대한 비율이 비교하기 쉽습니다. High-grade glioma는 rCBV가 높은 경우가 많습니다. 방사선 치료 후에 rCBV가 높으면 recurrent tumor를, 낮으면 radiation necrosis를 시사합니다. Biopsy 위치를 정하는 데에도 도움이 됩니다.',
    '<b>If the barrier leaks</b> during the first pass, agent enters the tissue. It shortens T1 there, the signal rises, and the rCBV comes out too low. If its T2* effect is stronger, the rCBV comes out too high. A small dose given beforehand (preload) or a low flip angle, together with a leakage correction in the software, reduces the error.':
        '<b>First pass 동안 barrier가 새면</b> 조영제가 조직으로 들어갑니다. 조직의 T1이 짧아져 signal이 커지면 rCBV가 실제보다 낮게 나옵니다. T2* 효과가 더 크면 반대로 높게 나옵니다. 조영제를 미리 조금 주사하거나(preload) flip angle을 낮추고, 소프트웨어로 leakage correction을 적용해 오차를 줄입니다.',
    '<b>About the model.</b> Gradient echo, TR 1500 ms, TE 40 ms, 60°, 1.5 T. Blood fills 4% of the cortex and 2% of white matter and spends 4.5 s in the capillaries. The curve in the blood is a published average for 0.1 mmol/kg. The signals hold for vessels in all directions without diffusion of the water. The squares show vessels at right angles to B₀, where the effect is strongest; each fills 1% of the square. T1, T2 and blood volume of the lesion are typical values, not measurements. Real images are read out with EPI (2.4, step 2): they are coarser and distorted near air and bone, and the fat of the scalp is suppressed.':
        '<b>모델에 대하여.</b> Gradient echo, TR 1500 ms, TE 40 ms, 60°, 1.5 T입니다. 혈액은 cortex의 4%, white matter의 2%를 차지하고 모세혈관에 4.5 s 머뭅니다. 혈액 속 조영제 곡선은 0.1 mmol/kg를 주사했을 때의 발표된 평균값입니다. Signal은 혈관이 모든 방향으로 뻗어 있고 물의 diffusion이 없다고 보고 계산했습니다. 네모 안의 그림은 효과가 가장 큰, B₀에 수직인 혈관이며 혈관 하나가 네모의 1%를 차지합니다. Lesion의 T1, T2와 혈액량은 측정값이 아니라 대표적인 값입니다. 실제 영상은 EPI(2.4, 2단계)로 얻으므로 더 거칠고 공기와 뼈 근처가 왜곡되며, 두피의 fat은 suppression되어 보이지 않습니다.',

    // Step 2: spin labelling
    'Spin labelling':
        'Spin labeling',
    'Can blood be its own contrast agent?':
        '혈액 자체가 조영제가 될 수 있을까요?',
    'RF in the neck inverts M of the blood that passes (2.2). This blood is the tracer, without an injection. Two seconds later it has reached the brain, and an image is taken. A second image is taken without labelling.':
        '목을 지나는 혈액의 M을 RF로 뒤집습니다(2.2). 주사하는 조영제 대신 이 혈액이 tracer가 됩니다. 2초 뒤 혈액이 뇌에 도착하면 영상을 얻습니다. Labeling하지 않은 영상도 하나 더 얻습니다.',
    'How large is the difference between the two images in grey matter?':
        'Gray matter에서 두 영상의 차이는 얼마나 될까요?',
    'About half of the signal':
        'Signal의 절반 정도',
    'About 10%':
        '10% 정도',
    'Less than 1%':
        '1% 미만',
    'During the labelling only about 2 ml of blood reach 100 g of tissue, and T1 removes part of the label on the way. The two images look the same. They must be subtracted, and averaged many times.':
        'Labeling하는 동안 조직 100 g에 도달하는 혈액은 약 2 ml뿐이고, 오는 길에 T1 때문에 label도 일부 사라집니다. 두 영상은 똑같아 보입니다. 그래서 두 영상을 빼고, 여러 번 반복해 평균해야 합니다.',
    'Label the blood':
        'Labeling 시작',
    'Blood flow in region A':
        'A 영역의 혈류량',
    'Field strength':
        '자기장 세기',
    '{0} T (T1 of blood {1} ms)':
        '{0} T (혈액의 T1 {1} ms)',
    'Labelling duration':
        'Labeling 시간',
    'From the neck to the brain':
        '목에서 뇌까지',
    'arrow = M, up = along B₀':
        '화살표 = M, 위 = B₀ 방향',
    'If the image were taken now':
        '지금 영상을 얻는다면',
    'Control: the blood is not inverted':
        'Control: 혈액을 inversion하지 않음',
    'Label: RF inverts the blood in the neck':
        'Label: 목에서 RF로 혈액을 inversion',
    'neck':
        '목',
    'brain':
        '뇌',
    'blood flow':
        '혈류',
    '{0} less':
        '{0} 감소',
    'minus label':
        '− Label',
    'Difference':
        '차이',
    'Difference, 100 times brighter':
        '차이, 100배 밝게',
    'Control − label in grey matter':
        'Gray matter의 control − label',
    'Normal':
        '정상',
    'Region A':
        'A 영역',
    'Time since labelling began (s)':
        'Labeling 시작 후 시간 (s)',
    '% of the signal':
        'Signal 대비 %',
    'labelling':
        'labeling',
    'post-labelling delay':
        'post-labeling delay',
    '<strong>Before labelling.</strong> M of all blood points along B₀. The two images are equal, so the difference is empty.':
        '<strong>Labeling 전.</strong> 모든 혈액의 M이 B₀ 방향을 가리킵니다. 두 영상이 같으므로 차이 영상에는 아무것도 없습니다.',
    '<strong>Labelling.</strong> Blood that passes the neck is inverted. On the way to the brain T1 turns M back, so the label (magenta) fades.':
        '<strong>Labeling.</strong> 목을 지나는 혈액이 inversion됩니다. 뇌로 가는 동안 T1에 따라 M이 되돌아오므로 label(자홍색)이 옅어집니다.',
    '<strong>The label arrives.</strong> The large arteries are brightest, because they are full of labelled blood.':
        '<strong>Label 도착.</strong> 큰 동맥이 labeling된 혈액으로 가득 차서 가장 밝습니다.',
    '<strong>Post-labelling delay.</strong> Labelling is over. The label leaves the arteries and collects in the tissue.':
        '<strong>Post-labeling delay.</strong> Labeling이 끝났습니다. Label이 동맥을 떠나 조직에 모입니다.',
    '<strong>The image is taken.</strong> The labelled blood lowers the signal of normal grey matter by only {0}. The difference is a map of the blood flow.':
        '<strong>영상 획득.</strong> Labeling된 혈액 때문에 정상 gray matter의 signal은 {0}만 낮아집니다. 차이 영상은 곧 혈류량 지도입니다.',
    '<b>What is measured.</b> The method is called arterial spin labelling (ASL). The difference is proportional to the blood that has flowed into the tissue. With the T1 of blood and the labelling time known, it can be converted into blood flow in ml/100 g/min.':
        '<b>무엇을 재는가.</b> 이 방법이 arterial spin labeling(ASL)입니다. 두 영상의 차이는 조직으로 흘러 들어온 혈액의 양에 비례합니다. 혈액의 T1과 labeling 시간을 알면 ml/100 g/min 단위의 혈류량으로 바꿀 수 있습니다.',
    '<b>The clock.</b> The label lasts only as long as the T1 of blood allows: half of it is gone after 1.1 s at 3 T. At a higher field T1 is longer and all signals are larger (Part 1, step 1). This is why ASL is better at 3 T than at 1.5 T.':
        '<b>Label의 수명.</b> Label이 얼마나 오래 남는지는 혈액의 T1이 정합니다. 3 T에서는 1.1 s마다 절반이 사라집니다. 자기장이 셀수록 T1이 길고 signal도 전체적으로 큽니다(Part 1, 1단계). 그래서 ASL은 1.5 T보다 3 T에서 더 좋습니다.',
    '<b>Typical protocol.</b> Pseudo-continuous labelling (PCASL), a long train of short RF pulses, for 1800 ms, then a delay of 1800 to 2000 ms, about 30 pairs of images in 4 to 5 minutes. For the control image the same train is played with alternating phase. It does not invert the blood, but affects the brain tissue in the same way, so that this effect cancels in the difference. The static tissue is usually suppressed by extra inversion pulses, because its fluctuations would hide the small difference.':
        '<b>대표적인 protocol.</b> 짧은 RF pulse를 잇달아 주는 pseudo-continuous labeling(PCASL)을 1800 ms 동안 하고 1800~2000 ms를 기다립니다. 영상 30쌍 정도를 4~5분에 걸쳐 얻습니다. Control 영상에서도 같은 pulse를 주되 phase를 번갈아 바꿉니다. 그러면 혈액은 inversion되지 않지만 뇌 조직이 받는 RF의 영향은 같아서, 두 영상을 빼면 이 영향이 사라집니다. 움직이지 않는 조직의 signal이 조금만 흔들려도 작은 차이가 가려지므로, 보통 inversion pulse를 추가해 그 signal을 억제합니다.',
    '<b>About the model.</b> The label is lost only through the T1 of blood. 85% of the inversion succeeds. Once all label has arrived, the difference is 2 × 0.85 × (flow ÷ 0.9) × T1 × e<sup>−delay/T1</sup> × (1 − e<sup>−labelling/T1</sup>) of the signal, with T1 of blood. Grey matter: 60 ml/100 g/min, reached after 1.2 s; white matter: 22 ml/100 g/min, reached after 1.7 s. The two images are shown at the same time; the scanner takes them one after the other. Voxels of about 3 mm, with noise in the difference.':
        '<b>모델에 대하여.</b> Label은 혈액의 T1으로만 사라지고, inversion의 85%가 성공한다고 가정했습니다. Label이 모두 도착한 뒤의 차이는 signal의 2 × 0.85 × (혈류량 ÷ 0.9) × T1 × e<sup>−delay/T1</sup> × (1 − e<sup>−labeling/T1</sup>)이며, 여기서 T1은 혈액의 T1입니다. Gray matter는 60 ml/100 g/min이고 1.2 s 뒤에, white matter는 22 ml/100 g/min이고 1.7 s 뒤에 혈액이 도착합니다. 화면에는 두 영상을 동시에 그렸지만 스캐너는 차례로 얻습니다. Voxel은 약 3 mm이고 차이 영상에 noise를 넣었습니다.',

    // Step 3: late arrival
    'Late arrival':
        '도착 지연',
    'Does ASL always show the true blood flow?':
        'ASL은 언제나 실제 혈류량을 보여 줄까요?',
    'The left carotid artery is narrowed. Other vessels (collaterals) keep the blood flow of the tissue normal, but the blood arrives later. You choose how long to wait after labelling: the post-labelling delay (PLD).':
        '왼쪽 carotid artery가 좁아져 있습니다. 다른 혈관(collateral)이 혈액을 보내 주어 조직의 혈류량은 정상이지만, 혈액이 늦게 도착합니다. Labeling 후 영상을 얻기까지 기다리는 시간인 post-labeling delay(PLD)를 직접 정해 보세요.',
    'Three seconds after labelling both sides look the same. What does ASL show after the usual 2 seconds?':
        'Labeling 3초 뒤에는 양쪽이 같아 보입니다. 보통처럼 2초 뒤에 얻은 ASL 영상은 어떻게 보일까요?',
    'The same signal on both sides':
        '양쪽 signal이 같다',
    'Less signal on the narrowed side':
        '좁아진 쪽의 signal이 더 작다',
    'More signal on the narrowed side':
        '좁아진 쪽의 signal이 더 크다',
    'Only label that has reached the tissue counts as blood flow. The rest is still in the arteries, seen as bright vessels. Wait longer, and the two sides become equal.':
        '조직에 도착한 label만 혈류량으로 계산됩니다. 나머지는 아직 동맥 안에 있어서 밝은 혈관으로 보입니다. 더 오래 기다리면 양쪽이 같아집니다.',
    'Post-labelling delay (PLD)':
        'Post-labeling delay (PLD)',
    'Post-labelling delay (ms)':
        'Post-labeling delay (ms)',
    'Arrival time on the narrowed side':
        '좁아진 쪽의 도착 시간',
    'True blood flow':
        '실제 혈류량',
    'the same on both sides':
        '양쪽이 같음',
    'ASL image':
        'ASL 영상',
    'after the chosen delay':
        '선택한 delay 후',
    'narrowed side':
        '좁아진 쪽',
    'Narrowed side':
        '좁아진 쪽',
    'Normal side':
        '정상 쪽',
    'normal side':
        '정상 쪽',
    'both sides':
        '양쪽',
    'ASL signal of grey matter for each delay':
        'Delay에 따른 gray matter의 ASL signal',
    'this image: {0} ms':
        '이 영상: {0} ms',
    'Continue: Part 3, Encoding →':
        '이어서: Part 3, Encoding →',
    '<strong>Same arrival time on both sides.</strong> The signal is equal for every delay.':
        '<strong>양쪽의 도착 시간이 같습니다.</strong> Delay가 얼마이든 signal이 같습니다.',
    '<strong>Nothing has arrived yet</strong> on the narrowed side. The tissue looks as if it had no blood flow at all.':
        '<strong>좁아진 쪽에는 아직 아무것도 도착하지 않았습니다.</strong> 조직에 혈류가 전혀 없는 것처럼 보입니다.',
    '<strong>Still in the arteries.</strong> On the narrowed side no label has reached the tissue yet. It looks as if it had no blood flow, but its arteries are bright.':
        '<strong>아직 동맥 안에 있습니다.</strong> 좁아진 쪽에서는 label이 아직 조직에 도착하지 않았습니다. 조직에는 혈류가 없는 것처럼 보이지만 동맥은 밝습니다.',
    '<strong>All label has arrived.</strong> Grey matter is equal on both sides, as it should be. The price: only {0} of the signal is left, so the image is noisier.':
        '<strong>Label이 모두 도착했습니다.</strong> 실제 혈류량과 마찬가지로 양쪽 gray matter의 signal이 같습니다. 대신 ASL signal이 {0}만 남아 noise가 두드러집니다.',
    '<strong>A little late.</strong> The narrowed side shows {0} of the normal signal, because the last label is still on its way.':
        '<strong>조금 늦습니다.</strong> 마지막 label이 아직 오는 중이어서 좁아진 쪽의 signal은 정상의 {0}입니다.',
    '<strong>False low flow.</strong> The narrowed side shows {0} of the normal signal. The rest of the label is still in the arteries: bright vessels over dark tissue.':
        '<strong>혈류가 적은 것처럼 보입니다.</strong> 좁아진 쪽의 signal은 정상의 {0}입니다. 나머지 label은 아직 동맥 안에 있어서, 어두운 조직 위로 혈관이 밝게 보입니다.',
    '<strong>Not complete yet.</strong> The large arteries are empty, but the last label is still on its way. The narrowed side shows {0} of the normal signal.':
        '<strong>아직 다 도착하지 않았습니다.</strong> 큰 동맥은 비었지만 마지막 label은 아직 오는 중입니다. 좁아진 쪽의 signal은 정상의 {0}입니다.',
    '<b>Bright vessels over dark tissue</b> are called an arterial transit artefact. They are a sign of blood that arrives late, often through collaterals. They are not high flow, and the dark tissue next to them does not prove low flow.':
        '<b>어두운 조직 위로 밝게 보이는 혈관</b>을 arterial transit artifact라고 합니다. 혈액이 흔히 collateral을 거쳐 늦게 도착한다는 표시입니다. 혈류가 많다는 뜻이 아니며, 옆의 조직이 어둡다고 해서 혈류가 적다고 단정할 수도 없습니다.',
    '<b>Dark on ASL: too little blood, or blood that comes late?</b> True low flow is dark at every delay. To tell the two apart, use a longer delay, or measure several delays (multi-delay ASL). The second way also gives the arrival time and corrects the blood flow for it. In a real patient both can be present.':
        '<b>ASL에서 어두운 곳: 혈액이 적은 걸까요, 늦게 오는 걸까요?</b> 혈류가 정말 적으면 어떤 delay에서도 어둡습니다. 둘을 구별하려면 delay를 늘리거나 여러 delay로 측정합니다(multi-delay ASL). 여러 delay로 측정하면 도착 시간도 알 수 있고, 이를 반영해 혈류량을 보정할 수 있습니다. 실제 환자에서는 두 가지가 함께 있을 수 있습니다.',
    '<b>Which delay?</b> For a labelling time of 1800 ms the consensus is a delay of 1800 ms in healthy adults below 70 years, and 2000 ms above 70 and in patients. In moyamoya disease or severe carotid stenosis even this can be too short. A very long delay has its price: at 3 T every further 1.1 s halves the signal.':
        '<b>Delay는 얼마로?</b> Labeling 시간이 1800 ms일 때 전문가 합의안이 권하는 delay는 70세 미만의 건강한 성인에서 1800 ms, 70세 이상과 환자에서 2000 ms입니다. Moyamoya disease나 심한 carotid stenosis에서는 이것도 짧을 수 있습니다. 그렇다고 delay를 마냥 늘릴 수도 없습니다. 3 T에서는 1.1 s가 지날 때마다 signal이 절반으로 줄어듭니다.',
    'DSC or ASL?':
        'DSC와 ASL의 비교',
    '<b>DSC (step 1)</b> needs an injected agent. It gives blood volume, blood flow and transit time within about 2 minutes. Main weakness: a leaking barrier falsifies the result.':
        '<b>DSC(1단계)</b>는 조영제를 주사해야 합니다. 약 2분 안에 혈액량, 혈류량, transit time을 모두 얻습니다. 가장 큰 약점은 barrier가 새면 결과가 틀려진다는 점입니다.',
    '<b>ASL</b> needs no injection and can be repeated. It gives mainly blood flow, in ml/100 g/min. Main weaknesses: a small signal, and errors when the blood arrives late.':
        '<b>ASL</b>은 주사가 필요 없고 반복할 수 있습니다. 주로 혈류량을 ml/100 g/min 단위로 얻습니다. 약점은 signal이 작고, 혈액이 늦게 도착하면 틀린다는 점입니다.',
    '<b>About the model.</b> As in step 2, at 3 T, labelling for 1800 ms. Blood flow is the same on both sides (60 ml/100 g/min in grey matter). Normal side: grey matter is reached after 1.2 s, white matter after 1.7 s. On the narrowed side both are later by the same amount. Large arteries are reached 0.5 s before the grey matter. The arrival times are typical or example values.':
        '<b>모델에 대하여.</b> 2단계와 같고, 3 T에서 1800 ms 동안 labeling합니다. 혈류량은 양쪽이 같습니다(gray matter 60 ml/100 g/min). 정상 쪽에서는 혈액이 gray matter에 1.2 s, white matter에 1.7 s 뒤에 도착합니다. 좁아진 쪽에서는 둘 다 같은 시간만큼 늦습니다. 큰 동맥에는 gray matter보다 0.5 s 먼저 도착합니다. 도착 시간은 대표적인 값이거나 예시입니다.'
}, [
    'Perfusion',
    'First pass',
    'Lesion',
    'White matter',
    'Signal',
    'Control',
    '{0} ml/100 g/min',
    '{0}: {1} ml/100 g/min'
]);
