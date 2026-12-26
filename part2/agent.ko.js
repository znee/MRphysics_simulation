/**
 * Korean text of Part 2.3. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2.3: Contrast Agents | MR Physics Simulation':
        'Part 2.3: Contrast Agents | MR Physics 시뮬레이션',
    'How a little gadolinium makes water bright':
        '적은 양의 gadolinium이 물을 밝게 만드는 원리',

    // ---------- Step 1: Shorter T1 ----------
    'Shorter T1':
        'T1 단축',
    'Do we see the gadolinium itself?':
        '밝게 보이는 것은 gadolinium일까요?',
    'A gadolinium ion is a very strong small magnet, because it has seven unpaired electrons. Here are two drops of the same tissue, one without and one with the agent. Wait one TR and compare them.':
        'Gadolinium 이온은 짝을 이루지 않은 전자가 일곱 개나 있어 작지만 아주 강한 자석입니다. 같은 조직 두 방울 가운데 하나에만 조영제를 넣었습니다. TR만큼 기다렸다가 비교해 보세요.',
    'What is bright in an enhancing lesion?':
        '조영증강되는 lesion에서 밝은 것은 무엇일까요?',
    'The gadolinium ions':
        'Gadolinium 이온',
    'Water, which has recovered faster':
        '더 빨리 회복한 물',
    'Cells that have taken up the agent':
        '조영제를 흡수한 세포',
    'The signal always comes from water. The molecules take turns at the ion, so one ion is enough for about 200,000 of them: at 0.3 mM, T1 falls from 1400 to 484 ms.':
        'Signal은 언제나 물에서 나옵니다. 물 분자가 번갈아 이온에 닿으므로 이온 하나가 물 분자 약 200,000개의 회복을 빠르게 합니다. 농도가 0.3 mM이면 T1은 1400 ms에서 484 ms로 짧아집니다.',
    'Wait one TR, then pulse':
        '한 TR 기다리기',
    'Agent in the tissue':
        '조직의 조영제 농도',
    'T1 of the tissue: 1400 ms → <b>{0} ms</b>':
        '조직의 T1: 1400 ms → <b>{0} ms</b>',
    '<b>The formula.</b> The agent adds its rate to the rate of the tissue: 1/T1 = 1/T1₀ + r₁·C. C is the concentration in mM (millimoles per litre). r₁ is the relaxivity of the agent, about 4.5 per mM and second for the usual agents at 1.5 T.':
        '<b>공식.</b> 조영제의 relaxation 속도가 조직의 속도에 더해집니다: 1/T1 = 1/T1₀ + r₁·C. C는 mM(1 L당 mmol) 단위의 농도입니다. r₁은 조영제의 relaxivity로, 흔히 쓰는 조영제는 1.5 T에서 1 mM, 1초당 약 4.5입니다.',
    '<b>T2 becomes shorter too,</b> 1/T2 = 1/T2₀ + r₂·C, with an r₂ only a little larger than r₁. At 0.3 mM the T1 rate becomes three times larger (0.7 → 2.1 per second), but the T2 rate only 18% larger (9.1 → 10.7), because T2 was short to begin with. That is why the agent shows on T1-weighted images.':
        '<b>T2도 짧아집니다.</b> 1/T2 = 1/T2₀ + r₂·C이고, r₂는 r₁보다 조금 클 뿐입니다. 0.3 mM에서 1/T1은 세 배로 커지지만(1초당 0.7 → 2.1), 1/T2는 18%만 커집니다(9.1 → 10.7). T2는 원래 짧기 때문입니다. 그래서 조영제의 효과는 T1-weighted 영상에서 드러납니다.',
    '<b>What is in the syringe.</b> Free gadolinium ions are toxic. Each ion is therefore enclosed in a carrier molecule, the chelate. Macrocyclic chelates hold it more firmly than linear ones.':
        '<b>주사기에 든 것.</b> Gadolinium 이온 자체는 독성이 있습니다. 그래서 이온 하나하나를 chelate라는 분자로 감쌉니다. Macrocyclic chelate는 linear chelate보다 이온을 더 단단히 붙잡습니다.',
    '<b>Safety.</b> In severe kidney failure some linear agents have caused nephrogenic systemic fibrosis. With the agents that the American College of Radiology lists as group II, among them the usual macrocyclic ones, this risk is very low. Allergic reactions are rare, but can be severe. Ask about earlier reactions and about the kidneys, and follow the local guideline. Traces of gadolinium stay in the body even when the kidneys are healthy, more after linear than after macrocyclic agents.':
        '<b>안전.</b> 심한 신부전 환자에서 일부 linear 조영제가 nephrogenic systemic fibrosis를 일으킨 적이 있습니다. American College of Radiology가 group II로 분류한 조영제는 이 위험이 매우 낮으며, 흔히 쓰는 macrocyclic 조영제가 여기에 속합니다. Allergic reaction은 드물지만 심할 수 있습니다. 이전의 조영제 부작용과 신장 기능을 확인하고 소속 기관의 지침을 따르세요. 신장이 건강해도 미량의 gadolinium은 몸에 남으며, macrocyclic보다 linear 조영제에서 더 많이 남습니다.',
    '<b>The picture is not to scale.</b> Beside each ion there would be about 200,000 water molecules, each of them there for about a microsecond or less. Each circle stands for a share of the water, and the share of white circles is the recovered part of M. The tissue is a tumour with T1 1400 ms before the agent. T2 is left out here.':
        '<b>그림의 비율은 실제와 다릅니다.</b> 실제로는 이온 하나에 물 분자가 약 200,000개 있고, 분자 하나가 이온에 머무는 시간은 약 1 μs 이하입니다. 원 하나는 물의 일부를 대표하며, 흰 원의 비율이 M에서 회복한 비율입니다. 조직은 조영 전 T1이 1400 ms인 tumor입니다. T2의 영향은 여기서 뺐습니다.',
    'Tissue water after a 90° pulse':
        '90° pulse 이후 조직의 물',
    'white = recovered':
        '흰색 = 회복함',
    'What the next pulse shows':
        '다음 pulse 뒤의 영상',
    'image brightness':
        '영상의 밝기',
    'Without the agent':
        '조영제 없음',
    'With the agent':
        '조영제 있음',
    'recovered: {0}%':
        '회복: {0}%',
    'Without':
        '없음',
    'With':
        '있음',
    'no pulse yet':
        'pulse 전',
    'Recovery along B₀':
        'B₀ 방향의 회복',
    'Time after the 90° pulse (ms)':
        '90° pulse 이후 시간 (ms)',
    'Recovered':
        '회복한 비율',
    'without a next pulse':
        '다음 pulse가 없을 때',
    'TR: next 90° pulse':
        'TR: 다음 90° pulse',
    '<strong>Right after a 90° pulse</strong> no water has recovered along B₀ yet. Both drops hold the same water.':
        '<strong>90° pulse 직후</strong>에는 B₀ 방향으로 회복한 물이 아직 없습니다. 두 방울의 물은 똑같습니다.',
    '<strong>No agent.</strong> Both drops recover alike.':
        '<strong>조영제가 없습니다.</strong> 두 방울이 똑같이 회복합니다.',
    '<strong>Recovery.</strong> A molecule that touches an ion recovers and moves on, and the next one takes its place. The other molecules recover as slowly as before.':
        '<strong>회복 중.</strong> 이온에 닿은 분자는 회복한 뒤 떠나고, 그 자리에 다음 분자가 옵니다. 나머지 분자는 원래대로 천천히 회복합니다.',
    '<strong>TR is long.</strong> In both drops most of the water has recovered, so their brightness is similar. The agent shows only when TR is short.':
        '<strong>TR이 깁니다.</strong> 두 방울 모두 물이 대부분 회복해 밝기가 비슷합니다. 조영제의 효과는 TR이 짧아야 드러납니다.',
    '<strong>The next 90° pulse</strong> turns what has recovered into signal: {0} times as much with the agent. The bright thing is the water, not the gadolinium.':
        '<strong>다음 90° pulse</strong>를 주면 회복한 만큼 signal이 됩니다. 조영제가 있으면 {0}배입니다. 밝은 것은 gadolinium이 아니라 물입니다.',

    // ---------- Step 2: Leaky barrier ----------
    'Leaky barrier':
        'Blood-brain barrier',
    'Why does the lesion light up and the brain not?':
        '왜 lesion만 밝아지고 정상 뇌는 그대로일까요?',
    'The agent reaches every capillary of the brain. But there the cells of the vessel wall are sealed together: the blood-brain barrier. This new patient has a tumour with oedema around it, and its vessels leak.':
        '조영제는 뇌의 모든 모세혈관에 도달합니다. 하지만 뇌의 혈관 벽은 세포가 빈틈없이 붙어 있습니다. 이것이 blood-brain barrier입니다. 이번 환자에게는 edema로 둘러싸인 tumor가 있고, 그 혈관에서는 조영제가 샙니다.',
    'A tumour whose vessels still have a tight barrier: how does it look after the agent?':
        '혈관의 barrier가 아직 온전한 tumor는 조영 후 어떻게 보일까요?',
    'Bright, because tumour cells take up the agent':
        '밝다: tumor 세포가 조영제를 흡수한다',
    'About as dark as before':
        '조영 전과 비슷하게 어둡다',
    'Brighter than the vessels':
        '혈관보다 밝다',
    'The agent marks a leaky barrier, not tumour cells. Many low-grade gliomas do not enhance. Choose the tight wall and watch the lesion.':
        '조영제가 보여 주는 것은 tumor 세포가 아니라 barrier가 새는 곳입니다. Low-grade glioma는 조영증강되지 않는 경우가 많습니다. 혈관 벽을 "온전함"으로 바꾸고 lesion을 지켜보세요.',
    'Inject the agent':
        '조영제 주사',
    'Wall of the lesion vessels':
        'Lesion의 혈관 벽',
    'Tight':
        '온전함',
    'Slightly leaky':
        '조금 샘',
    'Leaky':
        '많이 샘',
    '<b>Tight and leaky.</b> In the brain the cells of the capillary wall are joined by tight junctions, and the agent cannot pass. In many tumours, in abscesses, in active MS plaques and in infarcts that are about one to several weeks old it leaks into the space between the cells, and later back again. The usual agents do not enter cells.':
        '<b>온전한 벽과 새는 벽.</b> 뇌의 모세혈관 벽 세포는 tight junction으로 이어져 있어 조영제가 지나가지 못합니다. 많은 tumor, abscess, 활동성 MS plaque, 그리고 발생한 지 약 1주에서 몇 주 된 infarct에서는 조영제가 세포 사이 공간으로 새어 나갔다가 나중에 다시 혈관으로 돌아옵니다. 흔히 쓰는 조영제는 세포 안으로 들어가지 않습니다.',
    '<b>Bright without disease.</b> Choroid plexus, pituitary gland and stalk, pineal gland and dura have no blood-brain barrier and enhance in everybody. Veins are bright because they contain the agent: here the star in the middle (deep veins), the triangle behind it (straight sinus) and the superior sagittal sinus at the front and at the back.':
        '<b>병이 없어도 밝은 곳.</b> Choroid plexus, pituitary gland와 stalk, pineal gland, dura에는 blood-brain barrier가 없어 누구나 조영증강됩니다. 정맥은 그 안에 조영제가 있어 밝습니다. 이 영상에서는 가운데의 별 모양이 deep vein, 그 뒤의 삼각형이 straight sinus, 맨 앞과 맨 뒤가 superior sagittal sinus입니다.',
    '<b>When to scan.</b> The agent needs minutes to collect in a lesion. Images 10 minutes or more after the injection can show additional small metastases.':
        '<b>촬영 시점.</b> 조영제가 lesion에 모이는 데는 몇 분이 걸립니다. 주사하고 10분 이상 지나 촬영하면 작은 metastasis가 더 보이기도 합니다.',
    '<b>In most other organs</b> the capillaries let the agent through, so normal tissue enhances too. There the time tells: arterial, venous and delayed phase. Scarred heart muscle has more space between its cells and keeps the agent longer (late enhancement; 2.2, step 4).':
        '<b>다른 장기</b>에서는 대부분 조영제가 모세혈관을 빠져나가므로 정상 조직도 조영증강됩니다. 그래서 arterial, venous, delayed phase처럼 시간에 따른 차이를 봅니다. Scar가 된 myocardium은 세포 사이 공간이 넓어 조영제가 더 오래 남습니다(late enhancement; 2.2, 4단계).',
    '<b>About the model.</b> Standard dose (0.1 mmol/kg), average blood curve of Parker et al. 2006 with a slower fall after 5 minutes. Two-compartment (Tofts) exchange: K<sup>trans</sup> is 0.06 per minute for the leaky wall and 0.02 for the slightly leaky one, with 40% space between the cells of the lesion (about 20% in normal brain; 2.4, step 1). Spin echo, TR 500, TE 10 ms at 1.5 T. The slice is that of a real head: a 7 T MRI, split into the four tissues. The scalp counts as fat. Lesions, choroid plexus and venous blood are added by hand. The image is computed for one instant; a real scan takes minutes. Fast flowing blood can also be dark (2.5, step 2); this is left out.':
        '<b>모델에 대하여.</b> 표준 용량(0.1 mmol/kg)이고, 혈중 농도는 Parker 등(2006)의 평균 곡선에서 5분 이후의 감소를 더 느리게 고쳤습니다. 혈관과 조직 사이의 교환은 Tofts의 two-compartment 모델로 계산했습니다. K<sup>trans</sup>는 많이 새는 벽이 1분당 0.06, 조금 새는 벽이 0.02입니다. 세포 사이 공간은 lesion에서 40%, 정상 뇌에서 약 20%입니다(2.4, 1단계). 1.5 T, spin echo, TR 500, TE 10 ms입니다. Slice는 실제 머리의 7 T MRI를 네 조직으로 나눈 것입니다. Scalp은 fat으로 계산했습니다. Lesion, choroid plexus, 정맥혈은 직접 그려 넣었습니다. 영상은 한 순간을 계산한 것이며 실제 촬영에는 몇 분이 걸립니다. 빠르게 흐르는 혈액은 검게 보일 수도 있지만(2.5, 2단계) 여기서는 뺐습니다.',
    'Two capillaries':
        '두 모세혈관',
    'green = agent':
        '초록 = 조영제',
    'T1-weighted image':
        'T1-weighted 영상',
    'same moment':
        '같은 순간',
    'Normal brain: tight wall':
        '정상 뇌: 온전한 벽',
    'Lesion: tight wall':
        'Lesion: 온전한 벽',
    'Lesion: slightly leaky wall':
        'Lesion: 조금 새는 벽',
    'Lesion: leaky wall':
        'Lesion: 많이 새는 벽',
    'blood':
        '혈액',
    'vessel wall':
        '혈관 벽',
    'cell':
        '세포',
    'Signal on the T1-weighted image':
        'T1-weighted 영상의 signal',
    'Time after the injection (min)':
        '주사 후 시간 (분)',
    'Time (min)':
        '시간 (분)',
    '{0}:{1} min':
        '{0}분 {1}초',
    'usual time of the scan':
        '보통의 촬영 시점',
    'Lesion with the other walls':
        '벽이 다를 때의 lesion',
    '<strong>Before the injection</strong> the lesion is darker than white matter, because its T1 is long.':
        '<strong>주사 전.</strong> Lesion은 T1이 길어 white matter보다 어둡습니다.',
    '<strong>On the way.</strong> The agent travels from the arm vein through heart and lungs to the brain.':
        '<strong>이동 중.</strong> 조영제가 팔의 정맥에서 심장과 폐를 거쳐 뇌로 갑니다.',
    '<strong>First pass.</strong> The vessels are full of agent, also in normal brain. But they are only 2 to 4% of normal brain, so it gets hardly brighter.':
        '<strong>First pass.</strong> 정상 뇌의 혈관도 조영제로 가득 찹니다. 하지만 혈관은 정상 뇌의 2~4%뿐이어서 거의 밝아지지 않습니다.',
    '<strong>The wall holds.</strong> The agent stays in the vessels and leaves with the blood. The lesion is there, but it stays darker than white matter.':
        '<strong>벽이 새지 않습니다.</strong> 조영제는 혈관 안에만 있다가 혈액과 함께 빠져나갑니다. Lesion은 있지만 계속 white matter보다 어둡습니다.',
    '<strong>Leak.</strong> In the lesion the agent slips out through the gaps and collects between the cells. The water there recovers faster, and the lesion gets brighter.':
        '<strong>새는 중.</strong> Lesion에서는 조영제가 벽의 틈으로 새어 나와 세포 사이에 모입니다. 그곳의 물이 더 빨리 회복하면서 lesion이 밝아집니다.',
    '<strong>A weak leak.</strong> Little agent has collected. The lesion is now only about as bright as normal white matter.':
        '<strong>조금만 새는 경우.</strong> 모인 조영제가 적습니다. Lesion은 이제 겨우 정상 white matter만큼 밝습니다.',
    '<strong>Time to scan.</strong> The lesion stands out. The choroid plexus (no blood-brain barrier) and the veins are bright too, but that is normal.':
        '<strong>촬영할 때입니다.</strong> Lesion이 뚜렷하게 보입니다. Blood-brain barrier가 없는 choroid plexus와 정맥도 밝지만, 이것은 정상입니다.',
    '<strong>Plateau.</strong> The blood loses agent slowly, and the lesion keeps its agent for many minutes. That is why the scan can wait.':
        '<strong>Plateau.</strong> 혈액의 조영제는 천천히 줄고, lesion의 조영제는 오랫동안 남아 있습니다. 그래서 서둘러 촬영하지 않아도 됩니다.',

    // ---------- Step 3: Before and after ----------
    'Before and after':
        '조영 전과 후',
    'Is everything bright after contrast an enhancement?':
        '조영 후 밝으면 모두 조영증강일까요?',
    'This T1-weighted image of another patient was made 5 minutes after contrast. Two of the bright spots are marked, A and B. Enhancement means that the agent made a place brighter.':
        '또 다른 환자의 조영 5분 후 T1-weighted 영상입니다. 밝은 곳 가운데 두 곳에 A와 B를 표시했습니다. 조영증강이란 조영제 때문에 더 밝아진 것입니다.',
    'Which spot has a leaky barrier?':
        'Barrier가 새는 곳은 어디일까요?',
    'Both: bright means enhancement':
        '둘 다: 밝으면 조영증강이다',
    'Only A, because it has oedema around it':
        'A만: 주변에 edema가 있다',
    'It cannot be told from this image alone':
        '이 영상만으로는 알 수 없다',
    'Subacute blood, fat and protein-rich fluid are bright on T1-weighted images without any agent (2.1, step 4). Oedema is no proof either: a bleed can have it too. You need the image before contrast.':
        'Subacute 시기의 혈액, fat, 단백질이 많은 액체는 조영제 없이도 T1-weighted 영상에서 밝습니다(2.1, 4단계). Edema도 증거가 되지 않습니다. 출혈 주변에도 생길 수 있습니다. 조영 전 영상이 필요합니다.',
    'Add the image before contrast':
        '조영 전 영상 추가',
    'Head movement between the scans':
        '두 촬영 사이의 머리 움직임',
    '<b>Blood changes with time.</b> From about day 3 to several weeks after a bleed it is bright on T1 (methaemoglobin), first at the edge. In the first week it is still dark on T2, later it is bright there too. After months mostly iron is left, and it is dark on T2 and T2* (2.1, step 5).':
        '<b>혈액은 시간에 따라 변합니다.</b> 출혈 후 약 3일부터 몇 주까지는 T1에서 밝으며(methemoglobin), 가장자리부터 밝아집니다. 첫 주에는 T2에서 아직 어둡고, 그 뒤에는 T2에서도 밝아집니다. 몇 달이 지나면 주로 철이 남아 T2와 T2*에서 어둡습니다(2.1, 5단계).',
    '<b>A bleed can enhance too.</b> From about one week to several weeks after the bleed a thin rim around it often enhances. It can look like a tumour or an abscess. The rim is left out here.':
        '<b>출혈도 조영증강될 수 있습니다.</b> 출혈 후 약 1주부터 몇 주 동안은 가장자리가 얇게 조영증강되는 경우가 많아 tumor나 abscess처럼 보일 수 있습니다. 이 그림에서는 뺐습니다.',
    '<b>The same sequence twice.</b> The two images can only be compared when sequence, slice and receiver settings are the same.':
        '<b>같은 sequence로 두 번.</b> Sequence, slice, receiver 설정이 같아야 두 영상을 비교할 수 있습니다.',
    '<b>Fat</b> is at least as bright as an enhancing lesion. In the orbit, the skull base, the neck and the spine the image after contrast is therefore made with fat suppression (2.2, step 3).':
        '<b>Fat</b>은 조영증강된 lesion만큼, 또는 그보다 더 밝습니다. 그래서 orbit, skull base, 목, 척추의 조영 후 영상은 fat suppression을 써서 얻습니다(2.2, 3단계).',
    '<b>FLAIR after contrast.</b> FLAIR is a T2-weighted image, but its inversion pulse (2.2, step 2) makes it sensitive to T1 as well. A small amount of agent in the sulci, as in meningitis, can show up on it.':
        '<b>조영 후 FLAIR.</b> FLAIR는 T2-weighted 영상이지만 inversion pulse(2.2, 2단계) 때문에 T1에도 민감합니다. Meningitis처럼 sulcus에 조영제가 조금만 있어도 FLAIR에서 보일 수 있습니다.',
    '<b>About the model.</b> TR 500, TE 10 ms at 1.5 T. The tumour has T1 1400 and T2 110 ms before contrast, the oedema 1200 and 160 ms, the blood 350 and 150 ms. These are typical values, not measurements of a patient. The head is that of step 2. The whole head is shifted sideways between the scans; a real head also turns.':
        '<b>모델에 대하여.</b> 1.5 T, TR 500, TE 10 ms입니다. 조영 전 T1과 T2는 tumor가 1400과 110 ms, edema가 1200과 160 ms, 혈액이 350과 150 ms입니다. 환자에서 측정한 값이 아니라 대표적인 값입니다. 머리는 2단계와 같습니다. 움직임은 머리 전체를 옆으로 옮긴 것이며, 실제 머리는 돌아가기도 합니다.',
    'After contrast':
        '조영 후',
    'Before contrast':
        '조영 전',
    'After minus before':
        '조영 후 − 조영 전',
    'not shown yet':
        '아직 보이지 않음',
    'Signal of five places':
        '다섯 곳의 signal',
    'ring = before, dot = after':
        '고리 = 조영 전, 점 = 조영 후',
    'A: tumour':
        'A: tumor',
    'B: blood, 2 weeks old':
        'B: 2주 된 혈액',
    '<strong>After contrast.</strong> Two bright spots, A and B. What were they like before?':
        '<strong>조영 후.</strong> 밝은 두 곳 A와 B를 보세요. 조영 전에는 어땠을까요?',
    '<strong>Before contrast</strong> A was dark, but B was already bright.':
        '<strong>조영 전</strong>에 A는 어두웠지만 B는 이미 밝았습니다.',
    '<strong>The head moved by {0} mm.</strong> Edges no longer cancel. The thin bright lines look like enhancement, but they are not.':
        '<strong>머리가 {0} mm 움직였습니다.</strong> 가장자리가 상쇄되지 않습니다. 가는 밝은 선은 조영증강처럼 보이지만 아닙니다.',
    '<strong>The difference</strong> shows what the agent did: tumour A, the choroid plexus and the veins. B cancels out: this blood is bright without the agent.':
        '<strong>두 영상의 차이</strong>는 조영제가 밝게 만든 곳입니다. Tumor A, choroid plexus, 정맥이 보입니다. B는 상쇄되었습니다. 이 혈액은 조영제가 없어도 밝습니다.',

    // ---------- Step 4: Too much agent ----------
    'Too much agent':
        '고농도 조영제',
    'Does more agent always mean more signal?':
        '조영제가 많을수록 signal도 커질까요?',
    'Continue: 2.4 Diffusion →':
        '이어서: 2.4 Diffusion →',
    'The agent shortens T1 and T2 together. A short T1 makes water brighter, a short T2 makes it darker. The kidneys concentrate the agent, and this heavy urine sinks to the lowest part of the bladder.':
        '조영제는 T1과 T2를 함께 짧게 합니다. T1이 짧으면 물이 밝아지고, T2가 짧으면 어두워집니다. 신장은 조영제를 농축하며, 이 무거운 소변은 방광의 가장 낮은 곳으로 가라앉습니다.',
    'The patient lies on the back. The bottom of the bladder gets over 100 times more agent than a lesion. How does it look then on a T1-weighted image?':
        '환자가 똑바로 누워 있습니다. 방광 바닥에는 lesion보다 100배 넘게 많은 조영제가 모입니다. 그러면 T1-weighted 영상에서 바닥은 어떻게 보일까요?',
    'As bright as it can get':
        '가장 밝다',
    'Black':
        '검다',
    'The same grey as muscle':
        '근육과 같은 회색이다',
    'T2 is so short there that the signal is gone before the echo. The brightest layer is higher up, where there is only a little agent.':
        '그곳은 T2가 너무 짧아 echo가 오기 전에 signal이 사라집니다. 가장 밝은 층은 더 위쪽, 조영제가 조금만 있는 곳입니다.',
    'Let the agent collect':
        '조영제 모으기',
    'Echo time TE':
        'TE',
    '<b>Two effects, one agent.</b> Signal = (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup>. The first factor can grow only up to 1. The second one can fall to 0. With little agent the first wins, with much agent the second.':
        '<b>조영제 하나, 두 가지 효과.</b> Signal = (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup>. 첫째 항은 1까지만 커질 수 있고, 둘째 항은 0까지 작아질 수 있습니다. 조영제가 적으면 첫째 항이, 많으면 둘째 항이 signal을 결정합니다.',
    '<b>Twice the dose</b> does not give twice the signal. When the agent in the tumour of step 2 rises from 0.3 to 0.6 mM, its signal rises only from 0.49 to 0.61.':
        '<b>용량이 두 배여도</b> signal은 두 배가 되지 않습니다. 2단계의 tumor에서 조영제가 0.3 mM에서 0.6 mM로 늘어도 signal은 0.49에서 0.61로 커질 뿐입니다.',
    '<b>Where it matters.</b> Layers in the bladder, dark ureters and renal pelvis, and dark arteries or veins when the bolus is very dense. A shorter echo time (More controls) moves the peak to higher concentrations. That is one reason why contrast-enhanced angiography uses a very short TE.':
        '<b>실제로 보는 곳.</b> 방광의 층, 어두운 ureter와 renal pelvis, bolus가 아주 진할 때 어둡게 보이는 동맥이나 정맥입니다. TE를 줄이면(추가 설정) 가장 밝은 농도가 더 높은 쪽으로 옮겨 갑니다. 조영 MR angiography에서 아주 짧은 TE를 쓰는 이유 중 하나입니다.',
    '<b>About the model.</b> Urine with T1 4500 and T2 2200 ms, spin echo with TR 500 and, in this step, TE 20 ms (steps 1 to 3: 10 ms). The layering is an assumed smooth profile. 40 mM at the lowest point is a typical value for the first urine after the injection. T2* and motion are left out.':
        '<b>모델에 대하여.</b> 소변의 T1은 4500, T2는 2200 ms입니다. Spin echo이고 TR은 500 ms, TE는 이 단계에서만 20 ms입니다(1~3단계는 10 ms). 깊이에 따른 농도는 부드럽게 변한다고 가정했습니다. 가장 낮은 곳의 40 mM은 주사 후 처음 나오는 소변의 대표적인 값입니다. T2*와 움직임은 뺐습니다.',
    'Agent in the bladder':
        '방광 속 조영제',
    'The same bladder, T1-weighted':
        '같은 방광의 T1-weighted 영상',
    'patient lying on the back':
        '똑바로 누운 환자',
    'Signal at the lowest point':
        '가장 낮은 곳의 signal',
    'brightest':
        '가장 밝음',
    'lowest point':
        '가장 낮은 곳',
    'lowest point: {0}':
        '가장 낮은 곳: {0}',
    'front':
        '앞',
    'back':
        '뒤',
    'Agent there (mM), each mark is 10 times more':
        '가장 낮은 곳의 조영제 농도 (mM), 눈금마다 10배',
    'Agent (mM)':
        '조영제 (mM)',
    'as in a lesion':
        'lesion의 농도',
    'first urine':
        '첫 소변',
    'Recovered (T1)':
        '회복한 비율 (T1)',
    'Not faded (T2)':
        '남은 비율 (T2)',
    'Signal = both multiplied':
        'Signal = 두 값의 곱',
    '<strong>Almost no agent.</strong> The T1 of urine is long, so the whole bladder is dark on the T1-weighted image.':
        '<strong>조영제가 거의 없습니다.</strong> 소변은 T1이 길어 T1-weighted 영상에서 방광 전체가 어둡습니다.',
    '<strong>Little agent.</strong> The more agent, the brighter the lowest point: T1 recovery grows, and T2 hardly matters yet.':
        '<strong>조영제가 적습니다.</strong> 조영제가 늘수록 가장 낮은 곳이 밝아집니다. T1 회복은 빨라지고 T2의 영향은 아직 작습니다.',
    '<strong>As bright as it gets,</strong> at about {0} mM. Most of the water has recovered, and T2 is not yet too short.':
        '<strong>가장 밝은 농도</strong>는 약 {0} mM입니다. 물은 대부분 회복했고, T2는 아직 너무 짧지 않습니다.',
    '<strong>Black at the bottom.</strong> T2 is so short that the signal is gone before the echo. The brightest layer is higher up, where there is only about {0} mM.':
        '<strong>바닥이 검습니다.</strong> T2가 너무 짧아 echo가 오기 전에 signal이 사라집니다. 가장 밝은 층은 더 위쪽, 농도가 약 {0} mM뿐인 곳입니다.',
    '<strong>Too much.</strong> Recovery cannot improve any more, but T2 keeps getting shorter. The lowest point loses signal, and the bright layer moves up.':
        '<strong>너무 많습니다.</strong> 물은 이미 다 회복했는데 T2는 계속 짧아집니다. 가장 낮은 곳의 signal은 줄고 밝은 층은 위로 올라갑니다.'
}, [
    '<span class="highlight">Contrast</span> Agents',
    'Gd',
    '90° pulse',
    'Repetition time TR',
    'Lesion',
    'Venous sinus',
    'Choroid plexus',
    'Plexus',
    'Sinus',
    'White matter',
    'choroid plexus',
    'plexus',
    'venous sinus',
    'sinus',
    'white matter'
]);
