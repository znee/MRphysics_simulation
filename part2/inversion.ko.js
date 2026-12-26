/**
 * Korean text of Part 2.2. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2.2: Inversion Recovery | MR Physics Simulation':
        'Part 2.2: Inversion Recovery | MR Physics 시뮬레이션',
    'One more pulse that can make a tissue disappear':
        '조직 하나를 사라지게 하는 추가 pulse',
    'Grey matter':
        'Gray matter',
    'Blood':
        '혈액',
    'Normal myocardium':
        '정상 myocardium',

    // ---------- Step 1: Null point ----------
    'Can we make one tissue disappear?':
        '조직 하나만 사라지게 할 수 있을까요?',
    'A 180° pulse turns M upside down. T1 then brings it back, in each tissue at its own speed. After the time <b>TI</b> (inversion time) a 90° pulse makes the signal and it is read (<b>readout</b>).':
        '180° pulse를 주면 M이 거꾸로 뒤집힙니다. 그 뒤 M은 T1에 따라 회복하는데, 그 속도는 조직마다 다릅니다. <b>TI</b>(inversion time)만큼 기다렸다가 90° pulse를 주면 signal이 나오고, 이때 signal을 읽습니다(<b>readout</b>).',
    'Right after the 180° pulse, M points down. How does it get back up?':
        '180° pulse 직후 M은 아래를 향합니다. 어떻게 다시 위를 향하게 될까요?',
    'It swings around to the side and then up':
        '옆으로 돌아서 위로 올라온다',
    'It gets shorter, is zero for a moment, then grows upward':
        '점점 짧아져 0이 되었다가 위로 길어진다',
    'It stays down until the next pulse':
        '다음 pulse까지 아래를 향한 채로 있다',
    'Only a pulse can turn M. T1 changes its length along B₀, so M passes through zero. This moment is the null point: a 90° pulse has nothing to tip.':
        'M의 방향을 돌리는 것은 pulse뿐입니다. T1은 B₀ 방향의 길이만 바꾸므로 M은 0을 지나게 됩니다. 이 순간이 null point이고, 이때 90° pulse를 주면 기울일 M이 없습니다.',
    'Turn M over':
        'M 뒤집기',
    'Stop at the null point of':
        'Null point에서 멈추기',
    '<b>Null point.</b> M starts at −M₀, so after the time TI it is M₀ (1 − 2e<sup>−TI/T1</sup>). This is zero at TI = T1 × ln 2, about 0.69 × T1. Fat has the shortest T1 and gets there first, CSF last.':
        '<b>Null point.</b> M은 −M₀에서 출발하므로 TI만큼 지나면 M₀ (1 − 2e<sup>−TI/T1</sup>)이 됩니다. 이 값은 TI = T1 × ln 2, 즉 T1의 약 0.69배일 때 0입니다. T1이 가장 짧은 fat이 가장 먼저, CSF가 가장 나중에 0에 이릅니다.',
    '<b>Only a preparation.</b> The 180° pulse is put in front of an ordinary sequence. A spin echo, a fast spin echo or a gradient echo can follow the waiting time. TR and TE of that sequence still act on the image as in 2.1.':
        '<b>준비 단계일 뿐입니다.</b> 이 180° pulse는 보통의 sequence 앞에 덧붙이는 것입니다. TI만큼 기다린 뒤에는 spin echo, fast spin echo, gradient echo 중 어느 것이든 쓸 수 있습니다. TR과 TE가 영상에 미치는 영향은 2.1에서 본 것과 같습니다.',
    '<b>Why is a tissue bright although M points down?</b> The 90° pulse tips an M of −60% just as well as one of +60%. An ordinary image shows only the size of the signal. Step 4 is about this lost sign.':
        '<b>M이 아래를 향하는데 왜 밝을까요?</b> 90° pulse를 주면 −60%인 M도 +60%인 M과 똑같이 기울어집니다. 보통의 영상은 signal의 크기만 보여 줍니다. 이렇게 잃어버린 부호는 4단계에서 다룹니다.',
    '<b>Higher field.</b> T1 of fat, white and grey matter is longer at 3 T than at 1.5 T, so their null points come later. STIR (step 3) therefore needs a longer TI at 3 T: with the values used here about 200 ms instead of 170 ms. T1 of CSF hardly changes, so the TI of FLAIR (step 2) stays about the same if TR is the same.':
        '<b>자기장이 강하면.</b> Fat, white matter, gray matter의 T1은 1.5 T보다 3 T에서 길어서 null point도 늦어집니다. 그래서 STIR(3단계)의 TI는 3 T에서 더 길어야 합니다. 여기서 쓴 값으로는 170 ms 대신 약 200 ms입니다. CSF의 T1은 거의 변하지 않으므로 TR이 같으면 FLAIR(2단계)의 TI도 거의 같습니다.',
    '<b>About the picture.</b> Typical T1 values at 1.5 T. M of every tissue is drawn as a percentage of its own full length. The image also contains proton density and a short TE of 10 ms, always with the same grey scale. TR is taken as very long, so M is complete before the 180° pulse. The slice is that of a real head: a 7 T MRI, split into the four tissues. The scalp counts as fat.':
        '<b>그림에 대하여.</b> 1.5 T에서의 대표적인 T1 값을 썼습니다. 각 조직의 M은 완전히 회복했을 때의 길이를 100%로 하여 그렸습니다. 영상에는 proton density와 10 ms의 짧은 TE도 반영되어 있고, 밝기 기준은 항상 같습니다. TR은 아주 길다고 가정했으므로 180° pulse 직전에 M은 완전히 회복한 상태입니다. Slice는 실제 머리의 7 T MRI를 네 조직으로 나눈 것입니다. Scalp은 fat으로 계산했습니다.',
    'M of four tissues':
        '네 조직의 M',
    'along B₀, 100% = full length':
        'B₀ 방향, 100% = 완전히 회복한 길이',
    'The image now':
        '지금 찍은 영상',
    'brightness = length of the arrow':
        '밝기 = 화살표 길이',
    'M along B₀ after the 180° pulse':
        '180° pulse 이후 B₀ 방향의 M',
    'zero at {0} ms':
        '{0} ms에 0',
    'no readout during the pulse':
        'pulse 중에는 readout 없음',
    'Time after the 180° pulse = TI (ms)':
        '180° pulse 이후 시간 = TI (ms)',
    '<strong>At rest.</strong> M of every tissue points up, along B₀, with its full length.':
        '<strong>시작 상태.</strong> 모든 조직의 M이 완전히 회복한 길이로 B₀ 방향, 즉 위를 향합니다.',
    '<strong>180° pulse.</strong> The pulse turns M over. It is drawn at an angle here, its real length stays the same.':
        '<strong>180° pulse.</strong> M이 뒤집힙니다. 비스듬히 본 그림이라 짧아 보이지만 실제 길이는 그대로입니다.',
    '<strong>Shrinking.</strong> T1 works along B₀ only. M does not swing back. It gets shorter, fastest where T1 is short.':
        '<strong>짧아지는 중.</strong> T1은 B₀ 방향으로만 작용합니다. M은 옆으로 돌지 않고 짧아지기만 하며, T1이 짧은 조직일수록 빨리 짧아집니다.',
    '<strong>Fat is at zero.</strong> A 90° pulse sent now finds nothing to tip: fat gives no signal and is black.':
        '<strong>Fat의 M이 0입니다.</strong> 지금 90° pulse를 주면 기울일 M이 없으므로, fat은 signal을 내지 못해 검게 보입니다.',
    '<strong>White matter is at zero.</strong> A 90° pulse sent now finds nothing to tip: white matter gives no signal and is black.':
        '<strong>White matter의 M이 0입니다.</strong> 지금 90° pulse를 주면 기울일 M이 없으므로, white matter는 signal을 내지 못해 검게 보입니다.',
    '<strong>Grey matter is at zero.</strong> A 90° pulse sent now finds nothing to tip: grey matter gives no signal and is black.':
        '<strong>Gray matter의 M이 0입니다.</strong> 지금 90° pulse를 주면 기울일 M이 없으므로, gray matter는 signal을 내지 못해 검게 보입니다.',
    '<strong>CSF is at zero.</strong> A 90° pulse sent now finds nothing to tip: CSF gives no signal and is black.':
        '<strong>CSF의 M이 0입니다.</strong> 지금 90° pulse를 주면 기울일 M이 없으므로, CSF는 signal을 내지 못해 검게 보입니다.',
    '<strong>One after the other.</strong> Fat has passed zero and grows upward. Next comes white matter, which has a longer T1.':
        '<strong>차례대로 0을 지납니다.</strong> Fat은 0을 지나 위로 길어집니다. 다음은 T1이 더 긴 white matter입니다.',
    '<strong>One after the other.</strong> White matter has passed zero and grows upward. Next comes grey matter, which has a longer T1.':
        '<strong>차례대로 0을 지납니다.</strong> White matter는 0을 지나 위로 길어집니다. 다음은 T1이 더 긴 gray matter입니다.',
    '<strong>Only CSF still points down.</strong> Its T1 is so long that it needs about 3 seconds to reach zero.':
        '<strong>CSF만 아직 아래를 향합니다.</strong> T1이 아주 길어서 0에 이르는 데 약 3초가 걸립니다.',
    '<strong>All point up again.</strong> Every tissue had its own moment at zero. The later you read, the more alike the arrows become.':
        '<strong>모두 다시 위를 향합니다.</strong> 0이 되는 순간은 조직마다 달랐습니다. 늦게 readout할수록 화살표 길이가 서로 비슷해집니다.',

    // ---------- Step 2: FLAIR ----------
    'Which lesions does bright CSF hide?':
        '밝은 CSF는 어떤 lesion을 가릴까요?',
    'On a T2-weighted image CSF and many lesions are both bright. <b>FLAIR</b> (fluid-attenuated inversion recovery) reads the signal when M of CSF is zero. A: a lesion in the white matter, as in 2.1, step 4. B: a lesion just below the cortex. C: an old lacune, a small cavity filled with fluid, with a scar (gliosis) around it.':
        'T2-weighted 영상에서는 CSF도, 많은 lesion도 밝게 보입니다. <b>FLAIR</b>(fluid-attenuated inversion recovery)는 CSF의 M이 0일 때 signal을 읽습니다. A는 2.1의 4단계에서처럼 white matter에 있는 lesion, B는 cortex 바로 아래의 lesion입니다. C는 오래된 lacune으로, 액체로 찬 작은 공간이며 둘레에 scar(gliosis)가 있습니다.',
    'C is bright on the T2-weighted image too. How does it look on FLAIR?':
        'C도 T2-weighted 영상에서는 밝습니다. FLAIR에서는 어떻게 보일까요?',
    'Bright, like A and B':
        'A, B처럼 밝다',
    'Black with a bright rim':
        '검고 테두리만 밝다',
    'Completely black':
        '전체가 검다',
    'The fluid has the T1 of CSF and reaches zero together with it. The scar around it has a shorter T1 and stays bright.':
        '안에 찬 액체는 CSF와 T1이 같아서 CSF와 동시에 0이 됩니다. 둘레의 scar는 T1이 더 짧아서 밝게 남습니다.',
    'Set TI to the null point of CSF':
        'TI를 CSF의 null point로 맞추기',
    '<b>Why is CSF at zero earlier than in step 1?</b> There M was complete before the 180° pulse. Here the 90° pulse uses up M, and CSF grows back only until the next 180° pulse. With TR 9000 and TI 2550 ms it reaches 76%. It is turned over to −76%, not −100%, and needs less time to zero: 2550 instead of 3120 ms. The shorter TR, the shorter the right TI (try TR in More controls). The null point is T1 × ln[2/(1 + e<sup>−TR/T1</sup>)].':
        '<b>CSF가 1단계보다 일찍 0이 되는 이유.</b> 1단계에서는 180° pulse 직전에 M이 완전히 회복해 있었습니다. 여기서는 90° pulse가 M을 다 써 버리고, CSF는 다음 180° pulse 전까지만 회복합니다. TR 9000 ms, TI 2550 ms이면 76%까지 회복합니다. 그래서 −100%가 아니라 −76%로 뒤집히고, 3120 ms가 아니라 2550 ms 만에 0이 됩니다. TR이 짧을수록 알맞은 TI도 짧아집니다(추가 설정에서 TR을 바꿔 보세요). Null point는 T1 × ln[2/(1 + e<sup>−TR/T1</sup>)]입니다.',
    '<b>Why are lesions bright?</b> TE is long, so the image is T2-weighted. The T1 of the lesion (1200 ms here) is much shorter than that of CSF, so its M is already back at 76% when CSF is at zero.':
        '<b>Lesion이 밝은 이유.</b> TE가 길어서 영상은 T2-weighted입니다. Lesion의 T1(여기서는 1200 ms)은 CSF보다 훨씬 짧으므로, CSF가 0일 때 lesion의 M은 이미 76%까지 회복해 있습니다.',
    '<b>When CSF is not black.</b> Blood or much protein in the CSF shortens its T1, and it stays bright: subarachnoid haemorrhage, meningitis. Breathing a high concentration of oxygen under anaesthesia, and contrast agent that has leaked into the CSF, do the same. CSF that flows into the slice after the 180° pulse was never inverted and is bright too, often around the brain stem.':
        '<b>CSF가 검지 않은 경우.</b> CSF에 혈액이나 단백질이 많으면 T1이 짧아져 밝게 남습니다. Subarachnoid hemorrhage와 meningitis가 그렇습니다. 마취 중 고농도 산소를 흡입하거나 조영제가 CSF로 새어 나온 경우에도 마찬가지입니다. 180° pulse 이후에 slice로 흘러 들어온 CSF는 inversion을 겪지 않았으므로 역시 밝게 보입니다. Brain stem 주변에서 흔합니다.',
    '<b>Where FLAIR is weaker.</b> In the posterior fossa and the spinal cord it can miss lesions that a T2-weighted image shows. Read both.':
        '<b>FLAIR가 약한 곳.</b> Posterior fossa와 spinal cord에서는 T2-weighted 영상에 보이는 lesion이 FLAIR에서 보이지 않을 수 있습니다. 두 영상을 함께 판독해야 합니다.',
    '<b>About the picture.</b> Lesions: T1 1200, T2 160 ms, proton density 0.85. All lesion values in this lesson are typical values, not measurements of one patient. The fluid in C has the values of CSF, its rim those of a lesion. Both images have the same TR and a TE of 100 ms. Each has its own grey scale, which stays the same at every TI. The thin dark lines at a short TI: CSF still points down, the tissue beside it up, and inside a shared voxel the two cancel (step 4). On a real fast spin echo the fat of the scalp is brighter than here. The plot shows M at the readout for every possible TI. All other settings stay the same.':
        '<b>그림에 대하여.</b> Lesion의 값은 T1 1200 ms, T2 160 ms, proton density 0.85입니다. 이 강의에 나오는 lesion 값은 모두 대표적인 값이며, 한 환자에서 측정한 값이 아닙니다. C 안의 액체에는 CSF의 값을, 테두리에는 lesion의 값을 썼습니다. 두 영상은 TR이 같고 TE는 100 ms입니다. 밝기 기준은 영상마다 다르지만 TI를 바꿔도 변하지 않습니다. TI가 짧을 때 보이는 가는 검은 선은 아래를 향한 CSF와 위를 향한 조직이 같은 voxel 안에서 상쇄된 것입니다(4단계). 실제 fast spin echo에서는 scalp의 fat이 여기보다 더 밝습니다. 그래프는 가능한 모든 TI에서 readout 순간의 M을 보여 줍니다. 다른 설정은 그대로입니다.',
    'no inversion':
        'inversion 없음',
    '180° pulse first':
        '180° pulse 먼저',
    'M along B₀ at the readout':
        'Readout 순간 B₀ 방향의 M',
    'Time after the 180° pulse (ms)':
        '180° pulse 이후 시간 (ms)',
    '<strong>TI is too short.</strong> M of CSF is still at {0}, so CSF gives signal, and A and B hardly stand out. Make TI longer.':
        '<strong>TI가 너무 짧습니다.</strong> CSF의 M이 아직 {0}이므로 CSF에서 signal이 나오고, A와 B는 잘 구별되지 않습니다. TI를 늘려 보세요.',
    'for every TI':
        '모든 TI에서',
    '<strong>TI is still too short.</strong> M of CSF is at {0}, so CSF is grey, not black. Make TI longer.':
        '<strong>TI가 아직 짧습니다.</strong> CSF의 M이 {0}이므로 CSF가 검지 않고 회색입니다. TI를 더 늘려 보세요.',
    '<strong>At rest.</strong> M of every tissue points up. CSF is not complete yet, because its T1 is long.':
        '<strong>시작 상태.</strong> 모든 조직의 M이 위를 향합니다. CSF는 T1이 길어서 아직 다 회복하지 못했습니다.',
    'no readout yet':
        '아직 readout 전',
    '<strong>TI is too short.</strong> M of CSF is at {0}, so CSF is bright. A and B are darker than white matter, because their M grows back more slowly.':
        '<strong>TI가 너무 짧습니다.</strong> CSF의 M이 {0}이라 CSF가 밝습니다. A와 B는 M의 회복이 느려 white matter보다 어둡습니다.',
    '<strong>Only CSF still points down</strong> ({0}). It is so close to zero that both images show the same order. Shorten TI further.':
        '<strong>CSF만 아직 아래를 향합니다</strong>({0}). 0에 아주 가까워 두 영상의 밝기 순서는 같습니다. TI를 더 줄여 보세요.',
    '<strong>TI is too long.</strong> M of CSF has already grown to {0}, so CSF gives signal again.':
        '<strong>TI가 너무 깁니다.</strong> CSF의 M이 벌써 {0}까지 회복해 CSF에서 다시 signal이 나옵니다.',
    '<strong>CSF is black.</strong> A and B stand out now. C has turned black except for its rim: its fluid has the T1 of CSF.':
        '<strong>CSF가 검습니다.</strong> 이제 A와 B가 뚜렷합니다. C는 테두리만 남고 검게 변했습니다. 안에 찬 액체의 T1이 CSF와 같기 때문입니다.',

    // ---------- Step 3: STIR ----------
    'STIR makes fat black. Can it make a lesion black too?':
        'Fat을 검게 만드는 STIR, lesion도 검게 만들 수 있을까요?',
    'Fatty bone marrow is bright and can mask a lesion. <b>STIR</b> (short TI inversion recovery) reads the signal when M of fat is zero. Now shorten the T1 of the lesion, as subacute blood or a contrast agent does.':
        'Fat이 많은 bone marrow는 밝아서 lesion을 가릴 수 있습니다. <b>STIR</b>(short TI inversion recovery)는 fat의 M이 0일 때 signal을 읽습니다. 이제 subacute hemorrhage나 조영제처럼 lesion의 T1을 줄여 보세요.',
    'The T1 of the lesion falls from 1000 to 250 ms, like that of fat. How does it look on STIR then?':
        'Lesion의 T1이 1000 ms에서 fat과 같은 250 ms로 짧아집니다. STIR에서는 어떻게 보일까요?',
    'Even brighter':
        '더 밝아진다',
    'It disappears':
        '사라진다',
    'The same as before':
        '그대로이다',
    'STIR removes a T1, not a substance. Everything with a T1 near that of fat is at zero at the same moment.':
        'STIR는 특정한 물질이 아니라 특정한 T1을 지웁니다. T1이 fat과 비슷하면 무엇이든 fat과 같은 순간에 0이 됩니다.',
    'Shorten T1':
        'T1 줄이기',
    '<b>Why are oedema and tumours so bright on STIR?</b> At a TI of 170 ms most tissues are still below zero. A lesion with a long T1 is further below than normal tissue, so it gives more signal, and a long T2 adds to it. Most lesions have both.':
        '<b>Edema와 tumor가 STIR에서 아주 밝은 이유.</b> TI가 170 ms이면 대부분의 조직은 아직 0보다 아래에 있습니다. T1이 긴 lesion은 정상 조직보다 더 아래에 있어 signal이 크고, T2까지 길면 signal은 더 커집니다. 대부분의 lesion은 T1과 T2가 모두 깁니다.',
    '<b>Dark on STIR is no proof of fat.</b> Blood that is a few weeks old (methaemoglobin) and fluid rich in protein have a short T1 too and can be dark.':
        '<b>STIR에서 어둡다고 모두 fat은 아닙니다.</b> 몇 주 지난 hemorrhage(methemoglobin)나 단백질이 많은 액체도 T1이 짧아서 어둡게 보일 수 있습니다.',
    '<b>After gadolinium.</b> How much signal is lost depends on the uptake. With a usual dose many lesions get darker on STIR, with a strong uptake they can disappear. Use a method that finds fat by its frequency instead.':
        '<b>Gadolinium 조영제를 준 뒤에는.</b> Signal이 얼마나 줄어드는지는 조영제가 얼마나 들어왔는지에 달려 있습니다. 보통 용량에서는 많은 lesion이 STIR에서 어두워지고, 조영제가 많이 들어오면 사라질 수도 있습니다. 그래서 조영 후에는 fat을 frequency로 구별하는 방법을 씁니다.',
    '<b>Three ways to suppress fat.</b> Fat precesses about 3.5 ppm more slowly than water, 220 Hz at 1.5 T (Part 6, step 1). <b>Fat saturation</b> sends a pulse at the frequency of fat just before the sequence, so fat has no M left to tip. <b>Dixon</b> takes images in which water and fat point the same way and opposite ways, and calculates an image of water alone. Neither removes a lesion with a short T1. But fat saturation needs an even field, while Dixon copes better with an uneven one. <b>STIR</b> does not depend on the frequency, so it also works near metal, at the neck and in a large field of view. The price is signal: all other tissues are read before M is complete.':
        '<b>Fat을 지우는 세 가지 방법.</b> Fat은 물보다 약 3.5 ppm, 1.5 T에서는 약 220 Hz 느리게 precession합니다(Part 6, 1단계). <b>Fat saturation</b>은 sequence 바로 앞에서 fat의 frequency에 맞춘 pulse를 주어 fat에 기울일 M을 남기지 않습니다. <b>Dixon</b>은 물과 fat이 같은 방향일 때와 반대 방향일 때의 영상을 얻어 물만 나타낸 영상을 계산합니다. 둘 다 T1이 짧은 lesion을 지우지 않습니다. 다만 fat saturation은 자기장이 고르지 않으면 잘 되지 않고, Dixon은 영향을 덜 받습니다. <b>STIR</b>는 frequency와 관계가 없어서 금속 주변, 목, 넓은 FOV에서도 fat을 잘 지웁니다. 대신 다른 조직도 M이 다 회복하기 전에 readout하므로 signal이 줄어듭니다.',
    '<b>About the picture.</b> A drawn sagittal lumbar spine with typical values at 1.5 T. The marrow is taken as pure fat. Real marrow also contains water, so it is dark grey rather than black on STIR. On a real fast spin echo fat is brighter still. The lesion keeps its T2 of 100 ms. Discs have the values of muscle, nerve roots those of white matter. Both images have the same grey scale.':
        '<b>그림에 대하여.</b> 직접 그린 lumbar spine sagittal 그림에 1.5 T의 대표적인 값을 넣어 계산했습니다. Bone marrow는 모두 fat으로 보았습니다. 실제 bone marrow에는 물도 있어 STIR에서 완전히 검지 않고 짙은 회색으로 보입니다. 실제 fast spin echo에서는 fat이 더 밝습니다. Lesion의 T2는 100 ms로 고정했습니다. Disc에는 근육의 값을, nerve root에는 white matter의 값을 썼습니다. 두 영상의 밝기 기준은 같습니다.',
    'Without inversion':
        'Inversion 없음',
    'the same with a 180° pulse before it':
        '같은 설정, 180° pulse 추가',
    'Signal of the lesion':
        'Lesion의 signal',
    'Lesion before':
        '처음의 lesion',
    'T1 of the lesion (ms)':
        'Lesion의 T1 (ms)',
    '<strong>TI is too short.</strong> M of fat is still at {0}, so fat and marrow give signal.':
        '<strong>TI가 너무 짧습니다.</strong> Fat의 M이 아직 {0}이므로 fat과 marrow에서 signal이 나옵니다.',
    '<strong>TI is too long for fat.</strong> M of fat has already grown to {0}, so fat and marrow give signal again.':
        '<strong>Fat을 지우기에는 TI가 너무 깁니다.</strong> Fat의 M이 벌써 {0}까지 회복해 fat과 marrow에서 다시 signal이 나옵니다.',
    '<strong>Before.</strong> Without inversion both marrow and lesion are bright. On STIR the marrow is black, and the lesion is the brightest thing in the bone.':
        '<strong>시작 상태.</strong> Inversion이 없으면 marrow와 lesion이 모두 밝습니다. STIR에서는 marrow가 검어서, 뼈 안에서 lesion이 가장 밝습니다.',
    '<strong>T1 gets shorter.</strong> It has fallen to {0} ms. The curve of the lesion moves toward that of fat, and the lesion fades on STIR.':
        '<strong>T1이 짧아지는 중.</strong> 지금은 {0} ms입니다. Lesion의 곡선이 fat의 곡선에 가까워지면서 STIR에서 lesion이 어두워집니다.',
    '<strong>The lesion is gone on STIR.</strong> It has the T1 of fat, so both are at zero together. That is why STIR is not used after gadolinium (2.3).':
        '<strong>STIR에서 lesion이 사라졌습니다.</strong> T1이 fat과 같아 둘이 동시에 0이 됩니다. 그래서 gadolinium 조영제를 준 뒤에는 STIR를 쓰지 않습니다(2.3).',

    // ---------- Step 4: Lost sign ----------
    'Does this tissue point up or down?':
        'M은 위아래 중 어디를 향할까요?',
    'After a 180° pulse some tissues may still point down when the signal is read. An ordinary image (<b>magnitude</b>) shows only how long M is, not where it points. An image that keeps the sign is called <b>PSIR</b> (phase-sensitive inversion recovery).':
        '180° pulse를 준 뒤 signal을 읽을 때, 일부 조직의 M은 아직 아래를 향할 수 있습니다. 보통의 영상(<b>magnitude</b>)은 M의 길이만 보여 주고 방향은 보여 주지 않습니다. 부호까지 살린 영상이 <b>PSIR</b>(phase-sensitive inversion recovery)입니다.',
    'In the brain you shorten TI from 1000 to 400 ms. How does the magnitude image look then?':
        '뇌에서 TI를 1000 ms에서 400 ms로 줄입니다. Magnitude 영상은 어떻게 보일까요?',
    'Still T1-weighted: white matter brightest, CSF dark':
        '여전히 T1-weighted: white matter가 가장 밝고 CSF는 어둡다',
    'Like a T2-weighted image: CSF brightest, white matter dark':
        'T2-weighted 영상처럼: CSF가 가장 밝고 white matter는 어둡다',
    'Everything is black':
        '모두 검다',
    'At 400 ms white matter is at zero, while grey matter and CSF still point down. The magnitude image shows only how long M is, so CSF is brightest. Compare the PSIR image: it keeps the sign.':
        '400 ms에서 white matter는 0이고 gray matter와 CSF는 아직 아래를 향합니다. Magnitude 영상은 M의 길이만 보여 주므로 CSF가 가장 밝습니다. 부호가 남아 있는 PSIR 영상과 비교해 보세요.',
    'Object':
        '예시',
    'Brain':
        '뇌',
    'Heart, infarct after contrast (2.3)':
        '심장, 조영 후 infarct (2.3)',
    '<b>How does the scanner know the sign?</b> It acquires a second image with M upright as a reference. A signal from an M that points down has the opposite phase (180°).':
        '<b>스캐너는 부호를 어떻게 알까요?</b> M이 위를 향할 때 영상을 하나 더 얻어 기준으로 삼습니다. 아래를 향한 M에서 나온 signal은 phase가 반대(180°)입니다.',
    '<b>MPRAGE.</b> The usual 3D T1-weighted image of the brain is also an inversion recovery: a 180° pulse, a wait of about 1000 ms, then a train of fast gradient echoes with small flip angles (Part 1, step 7). At this TI white and grey matter are above zero and CSF is close to zero, so a magnitude image is enough.':
        '<b>MPRAGE.</b> 뇌에서 흔히 쓰는 3D T1-weighted 영상도 inversion recovery입니다. 180° pulse를 주고 약 1000 ms를 기다린 뒤, flip angle이 작은 gradient echo를 빠르게 이어서 얻습니다(Part 1, 7단계). 이 TI에서는 white matter와 gray matter가 0보다 위에 있고 CSF는 0에 가까우므로 magnitude 영상으로 충분합니다.',
    '<b>Late enhancement of the heart.</b> Ten minutes after the injection an infarct holds more contrast agent than normal myocardium. Its T1 is shorter, so it crosses zero first. The TI that makes normal myocardium black changes with dose and time, so it is usually looked for with a quick series of test images (TI scout). PSIR keeps the infarct brighter than normal myocardium even if TI is somewhat off.':
        '<b>심장의 late enhancement.</b> 조영제를 주입하고 10분이 지나면 infarct에는 정상 myocardium보다 조영제가 더 많이 남아 있습니다. T1이 더 짧으므로 먼저 0을 지납니다. 정상 myocardium이 검어지는 TI는 용량과 시간에 따라 달라서, 보통 TI를 바꿔 가며 빠르게 찍는 시험 영상(TI scout)으로 찾습니다. PSIR에서는 TI가 조금 맞지 않아도 infarct가 정상 myocardium보다 밝습니다.',
    '<b>Dark lines.</b> Where one tissue points up and its neighbour down, the two cancel inside the voxels along the border. In the brain at a TI near 490 ms the magnitude image shows this line between white and grey matter.':
        '<b>검은 선.</b> 한 조직은 위를, 이웃한 조직은 아래를 향하면 경계의 voxel 안에서 둘이 상쇄됩니다. 뇌에서 TI를 490 ms 근처로 맞추면 magnitude 영상의 white matter와 gray matter 사이에 이 선이 보입니다.',
    '<b>About the picture.</b> Heart: short axis, LV and RV are the left and right ventricle. T1 after contrast: infarct 270, blood 320, normal myocardium 450 ms (typical at 1.5 T). A 180° pulse every 1800 ms (heart, every second beat) or 2400 ms (brain). TE is left out. The readout counts as one 90° pulse that uses up M, as in step 2. The grey scale is the same at every TI. On PSIR the background is grey, because it is noise around zero. The heart comes from a real MRI (King’s College London, Medical Segmentation Decathlon, CC BY-SA 4.0). The infarct in it is simulated, and fat is suppressed.':
        '<b>그림에 대하여.</b> 심장은 short axis 영상이며, LV와 RV는 left ventricle과 right ventricle입니다. 조영 후 T1은 infarct 270 ms, 혈액 320 ms, 정상 myocardium 450 ms로 두었습니다(1.5 T의 대표적인 값). 180° pulse 간격은 심장에서 1800 ms(심박 두 번마다), 뇌에서 2400 ms입니다. TE의 영향은 뺐습니다. Readout은 2단계처럼 M을 모두 써 버리는 90° pulse 하나로 계산했습니다. 밝기 기준은 모든 TI에서 같습니다. PSIR의 배경이 회색인 것은 0을 중심으로 한 noise이기 때문입니다. 심장은 실제 MRI입니다(King’s College London, Medical Segmentation Decathlon, CC BY-SA 4.0). 그 안의 infarct는 시뮬레이션으로 넣었고, fat suppression을 적용했습니다.',
    'Magnitude image':
        'Magnitude 영상',
    'size only':
        '크기만',
    'PSIR image':
        'PSIR 영상',
    'size and sign, grey = 0':
        '크기와 부호, 회색 = 0',
    'Size of the signal at each TI':
        'TI에 따른 signal 크기',
    'The same signal with its sign':
        '같은 signal, 부호 포함',
    'Size':
        '크기',
    '<strong>Nothing is lost here.</strong> White and grey matter point up, CSF is close to zero: both images show the same order. Now shorten TI and compare them.':
        '<strong>여기서는 잃는 정보가 없습니다.</strong> White matter와 gray matter는 위를 향하고 CSF는 0에 가까워 두 영상의 밝기 순서가 같습니다. 이제 TI를 줄이면서 비교해 보세요.',
    '<strong>Only CSF still points down</strong> ({0}). On the magnitude image it is brighter than grey matter, on PSIR it is darkest.':
        '<strong>CSF만 아직 아래를 향합니다</strong>({0}). Magnitude 영상에서는 gray matter보다 밝고, PSIR에서는 가장 어둡습니다.',
    '<strong>All point up.</strong> Both images show the same order. The sign makes no difference.':
        '<strong>모두 위를 향합니다.</strong> 두 영상에서 밝기 순서가 같습니다. 부호가 있든 없든 차이가 없습니다.',
    '<strong>White and grey matter look alike</strong> on the magnitude image: {0} and {1}. A dark line runs between them, where the two signs share a voxel and cancel.':
        '<strong>Magnitude 영상에서 white matter와 gray matter가 비슷합니다</strong>({0}, {1}). 둘 사이에는 부호가 반대인 signal이 한 voxel에서 상쇄되어 검은 선이 생깁니다.',
    '<strong>Grey matter is close to zero</strong> and darkest on the magnitude image. CSF still points down: it gives signal there but is darkest on PSIR.':
        '<strong>Gray matter가 0에 가까워</strong> magnitude 영상에서 가장 어둡습니다. CSF는 아직 아래를 향하므로 magnitude 영상에서는 signal을 내지만 PSIR에서는 가장 어둡습니다.',
    '<strong>Upside-down contrast.</strong> Inside the skull CSF is now brightest on the magnitude image and white matter darkest. PSIR shows the right order: white matter brightest, CSF darkest.':
        '<strong>Contrast 역전.</strong> Magnitude 영상의 두개골 안에서는 CSF가 가장 밝고 white matter가 가장 어둡습니다. PSIR은 올바른 순서로 white matter가 가장 밝고 CSF가 가장 어둡습니다.',
    '<strong>The right TI.</strong> Normal myocardium is at zero: black on the magnitude image, as grey as the background on PSIR. The infarct is brightest on both. Now shorten TI.':
        '<strong>알맞은 TI.</strong> 정상 myocardium이 0이라 magnitude 영상에서는 검고, PSIR에서는 배경과 같은 회색입니다. Infarct는 두 영상 모두에서 가장 밝습니다. 이제 TI를 줄여 보세요.',
    '<strong>TI is longer than needed.</strong> All three point up, so both images show the same order. Normal myocardium is grey on the magnitude image.':
        '<strong>TI가 필요 이상으로 깁니다.</strong> 셋 다 위를 향하므로 두 영상에서 밝기 순서가 같습니다. Magnitude 영상에서 정상 myocardium은 회색입니다.',
    '<strong>All three point down.</strong> Normal myocardium is furthest below zero: brightest on the magnitude image, and the infarct is darkest. PSIR keeps the right order.':
        '<strong>셋 다 아래를 향합니다.</strong> 0에서 가장 먼 정상 myocardium이 magnitude 영상에서 가장 밝고 infarct가 가장 어둡습니다. PSIR에서는 순서가 올바릅니다.',
    '<strong>The infarct almost hides.</strong> It is at {0}, normal myocardium at {1}: nearly the same brightness. Only a dark line, where the two signs cancel, marks its edge.':
        '<strong>Infarct가 거의 숨습니다.</strong> Infarct는 {0}, 정상 myocardium은 {1}이라 밝기가 거의 같습니다. 두 부호가 상쇄된 검은 선만 경계를 보여 줍니다.',
    '<strong>Reversed contrast.</strong> Normal myocardium ({0}) is brighter than the infarct ({1}) on the magnitude image. PSIR keeps the right order.':
        '<strong>Contrast 역전.</strong> Magnitude 영상에서 정상 myocardium({0})이 infarct({1})보다 밝습니다. PSIR에서는 순서가 올바릅니다.',
    '<strong>TI is a little short.</strong> Normal myocardium ({0}) is grey instead of black on the magnitude image. On PSIR it is the darkest tissue.':
        '<strong>TI가 조금 짧습니다.</strong> Magnitude 영상에서 정상 myocardium({0})이 검지 않고 회색입니다. PSIR에서는 가장 어두운 조직입니다.',
    'Continue: 2.3 Contrast agents →':
        '이어서: 2.3 Contrast agents →',

    // ---------- Extra step: Double inversion ----------
    'Can two tissues be black at once?':
        '두 조직을 한꺼번에 지울 수 있을까요?',
    'One 180° pulse has one TI and nulls one T1. <b>Double inversion recovery (DIR)</b> uses two 180° pulses. The first one is timed here so that CSF is always at zero at the readout (90° pulse). You choose the second one. A and B are lesions inside the cortex.':
        '180° pulse 하나로는 한 가지 T1만 지울 수 있습니다. <b>Double inversion recovery(DIR)</b>는 180° pulse를 두 번 씁니다. 첫 번째 시점은 readout(90° pulse) 때 CSF가 0이 되도록 자동으로 맞춰집니다. 두 번째 시점을 정해 보세요. A와 B는 cortex 안의 lesion입니다.',
    'When must the second 180° pulse come, so that white matter is black as well?':
        'White matter까지 검게 만들려면 두 번째 180° pulse를 언제 주어야 할까요?',
    'Right after the first one':
        '첫 번째 pulse 직후',
    'About 400 ms before the readout':
        'Readout 약 400 ms 전',
    'Right before the readout':
        'Readout 직전',
    'White matter needs about 0.69 × 600 ms, some 400 ms, from −100% to zero. The first pulse comes so early that CSF reaches zero at the same moment.':
        'White matter가 −100%에서 0까지 가는 데 0.69 × 600 ms, 즉 약 400 ms가 걸립니다. 첫 번째 pulse는 CSF도 같은 순간에 0이 되도록 훨씬 일찍 줍니다.',
    'Play both pulses':
        '두 pulse 재생',
    'Second 180° pulse before the readout':
        '두 번째 180° pulse부터 readout까지',
    '<b>Two unknowns, two equations.</b> M of CSF and M of white matter must both be zero at the readout. For TR 9000 ms the two pulses then come 3300 and 410 ms before it. The second time is close to the null point of white matter alone (0.69 × 600 ms).':
        '<b>미지수 둘, 식 둘.</b> Readout 때 CSF의 M과 white matter의 M이 모두 0이어야 합니다. TR이 9000 ms이면 두 pulse는 readout 3300 ms 전과 410 ms 전에 옵니다. 두 번째 시간은 white matter만의 null point(0.69 × 600 ms)와 비슷합니다.',
    '<b>What it is for.</b> Lesions in the cortex, for example in multiple sclerosis. On FLAIR such a lesion is only 1.4 times as bright as the cortex around it, on DIR (at 410 ms) 1.9 times, and white matter no longer distracts.':
        '<b>쓰임새.</b> Multiple sclerosis처럼 cortex 안에 생긴 lesion을 찾을 때 씁니다. 이런 lesion은 FLAIR에서 주변 cortex의 1.4배 밝기에 그치지만, DIR(410 ms)에서는 1.9배 밝고 white matter의 방해도 없습니다.',
    '<b>The price.</b> Only a quarter to a third of M is left at the readout, so the images are noisy. Flow and an uneven B₁ field cause artifacts. In practice DIR is read together with FLAIR.':
        '<b>단점.</b> Readout 때 남은 M이 1/4에서 1/3 정도뿐이라 영상에 noise가 많습니다. 흐름과 고르지 않은 B₁ 때문에 artifact도 생깁니다. 실제로는 DIR을 FLAIR와 함께 판독합니다.',
    '<b>About the picture.</b> Typical values at 1.5 T; lesion T1 1200, T2 160 ms, TE 100 ms. Fat is suppressed in both images. FLAIR: TR 9000, TI 2550 ms. DIR is averaged twice. Each image has its own grey scale.':
        '<b>그림에 대하여.</b> 1.5 T의 대표적인 값을 썼습니다. Lesion의 T1은 1200 ms, T2는 160 ms이고 TE는 100 ms입니다. 두 영상 모두 fat suppression을 적용했습니다. FLAIR는 TR 9000 ms, TI 2550 ms입니다. DIR은 두 번 얻어 평균했습니다. 밝기 기준은 영상마다 다릅니다.',
    'M of each tissue':
        '각 조직의 M',
    'one inversion':
        'inversion 한 번',
    'two inversions':
        'inversion 두 번',
    'M along B₀':
        'B₀ 방향의 M',
    'First 180° pulse':
        '첫 번째 180° pulse',
    'Second 180° pulse':
        '두 번째 180° pulse',
    'Time from the readout (ms)':
        'Readout 기준 시간 (ms)',
    '<strong>CSF is black on DIR, but white matter gives signal.</strong> Move the second pulse until both are black.':
        '<strong>DIR에서 CSF는 검지만 white matter는 signal을 냅니다.</strong> 둘 다 검어질 때까지 두 번째 pulse를 옮겨 보세요.',
    '<strong>CSF and white matter are black on DIR.</strong> The cortex and its lesions remain. Play both pulses to see how.':
        '<strong>DIR에서 CSF와 white matter가 모두 검습니다.</strong> Cortex와 그 안의 lesion만 남았습니다. 두 pulse를 재생해 과정을 확인해 보세요.',
    '<strong>First 180° pulse.</strong> M of every tissue is turned over.':
        '<strong>첫 번째 180° pulse.</strong> 모든 조직의 M이 뒤집힙니다.',
    '<strong>A long wait.</strong> Until the second pulse white matter gets to {0}, CSF only to {1}.':
        '<strong>긴 대기.</strong> 두 번째 pulse 전까지 white matter는 {0}, CSF는 겨우 {1}까지 회복합니다.',
    '<strong>Second 180° pulse.</strong> Everything is turned over again: white matter goes to {0}, CSF to {1}.':
        '<strong>두 번째 180° pulse.</strong> 모두 다시 뒤집힙니다. White matter는 {0}, CSF는 {1}이 됩니다.',
    '<strong>A short wait.</strong> White matter starts far from zero and moves fast, CSF starts close to zero and moves slowly.':
        '<strong>짧은 대기.</strong> White matter는 0에서 멀리 출발해 빠르게, CSF는 0 가까이에서 출발해 느리게 움직입니다.',
    '<strong>Readout.</strong> CSF and white matter reach zero together. Grey matter and the lesion are still below zero, so only they give signal.':
        '<strong>Readout.</strong> CSF와 white matter가 함께 0에 이릅니다. Gray matter와 lesion은 아직 0보다 아래에 있어 이 둘만 signal을 냅니다.',
    '<strong>Readout.</strong> CSF is at zero, but white matter is at {0}, so it gives signal on DIR.':
        '<strong>Readout.</strong> CSF는 0이지만 white matter는 {0}이므로 DIR에서 signal을 냅니다.'
}, [
    '<span class="highlight">Inversion</span> Recovery',
    'Null point',
    'FLAIR',
    'STIR',
    'DIR',
    'Double inversion',
    'Fat',
    'Fat, marrow',
    'White matter',
    'Gray matter',
    'White',            // "White matter" on two lines
    'Gray',
    'matter',
    'CSF',
    'Lesion',
    'Infarct',
    'T2-weighted',
    'PSIR',
    'M = 0',
    '180° pulse',
    'TI (ms)',
    'TI = {0} ms',
    'TI {0} ms',
    'T1 {0} ms',
    'TR 4000, TE 30 ms'
]);
