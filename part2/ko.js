/**
 * Korean text of Part 2.1. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2.1: Tissue Contrast | MR Physics Simulation':
        'Part 2.1: Tissue Contrast | MR Physics 시뮬레이션',
    'Why the same tissue is bright on one image and dark on another':
        '같은 조직이 어떤 영상에서는 밝고 어떤 영상에서는 어두운 이유',

    // Bars, image and plots
    'Grey matter':
        'Gray matter',
    'Grey':
        'Gray',
    'grey matter':
        'gray matter',
    'not grown back (T1)':
        '회복 안 됨 (T1)',
    'not back':
        '회복 안 됨',
    'not used (flip angle)':
        '쓰지 않음 (flip angle)',
    'not used':
        '쓰지 않음',
    'faded by TE (T2)':
        'TE 동안 감소 (T2)',
    'faded by TE (T2*)':
        'TE 동안 감소 (T2*)',
    'faded':
        '감소',
    'all protons (proton density)':
        '전체 proton (proton density)',
    'all protons':
        '전체 proton',
    'black':
        '검정',
    'white':
        '흰색',
    'The image':
        '영상',

    // Step 1
    'TR and T1':
        'TR과 T1',
    'Every tissue gets the same pulse. Why is one bright and another dark?':
        '모든 조직에 같은 pulse를 주는데 왜 밝기가 다를까요?',
    'An image needs many pulses. Each 90° pulse uses up the M along B₀, and M has to grow back before the next one (T1, Part 1, step 1). The time between two pulses is TR. Every tissue grows back at its own speed.':
        '영상 하나를 얻는 동안 pulse를 여러 번 줍니다. 90° pulse는 B₀ 방향의 M을 모두 써 버리고, M은 다음 pulse 전까지 다시 회복합니다(T1, Part 1, 1단계). Pulse 사이의 시간이 TR입니다. 회복 속도는 조직마다 다릅니다.',
    'The next pulse comes early, after 500 ms. Which tissue gives the most signal?':
        '다음 pulse를 500 ms 만에 일찍 줍니다. Signal이 가장 큰 조직은 무엇일까요?',
    'CSF, because it has the most protons':
        'CSF, proton이 가장 많으므로',
    'Fat, because it grows back fastest':
        'Fat, 가장 빨리 회복하므로',
    'All give the same':
        '모두 같다',
    'Fat has the shortest T1: 86% of its M is back after 500 ms. CSF has the most protons, but only 11% of its M is back.':
        'Fat은 T1이 가장 짧아 500 ms 뒤에 M의 86%가 회복됩니다. CSF는 proton이 가장 많지만 M의 11%만 회복됩니다.',
    'Wait for the next pulse':
        '다음 pulse까지 기다리기',
    '<b>TR sets the T1 contrast.</b> At the next 90° pulse a tissue has got back 1 − e<sup>−TR/T1</sup> of its M. With a short TR this differs strongly between tissues, with a very long TR it is nearly 1 for all.':
        '<b>T1 contrast는 TR이 정합니다.</b> 다음 90° pulse를 줄 때까지 조직은 M의 1 − e<sup>−TR/T1</sup>만큼 회복합니다. TR이 짧으면 이 값이 조직마다 크게 다르고, TR이 아주 길면 모두 1에 가까워집니다.',
    '<b>How to read the bars.</b> The dashed outline is the proton density: all the signal a tissue could give. The hatched part is lost, the solid part is the signal. Its height is the brightness in the image. The strip at the left shows which height is black and which is white.':
        '<b>막대 읽는 법.</b> 점선 테두리는 proton density, 곧 그 조직이 낼 수 있는 signal 전체입니다. 빗금 친 부분은 잃은 양이고 채워진 부분이 signal입니다. 채워진 높이가 영상의 밝기가 됩니다. 왼쪽 띠는 어느 높이가 검은색이고 어느 높이가 흰색인지 보여 줍니다.',
    '<b>Why some images are grainy.</b> The receiver noise is the same in every image. The weaker the signal, the more you see of it.':
        '<b>거친 영상이 생기는 이유.</b> Receiver noise의 크기는 어느 영상에서나 같습니다. Signal이 약할수록 noise가 더 잘 보입니다.',
    '<b>In the clinic.</b> A T1-weighted spin echo at 1.5 T uses a TR of about 400 to 700 ms and a TE of 10 to 20 ms.':
        '<b>임상 영상.</b> 1.5 T의 T1-weighted spin echo에서는 TR을 약 400~700 ms, TE를 10~20 ms로 씁니다.',
    '<b>About the model.</b> Typical T1, T2 and proton density at 1.5 T. The signal is read right after the pulse here; the echo time follows in the next step. The slice is that of a real head: a 7 T MRI, split into the four tissues. The scalp counts as fat. The thalamus and the globus pallidus come out almost like white matter.':
        '<b>모델에 대하여.</b> 1.5 T에서의 대표적인 T1, T2, proton density 값을 썼습니다. 여기서는 pulse 직후에 signal을 읽는다고 봅니다. Echo time은 다음 단계에서 다룹니다. Slice는 실제 머리의 7 T MRI를 네 조직으로 나눈 것입니다. Scalp은 fat으로 계산했습니다. Thalamus와 globus pallidus는 white matter와 거의 같게 나옵니다.',
    'How much of each tissue can give signal?':
        '조직마다 signal을 얼마나 낼 수 있을까요?',
    'M grows back along B₀':
        'B₀ 방향 M의 회복',
    'if the pulse came after {0} ms':
        '{0} ms 만에 pulse를 준다면',
    'Time since the last 90° pulse (ms)':
        '직전 90° pulse 이후 시간 (ms)',
    'M along B₀':
        'B₀ 방향 M',
    'next 90° pulse':
        '다음 90° pulse',
    '<strong>Right after a 90° pulse.</strong> The pulse has used up the M along B₀, so every bar is empty. A second pulse now would give no signal.':
        '<strong>90° pulse 직후.</strong> Pulse가 B₀ 방향의 M을 모두 써서 막대가 다 비어 있습니다. 지금 다시 pulse를 주면 signal이 없습니다.',
    '<strong>Growing back.</strong> Fat fills fastest, CSF slowest. The image shows what you would get if the next pulse came now.':
        '<strong>회복하는 중.</strong> Fat이 가장 빨리, CSF가 가장 느리게 차오릅니다. 지금 다음 pulse를 주면 얻게 될 영상입니다.',
    '<strong>The next 90° pulse.</strong> It comes after TR = {0} ms and turns into signal whatever has grown back until then.':
        '<strong>다음 90° pulse.</strong> TR = {0} ms가 지나 pulse를 주면 그때까지 회복된 만큼이 signal이 됩니다.',
    '<strong>T1-weighted, but with little signal.</strong> After {0} ms even fat is back to only {1}, white matter to {2}. The image is grainy.':
        '<strong>T1-weighted이지만 signal이 적습니다.</strong> {0} ms 동안 fat도 {1}, white matter는 {2}만 회복됩니다. 영상이 거칩니다.',
    '<strong>T1-weighted.</strong> After {0} ms fat is back to {1}, white matter to {2}, CSF only to {3}. A short T1 makes a tissue bright, a long T1 makes it dark.':
        '<strong>T1-weighted.</strong> {0} ms 동안 fat은 {1}, white matter는 {2}, CSF는 {3}만 회복됩니다. T1이 짧으면 밝고 길면 어둡습니다.',
    '<strong>In between.</strong> Grey and white matter now look alike: white matter grows back faster, but grey matter has more protons.':
        '<strong>중간 단계.</strong> Gray matter와 white matter의 밝기가 비슷해집니다. White matter가 더 빨리 회복하지만 proton은 gray matter에 더 많기 때문입니다.',
    '<strong>Long TR.</strong> Fat, white and grey matter are almost completely back, so T1 hardly matters for them. Only CSF still lags behind, at {0}.':
        '<strong>긴 TR.</strong> Fat, white matter, gray matter는 거의 다 회복되어 T1의 영향이 거의 없습니다. CSF만 아직 {0}에 머물러 있습니다.',

    // Step 2
    'TE and T2':
        'TE와 T2',
    'Why is the same CSF bright on another image?':
        '같은 CSF가 다른 영상에서는 왜 밝을까요?',
    'Now TR is long, so fat, white and grey matter are nearly back before each pulse. What you change here is the echo time TE: the time from the pulse to the echo that the scanner reads (Part 1, step 5). Make TE longer and watch the bars.':
        '이번에는 TR이 길어서 fat, white matter, gray matter가 pulse 전에 거의 다 회복됩니다. 여기서 바꾸는 것은 echo time TE, 곧 pulse부터 스캐너가 읽는 echo까지의 시간입니다(Part 1, 5단계). TE를 늘리면서 막대를 살펴보세요.',
    'The signal is read 100 ms after the pulse instead of at once. What has happened to the signal of CSF?':
        'Pulse 직후가 아니라 100 ms 뒤에 signal을 읽습니다. 그동안 CSF의 signal은 어떻게 되었을까요?',
    'It has grown, that is why CSF is bright':
        '커졌다. 그래서 CSF가 밝다',
    'It is nearly the same, but the others have faded':
        '거의 그대로인데 다른 조직이 줄었다',
    'It has faded as fast as the others':
        '다른 조직만큼 빨리 줄었다',
    'Nothing gets brighter by waiting. CSF keeps 96% of its signal, white matter only 29%, so CSF is what remains bright. Fat fades too on this spin echo; on the usual fast spin echo it stays bright (Explain more).':
        '기다린다고 밝아지는 조직은 없습니다. CSF는 signal의 96%가 남고 white matter는 29%만 남습니다. 그래서 CSF가 밝게 보입니다. 이 spin echo에서는 fat도 어두워지지만, 흔히 쓰는 fast spin echo에서는 밝게 남습니다(자세히 보기).',
    'Make TE longer':
        'TE 늘리기',
    '<b>TE sets the T2 contrast.</b> At the echo a tissue has kept e<sup>−TE/T2</sup> of its signal. Together with step 1: S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup>.':
        '<b>T2 contrast는 TE가 정합니다.</b> Echo 때 조직에는 signal의 e<sup>−TE/T2</sup>만큼 남습니다. 1단계와 합치면 S = PD · (1 − e<sup>−TR/T1</sup>) · e<sup>−TE/T2</sup>입니다.',
    '<b>Why T2 and not T2*.</b> This is a spin echo. Its 180° pulse at TE/2 undoes the effect of field inhomogeneity (Part 1, step 5).':
        '<b>T2*가 아니라 T2인 이유.</b> 이 영상은 spin echo입니다. TE/2에 주는 180° pulse가 자기장 불균일의 효과를 되돌립니다(Part 1, 5단계).',
    '<b>Contrast costs signal.</b> A later echo separates the tissues better, but all of them have less signal. A TE of 80 to 120 ms is the usual compromise in the brain, with a TR of 3000 ms or more.':
        '<b>Contrast를 얻으면 signal이 줄어듭니다.</b> TE가 길수록 조직이 더 잘 구별되지만 모든 조직의 signal이 줄어듭니다. 뇌에서는 보통 TR 3000 ms 이상에 TE 80~120 ms를 씁니다.',
    '<b>The window.</b> At the end white is set a little above the brightest brain tissue, so the image is bright again although the signals have dropped. You do the same when you set the window at the workstation. Scalp fat may be saturated.':
        '<b>Window.</b> 마지막에 뇌에서 가장 밝은 조직보다 조금 높은 값을 흰색으로 정합니다. 그래서 signal이 줄었는데도 영상이 다시 밝아집니다. 판독할 때 window를 조절하는 것과 같습니다. Scalp fat은 완전히 하얗게 보일 수 있습니다.',
    '<b>Fat on real images.</b> Most T2-weighted images today are fast spin echo with many 180° pulses. Fat stays bright on them. This model is a spin echo with one 180° pulse, on which fat is dark.':
        '<b>실제 영상의 fat.</b> 요즘 T2-weighted 영상은 대부분 180° pulse를 여러 번 주는 fast spin echo이고, 그런 영상에서는 fat이 밝습니다. 이 모델은 180° pulse를 한 번만 주는 spin echo여서 fat이 어둡습니다.',
    'How much signal is left at the echo?':
        'Echo 때 signal이 얼마나 남을까요?',
    'Height of the echo':
        'Echo의 높이',
    'if the echo came after {0} ms':
        'echo를 {0} ms에 읽는다면',
    '<strong>An echo right after the pulse</strong> would contain everything that has grown back. Any later echo is lower.':
        '<strong>Pulse 직후에 echo를 읽는다면</strong> 회복된 만큼이 모두 signal이 됩니다. 그보다 늦은 echo는 더 낮습니다.',
    '<strong>TE gets longer.</strong> Fat, white and grey matter lose signal fast with T2, CSF hardly at all. All bars only get lower.':
        '<strong>TE가 길어지는 중.</strong> Fat, white matter, gray matter는 T2에 따라 signal이 빨리 줄고 CSF는 거의 줄지 않습니다. 높아지는 막대는 없습니다.',
    '<strong>Setting the window.</strong> The image is dark, so white is set to the brightest brain tissue. Now the contrast is clear, and so is the noise.':
        '<strong>Window 조절.</strong> 영상이 어두워졌으므로 가장 밝은 뇌 조직을 흰색에 맞춥니다. Contrast가 뚜렷해지고 noise도 잘 보입니다.',
    '<strong>Setting the window.</strong> White is set to the brightest brain tissue again, so the image gets brighter.':
        '<strong>Window 조절.</strong> 가장 밝은 뇌 조직을 다시 흰색에 맞춥니다. 그래서 영상이 밝아집니다.',
    '<strong>T2-weighted.</strong> At TE = {0} ms white matter keeps {1} of its signal, CSF {2}. A long T2 makes a tissue bright, but weak signals make the image grainier.':
        '<strong>T2-weighted.</strong> TE = {0} ms에서 white matter는 signal의 {1}, CSF는 {2}가 남습니다. T2가 길면 밝습니다. 대신 signal이 약해 영상이 거칩니다.',
    '<strong>In between.</strong> T2 begins to separate the tissues, but proton density still counts as much.':
        '<strong>중간 단계.</strong> T2에 따른 차이가 나타나기 시작하지만 proton density의 영향도 그만큼 큽니다.',
    '<strong>Proton density-weighted.</strong> T2 has had little time to act. Grey matter is slightly brighter than white matter because it has more protons.':
        '<strong>Proton density-weighted.</strong> T2가 작용할 시간이 짧았습니다. Gray matter는 proton이 더 많아 white matter보다 조금 밝습니다.',

    // Step 3
    'What does “weighted” really mean?':
        '“Weighted”는 정확히 무슨 뜻일까요?',
    'Proton density (PD), T1 and T2 act on every image. TR and TE only decide which of the three makes the largest difference between two tissues. The image is named after that one. Click or drag on the map.':
        '모든 영상에는 proton density(PD), T1, T2가 함께 작용합니다. TR과 TE는 그중 무엇이 두 조직의 차이를 가장 크게 만드는지 정할 뿐입니다. 영상의 이름도 거기서 나옵니다. 지도를 누르거나 끌어 보세요.',
    'What contrast between grey and white matter do you get with a short TR and a long TE?':
        'TR이 짧고 TE가 길면 gray matter와 white matter의 contrast는 어떻게 될까요?',
    'T1 and T2 contrast at the same time':
        'T1 contrast와 T2 contrast가 함께 나타난다',
    'Hardly any contrast':
        'Contrast가 거의 없다',
    'Proton density contrast':
        'Proton density contrast가 나타난다',
    'T1 makes white matter brighter, T2 makes grey matter brighter. With a short TR and a long TE the two work against each other, and little signal is left. Try TR 500 ms with TE 75 ms.':
        'T1은 white matter를, T2는 gray matter를 더 밝게 합니다. TR이 짧고 TE가 길면 두 효과가 서로 상쇄되고 signal도 조금만 남습니다. TR 500 ms, TE 75 ms로 맞춰 보세요.',
    'Typical settings':
        '대표 설정',
    '<b>Weighted, not pure.</b> The signal is a product of three factors. The factor that differs most between two tissues gives the image its name. The other two are still in it.':
        '<b>한 가지만 보여 주는 영상은 없습니다.</b> Signal은 세 값의 곱입니다. 두 조직 사이에서 가장 크게 다른 값이 영상의 이름이 됩니다. 나머지 두 값도 영상에 그대로 들어 있습니다.',
    '<b>Short TR, short TE:</b> T1-weighted. <b>Long TR, long TE:</b> T2-weighted. <b>Long TR, short TE:</b> both are kept small, and proton density remains.':
        '<b>짧은 TR, 짧은 TE:</b> T1-weighted. <b>긴 TR, 긴 TE:</b> T2-weighted. <b>긴 TR, 짧은 TE:</b> T1과 T2의 영향이 모두 작아 proton density가 남습니다.',
    '<b>Short TR, long TE</b> is not used. A tissue with a long T1 usually has a long T2 as well. The long T1 makes it darker, the long T2 brighter, and the two effects cancel.':
        '<b>짧은 TR, 긴 TE</b>는 쓰지 않습니다. T1이 긴 조직은 대개 T2도 깁니다. 긴 T1은 조직을 어둡게, 긴 T2는 밝게 하므로 두 효과가 상쇄됩니다.',
    '<b>It depends on the tissues.</b> The map compares grey and white matter. CSF has a much longer T1: at a TR of 4000 ms only 59% of its M is back. That is why CSF is not bright on a proton density image, although it has the most protons.':
        '<b>어떤 조직을 비교하느냐에 따라 다릅니다.</b> 지도는 gray matter와 white matter를 비교합니다. CSF는 T1이 훨씬 길어 TR 4000 ms에서도 M의 59%만 회복됩니다. 그래서 proton이 가장 많은데도 proton density 영상에서 밝지 않습니다.',
    '<b>About the model.</b> The signal is calculated with the formula of step 2. The effect of the 180° pulse on the recovery is left out. This matters only where TE is not much shorter than TR, in the upper left corner of the map.':
        '<b>모델에 대하여.</b> Signal은 2단계의 식으로 계산했습니다. 180° pulse가 recovery에 주는 영향은 넣지 않았습니다. TE가 TR보다 그리 짧지 않은 곳, 곧 지도의 왼쪽 위 구석에서만 차이가 납니다.',
    'Map of all spin-echo images':
        '모든 spin echo 영상의 지도',
    'colour = what makes the largest difference':
        '색 = 가장 큰 차이를 만드는 요인',
    'White matter against grey matter':
        'White matter와 gray matter의 비교',
    'equally bright':
        '밝기가 같음',
    'brighter':
        '더 밝음',
    'largest difference':
        '가장 큰 차이',
    'Protons':
        'Proton',
    'Grown back':
        '회복한 비율',
    'Not faded':
        '남은 비율',
    'in the image':
        '영상의 밝기',
    '<strong>Hardly any contrast.</strong> T1 makes white matter brighter, T2 and proton density make grey matter brighter. Here they cancel.':
        '<strong>Contrast가 거의 없습니다.</strong> T1은 white matter를, T2와 proton density는 gray matter를 더 밝게 합니다. 여기서는 서로 상쇄됩니다.',
    '<strong>Mixed.</strong> T1 has the largest single effect, but T2 and proton density act against it and together outweigh it. Contrast is low.':
        '<strong>섞인 상태.</strong> 하나씩 보면 T1의 효과가 가장 크지만, 반대로 작용하는 T2와 proton density를 합치면 T1보다 큽니다. Contrast가 낮습니다.',
    '<strong>T1-weighted.</strong> T1 makes the largest difference. White matter has the shorter T1, so it is brighter than grey matter.':
        '<strong>T1-weighted.</strong> T1이 가장 큰 차이를 만듭니다. White matter는 T1이 더 짧아 gray matter보다 밝습니다.',
    '<strong>T2-weighted.</strong> T2 makes the largest difference. Grey matter has the longer T2, so it is brighter than white matter.':
        '<strong>T2-weighted.</strong> T2가 가장 큰 차이를 만듭니다. Gray matter는 T2가 더 길어 white matter보다 밝습니다.',
    '<strong>Proton density-weighted.</strong> It makes the largest difference here. Grey matter has more protons, so it is slightly brighter than white matter.':
        '<strong>Proton density-weighted.</strong> Proton density가 가장 큰 차이를 만듭니다. Gray matter는 proton이 더 많아 white matter보다 조금 밝습니다.',
    '<strong>In between.</strong> Proton density and T2 both make grey matter brighter, by about the same amount.':
        '<strong>중간 단계.</strong> Proton density와 T2가 비슷한 정도로 gray matter를 더 밝게 합니다.',
    'Little signal is left, so the image is grainy.':
        'Signal이 조금만 남아 영상이 거칩니다.',

    // Step 4
    'What happens to the image when tissue takes up water?':
        '조직에 물이 늘어나면 영상은 어떻게 달라질까요?',
    'Oedema, infarction, inflammation and most tumours add free water to the tissue. Free water makes T1 and T2 longer. Add water to the marked place in the white matter and watch both images.':
        'Edema, infarct, 염증, 대부분의 tumor에서는 조직에 자유로운 물이 늘어납니다. 자유로운 물은 T1과 T2를 모두 길게 합니다. White matter에 표시된 곳에 물을 더하고 두 영상을 비교해 보세요.',
    'Water makes both T1 and T2 of the lesion longer. What do you see?':
        '물 때문에 lesion의 T1과 T2가 모두 길어집니다. 어떻게 보일까요?',
    'Bright on both images':
        '두 영상에서 모두 밝다',
    'Dark on T1-weighted, bright on T2-weighted':
        'T1-weighted에서 어둡고 T2-weighted에서 밝다',
    'Bright on T1-weighted, dark on T2-weighted':
        'T1-weighted에서 밝고 T2-weighted에서 어둡다',
    'A long T1 means that less M has grown back at a short TR: dark. A long T2 means that more signal is left at a long TE: bright.':
        'T1이 길면 짧은 TR 동안 M이 덜 회복되어 어둡습니다. T2가 길면 긴 TE에도 signal이 더 많이 남아 밝습니다.',
    'Add water to the tissue':
        '조직에 물 더하기',
    'Water added':
        '더한 물',
    '<b>Why both at once.</b> Water that is not bound to large molecules has a long T1 and a long T2. Anything that adds such water shifts the tissue toward CSF. That is why so many different diseases look alike on T1 and T2, and why the location, the shape and other sequences are needed for a diagnosis.':
        '<b>둘 다 함께 길어지는 이유.</b> 큰 분자에 붙어 있지 않은 물은 T1도 T2도 깁니다. 이런 물이 늘면 조직은 원인과 관계없이 CSF에 가까워집니다. 그래서 서로 다른 질환이 T1과 T2에서 비슷하게 보이고, 진단하려면 위치와 모양, 다른 sequence가 필요합니다.',
    '<b>T2 is the more sensitive one.</b> A little extra water already makes a visible difference on T2-weighted images. On T1-weighted images the higher proton density partly hides the effect of the longer T1.':
        '<b>T2가 더 민감합니다.</b> T2-weighted 영상에서는 물이 조금만 늘어도 차이가 보입니다. T1-weighted 영상에서는 proton density가 높아지는 효과가 길어진 T1의 효과를 일부 가립니다.',
    '<b>Exceptions.</b> Bright on T1 are substances that shorten T1: fat, methaemoglobin, protein-rich fluid, melanin, some calcifications and gadolinium (2.3). Dark on T2 are iron, calcification, very dense tissue and fast flow.':
        '<b>예외.</b> T1을 짧게 하는 물질은 T1에서 밝습니다. Fat, methemoglobin, 단백질이 많은 액체, melanin, 일부 calcification, gadolinium(2.3)이 그렇습니다. 철, calcification, 세포가 아주 빽빽한 조직, 빠른 흐름은 T2에서 어둡습니다.',
    '<b>What T2 cannot do.</b> CSF is bright as well. Beside a ventricle or in the cortex a lesion is easily missed. Lesson 2.2 removes the signal of CSF.':
        '<b>T2의 한계.</b> CSF도 밝습니다. 그래서 ventricle 옆이나 cortex에 있는 lesion은 놓치기 쉽습니다. 2.2에서는 CSF의 signal을 없앱니다.',
    '<b>About the model.</b> The slider moves T1, T2 and proton density together from white matter (0%) to CSF (100%). Real lesions scatter around such a line. All lesion values in Part 2 are typical values, not measurements of a patient. The T2-weighted image is a spin echo with one 180° pulse, so fat is dark on it (step 2).':
        '<b>모델에 대하여.</b> 슬라이더는 T1, T2, proton density를 white matter(0%)에서 CSF(100%)까지 함께 바꿉니다. 실제 lesion의 값은 이 선 주위에 흩어져 있습니다. Part 2의 lesion 값은 모두 대표적인 값이며 실제 환자에서 측정한 값이 아닙니다. T2-weighted 영상은 180° pulse가 한 번인 spin echo여서 fat이 어둡습니다(2단계).',
    'Signal on the T1-weighted image':
        'T1-weighted 영상의 signal',
    'Signal on the T2-weighted image':
        'T2-weighted 영상의 signal',
    '{0}% water':
        '물 {0}%',
    '<strong>No extra water.</strong> The marked place is still normal white matter, so neither image shows anything.':
        '<strong>물이 늘지 않은 상태.</strong> 표시된 곳은 아직 정상 white matter이므로 두 영상 모두에서 아무것도 보이지 않습니다.',
    '<strong>A little more water.</strong> The lesion begins to show on T2, while T1 shows almost nothing. T2-weighted images are the more sensitive ones.':
        '<strong>물이 조금 늘어난 상태.</strong> Lesion이 T2에서는 보이기 시작하지만 T1에서는 거의 보이지 않습니다. T2-weighted 영상이 더 민감합니다.',
    '<strong>One change, two opposite signs.</strong> T1 is longer: less M has grown back, so the lesion is dark on T1. T2 is longer: less signal has faded, so it is bright on T2.':
        '<strong>변화는 하나, 밝기는 반대.</strong> T1이 길어져 M이 덜 회복되므로 T1에서 어둡습니다. T2가 길어져 signal이 덜 줄어들므로 T2에서 밝습니다.',
    '<strong>Close to free fluid,</strong> as in a cyst or an old cavity. The lesion looks more and more like CSF on both images.':
        '<strong>거의 액체에 가까운 상태.</strong> Cyst나 오래된 cavity가 이렇습니다. 두 영상 모두에서 lesion이 점점 CSF와 비슷해집니다.',

    // Step 5
    'T2* and bleeds':
        'T2*와 출혈',
    'Why look for small bleeds with a gradient echo?':
        '작은 출혈을 왜 gradient echo로 찾을까요?',
    'Months-old blood leaves haemosiderin behind. Its iron disturbs the field around it. The 180° pulse of a spin echo undoes this. A gradient echo has no such pulse, so its signal fades with the shorter T2* (Part 1, steps 5 and 6). All other settings are the same.':
        '몇 달 지난 출혈은 hemosiderin을 남깁니다. 그 안의 철이 주변 자기장을 흐트러뜨립니다. Spin echo의 180° pulse는 이 효과를 되돌립니다. Gradient echo에는 이 pulse가 없어 signal이 더 짧은 T2*로 사라집니다(Part 1, 5·6단계). 나머지 설정은 모두 같습니다.',
    'The largest bleed here is 3 mm wide. How large does it look on the gradient echo?':
        '여기서 가장 큰 출혈은 지름이 3 mm입니다. Gradient echo에서는 얼마나 크게 보일까요?',
    'Smaller than 3 mm':
        '3 mm보다 작게',
    'Larger than 3 mm':
        '3 mm보다 크게',
    'The iron disturbs the field outside the bleed as well. The protons there lose step and their signal is lost, so the dark spot is larger than the bleed. This is called blooming.':
        '철은 출혈 바깥의 자기장도 흐트러뜨립니다. 그곳 proton의 phase가 어긋나 signal이 사라지므로 어두운 점이 실제 출혈보다 큽니다. 이를 blooming이라고 합니다.',
    'Field strength B₀':
        '자기장 세기 B₀',
    '<b>Blooming helps and misleads.</b> It makes bleeds visible that are smaller than a voxel. But the size on the image depends on TE and field strength, so compare follow-up examinations only if both are the same. The disturbance grows in proportion to B₀. At 3 T the same effect needs only about half the TE.':
        '<b>Blooming은 도움이 되지만 오해도 부릅니다.</b> Voxel보다 작은 출혈도 보이게 해 줍니다. 하지만 영상에서 보이는 크기는 TE와 자기장 세기에 따라 달라집니다. 추적 검사는 두 조건이 같을 때만 비교하세요. 자기장이 흐트러지는 정도는 B₀에 비례합니다. 3 T에서는 절반 정도의 TE로도 같은 효과가 나타납니다.',
    '<b>Not every dark dot is a bleed.</b> The other small dark dots, in the sulci, beside the ventricles and around the pineal gland, are mostly normal vessels. Fast blood often gives no signal (2.5). They are just as dark on the spin echo, and a vessel goes on in the next slice.':
        '<b>어두운 점이 모두 출혈은 아닙니다.</b> Sulcus 안, ventricle 옆, pineal gland 둘레에 있는 다른 작은 검은 점은 대부분 정상 혈관입니다. 빠르게 흐르는 혈액은 signal을 내지 않을 때가 많습니다(2.5). 이런 점은 spin echo에서도 똑같이 어둡고, 혈관이라면 다음 slice에서도 이어집니다.',
    '<b>Not only blood.</b> Calcification disturbs the field as well and is also dark here. The phase of the signal can tell the two apart: iron has a higher susceptibility than the tissue (paramagnetic), calcification a lower one (diamagnetic), so they change the field in opposite directions. In Part 5 you can give an object a positive or a negative susceptibility and compare the fields.':
        '<b>출혈만 어두운 것은 아닙니다.</b> Calcification도 자기장을 흐트러뜨려 똑같이 어둡게 보입니다. 둘은 signal의 phase로 구별할 수 있습니다. 철은 주변 조직보다 susceptibility가 크고(paramagnetic) calcification은 작아서(diamagnetic) 자기장이 서로 반대로 바뀝니다. Part 5에서 물체의 susceptibility를 양수와 음수로 바꾸어 자기장을 비교해 보세요.',
    '<b>In the clinic.</b> T2*-weighted gradient echo at 1.5 T uses a TE of about 20 to 30 ms, a TR of 500 to 800 ms and a flip angle of about 20° (extra step). Here both images use a TR of 4000 ms and 90°, so that the 180° pulse is the only difference.':
        '<b>임상 영상.</b> 1.5 T의 T2*-weighted gradient echo에서는 TE 약 20~30 ms, TR 500~800 ms, flip angle 약 20°를 씁니다(심화 단계). 여기서는 180° pulse의 차이만 보려고 두 영상 모두 TR 4000 ms, 90°로 맞추었습니다.',
    '<b>Small bleeds are usually looked for with SWI.</b> SWI (susceptibility-weighted imaging) is a 3D gradient echo with thin slices and a long TE, about 40 ms at 1.5 T and 20 ms at 3 T. It also uses the phase of the signal to make veins and iron darker. It shows more small bleeds than an ordinary T2*-weighted image.':
        '<b>작은 출혈은 보통 SWI로 찾습니다.</b> SWI(susceptibility-weighted imaging)는 slice가 얇고 TE가 긴 3D gradient echo입니다. TE는 1.5 T에서 약 40 ms, 3 T에서 약 20 ms입니다. Signal의 phase까지 이용해 정맥과 철을 더 어둡게 만듭니다. 그래서 보통의 T2*-weighted 영상보다 작은 출혈이 더 많이 보입니다.',
    '<b>About the model.</b> Each bleed is a sphere with a susceptibility 2 ppm above the tissue, B₀ is perpendicular to the slice, voxels are 0.8 × 0.8 × 5 mm. The dark spot is measured where the signal is below 70% of white matter. On real T2-weighted spin echo images old blood is often dark too, because its T2 is short and because water diffuses through the uneven field. The model leaves the diffusion out.':
        '<b>모델에 대하여.</b> 출혈은 조직보다 susceptibility가 2 ppm 높은 구이고, B₀는 slice에 수직이며, voxel은 0.8 × 0.8 × 5 mm입니다. 어두운 점의 폭은 signal이 white matter의 70%보다 낮은 범위로 쟀습니다. 실제 T2-weighted spin echo에서도 오래된 출혈은 어두울 때가 많습니다. T2가 짧은 데다 물이 고르지 않은 자기장 속에서 diffusion하기 때문입니다. 이 모델에는 diffusion을 넣지 않았습니다.',
    'with the 180° pulse: T2':
        '180° pulse 있음: T2',
    'without it: T2*':
        '180° pulse 없음: T2*',
    'Signal along a line through the largest bleed':
        '가장 큰 출혈을 지나는 선의 signal',
    'Width of the dark spot':
        '어두운 점의 폭',
    'Position (mm)':
        '위치 (mm)',
    'true size: 3 mm':
        '실제 크기: 3 mm',
    'Width (mm)':
        '폭 (mm)',
    'true size':
        '실제 크기',
    '<strong>At TE = 0</strong> both images would be the same, and the bleeds (arrows) could not be seen.':
        '<strong>TE = 0이라면</strong> 두 영상이 똑같고 출혈(화살표)은 보이지 않습니다.',
    '<strong>Out of step.</strong> The iron makes the field uneven around each bleed. Without a 180° pulse the protons there lose step, and their signals cancel.':
        '<strong>Phase가 어긋나는 중.</strong> 철 때문에 출혈 주변의 자기장이 고르지 않습니다. 180° pulse가 없으면 그곳 proton의 phase가 어긋나 signal이 상쇄됩니다.',
    '<strong>TE is very short.</strong> The protons had almost no time to lose step, so the bleeds hardly show on either image.':
        '<strong>TE가 아주 짧습니다.</strong> Phase가 어긋날 시간이 거의 없어 두 영상 모두에서 출혈이 잘 보이지 않습니다.',
    '<strong>TE is short.</strong> The protons had little time to lose step, so the bleed is a grey spot, no larger than it really is.':
        '<strong>TE가 짧습니다.</strong> Phase가 어긋날 시간이 짧아 출혈이 회색 점으로 보이고, 실제보다 크지 않습니다.',
    '<strong>Blooming.</strong> The bleed looks larger than it is on the gradient echo, because its iron also disturbs the field in the tissue around it.':
        '<strong>Blooming.</strong> Gradient echo에서 출혈이 실제보다 크게 보입니다. 철이 주변 조직의 자기장도 흐트러뜨리기 때문입니다.',

    // Step 6
    'All settings':
        '모든 설정',
    'Which settings does this patient need?':
        '이 환자에게는 어떤 설정이 필요할까요?',
    'This patient has the lesion of step 4 and the three bleeds of step 5. All settings are free now. Find one image that shows the lesion well and one that shows the bleeds well.':
        '이 환자에게는 4단계의 lesion과 5단계의 출혈 세 개가 있습니다. 이제 모든 설정을 바꿀 수 있습니다. Lesion이 잘 보이는 영상과 출혈이 잘 보이는 영상을 하나씩 찾아보세요.',
    'The lesion is dark at TR 500, TE 10 ms. You change only TR, to 4000 ms. How does the lesion look then?':
        'TR 500, TE 10 ms에서 lesion이 어둡습니다. TR만 4000 ms로 늘리면 lesion은 어떻게 보일까요?',
    'Still dark':
        '그대로 어둡다',
    'It cannot be seen any more':
        '더 이상 보이지 않는다',
    'Brighter than white matter':
        'White matter보다 밝다',
    'With a long TR its long T1 no longer costs much signal, and it has more protons. At a TR of about 1500 ms it is as bright as white matter and cannot be seen.':
        'TR이 길면 T1이 길어도 signal을 많이 잃지 않고, lesion에는 proton이 더 많습니다. TR이 약 1500 ms일 때는 lesion과 white matter의 밝기가 똑같아져 lesion이 구별되지 않습니다.',
    'Flip angle α (extra step)':
        'Flip angle α (심화 단계)',
    'Field inhomogeneity R2′ (at 1.5 T)':
        '자기장 불균일 R2′ (1.5 T 기준)',
    'Show the lesion and the bleeds':
        'Lesion과 출혈 표시',
    'What each setting does.':
        '설정마다 하는 일.',
    '<b>TR</b> longer: the blue parts shrink, less T1 contrast, longer scan.':
        '<b>TR</b>이 길면: 파란 부분이 줄고 T1 contrast가 약해집니다. Scan time은 길어집니다.',
    '<b>TE</b> longer: the aqua or yellow parts grow, more T2 or T2* contrast, less signal.':
        '<b>TE</b>가 길면: 청록색이나 노란색 부분이 늘고 T2 또는 T2* contrast가 강해집니다. Signal은 줄어듭니다.',
    '<b>Flip angle</b> smaller (gradient echo): less blue, more orange, less T1 contrast at the same TR (extra step).':
        '<b>Flip angle</b>이 작으면(gradient echo): 파란 부분은 줄고 주황색 부분은 늘어납니다. 같은 TR에서도 T1 contrast가 약해집니다(심화 단계).',
    '<b>Field strength</b> higher: T1 gets longer, T2* gets shorter, more signal and so less grain.':
        '<b>자기장 세기</b>가 크면: T1은 길어지고 T2*는 짧아집니다. Signal이 커져 영상이 덜 거칩니다.',
    '<b>The numbers beside the bars</b> multiply: proton density × grown back × (gradient echo: sin α) × not faded = signal.':
        '<b>막대 옆의 숫자</b>를 모두 곱하면 signal이 됩니다. Proton density × 회복한 비율 × (gradient echo: sin α) × TE 뒤에 남은 비율 = signal.',
    '<b>Why several sequences.</b> The lesion shows best on the T2-weighted spin echo, the bleeds on the T2*-weighted gradient echo, the anatomy on the T1-weighted image. Inversion recovery, FLAIR and STIR follow in <a href="inversion.html">2.2</a>.':
        '<b>여러 sequence를 쓰는 이유.</b> Lesion은 T2-weighted spin echo에서, 출혈은 T2*-weighted gradient echo에서, 해부학 구조는 T1-weighted 영상에서 가장 잘 보입니다. Inversion recovery, FLAIR, STIR는 <a href="inversion.html">2.2</a>에서 다룹니다.',
    '<b>Limits of TE.</b> The echo has to come before the next pulse. Here TE is at most TR/2 for the spin echo and TR − 5 ms for the gradient echo; the other setting follows.':
        '<b>TE의 한계.</b> Echo는 다음 pulse보다 먼저 와야 합니다. 여기서 TE는 spin echo에서 TR/2까지, gradient echo에서 TR − 5 ms까지입니다. 한쪽을 바꾸면 다른 쪽이 이에 맞춰 바뀝니다.',
    '<b>About the model.</b> T1 of grey and white matter grows with B₀<sup>0.38</sup> (after Rooney et al., MRM 2007), of fat with about B₀<sup>0.2</sup>, that of CSF stays the same. R2′ grows in proportion to B₀. T2 is kept constant, which is a simplification: it becomes somewhat shorter at high field. For the gradient echo E₁ = e<sup>−TR/T1</sup>, with ideal spoiling.':
        '<b>모델에 대하여.</b> T1은 gray matter와 white matter에서 B₀<sup>0.38</sup>에 비례하고(Rooney et al., MRM 2007), fat에서는 대략 B₀<sup>0.2</sup>에 비례하며, CSF에서는 변하지 않습니다. R2′은 B₀에 비례합니다. T2는 일정하다고 단순하게 가정했지만 실제로는 자기장이 셀수록 조금 짧아집니다. Gradient echo에서 E₁ = e<sup>−TR/T1</sup>이며 spoiling은 완전하다고 가정했습니다.',
    'From protons to signal':
        'Proton에서 signal까지',
    'Signal and TR':
        'TR에 따른 signal',
    'colours as in the bars':
        '색은 막대와 같음',
    'Signal and TE':
        'TE에 따른 signal',
    'Signal and flip angle':
        'Flip angle에 따른 signal',
    'Continue: 2.2 Inversion recovery →':
        '이어서: 2.2 Inversion recovery →',
    '<strong>Mostly noise.</strong> With these settings hardly any signal is left in any part of the brain.':
        '<strong>대부분 noise입니다.</strong> 이 설정에서는 뇌 어디에도 signal이 거의 남지 않습니다.',
    '<strong>Only CSF is bright.</strong> The echo comes so late that grey and white matter are almost black.':
        '<strong>CSF만 밝습니다.</strong> Echo가 너무 늦어 gray matter와 white matter는 거의 검게 보입니다.',
    '<strong>T2*-weighted.</strong> Grey matter is a little brighter than white matter. This image is made to show iron.':
        '<strong>T2*-weighted.</strong> Gray matter가 white matter보다 조금 밝습니다. 철을 찾기 위한 영상입니다.',
    '<strong>Little contrast.</strong> T1 works against T2 and proton density, so grey and white matter look alike.':
        '<strong>Contrast가 낮습니다.</strong> T1이 T2와 proton density에 반대로 작용해 gray matter와 white matter가 비슷하게 보입니다.',
    '<strong>T1-weighted.</strong> White matter is brighter than grey matter, and CSF is dark.':
        '<strong>T1-weighted.</strong> White matter가 gray matter보다 밝고 CSF는 어둡습니다.',
    '<strong>T1-weighted.</strong> White matter is brighter than grey matter.':
        '<strong>T1-weighted.</strong> White matter가 gray matter보다 밝습니다.',
    '<strong>Mostly proton density.</strong> Grey matter is slightly brighter than white matter.':
        '<strong>주로 proton density.</strong> Gray matter가 white matter보다 조금 밝습니다.',
    '<strong>Between proton density and T2.</strong> Grey matter is brighter than white matter.':
        '<strong>Proton density와 T2의 중간.</strong> Gray matter가 white matter보다 밝습니다.',
    '<strong>T2*-weighted.</strong> Grey matter is brighter than white matter.':
        '<strong>T2*-weighted.</strong> Gray matter가 white matter보다 밝습니다.',
    '<strong>T2-weighted.</strong> CSF is bright, and grey matter is brighter than white matter.':
        '<strong>T2-weighted.</strong> CSF가 밝고, gray matter가 white matter보다 밝습니다.',
    '<strong>T2-weighted.</strong> Grey matter is brighter than white matter.':
        '<strong>T2-weighted.</strong> Gray matter가 white matter보다 밝습니다.',
    'The lesion is bright.':
        'Lesion이 밝습니다.',
    'The lesion is slightly brighter than white matter.':
        'Lesion은 white matter보다 조금 밝습니다.',
    'The lesion is dark.':
        'Lesion이 어둡습니다.',
    'The lesion hardly shows.':
        'Lesion은 거의 보이지 않습니다.',
    'The bleeds (arrows) are dark dots, larger than they are.':
        '출혈(화살표)은 실제보다 큰 어두운 점으로 보입니다.',
    'Only the largest bleed (arrow) shows, as a small dark dot.':
        '출혈은 가장 큰 것(화살표)만 작고 어두운 점으로 보입니다.',
    'The bleeds (arrows) are small dark dots.':
        '출혈(화살표)은 작고 어두운 점으로 보입니다.',
    'The bleeds hardly show.':
        '출혈은 거의 보이지 않습니다.',

    // Flip angle
    'What does the flip angle do to the contrast?':
        'Flip angle은 contrast를 어떻게 바꿀까요?',
    'With 90° pulses a short TR gives a T1-weighted image (step 1). A gradient echo may also use smaller pulses (Part 1, step 7). TR stays short here. Change only the flip angle and watch the blue parts of the bars.':
        '90° pulse를 쓰면 짧은 TR에서 T1-weighted 영상이 됩니다(1단계). Gradient echo에서는 더 작은 pulse도 쓸 수 있습니다(Part 1, 7단계). 여기서는 TR을 짧게 둡니다. Flip angle만 바꾸면서 막대의 파란 부분을 살펴보세요.',
    'TR stays at 250 ms. You lower the flip angle from 80° to 10°. What happens to the image?':
        'TR은 250 ms 그대로 두고 flip angle을 80°에서 10°로 줄입니다. 영상은 어떻게 될까요?',
    'It only gets darker':
        '어두워지기만 한다',
    'The T1 contrast almost disappears':
        'T1 contrast가 거의 사라진다',
    'The T1 contrast gets stronger':
        'T1 contrast가 더 강해진다',
    'At 10° the pulse turns 17% of M into signal but takes only 1.5% of it away from B₀. That is soon made up. Grey and white matter stay above 95%, CSF at 79%, so all tissues give a similar, weak signal.':
        '10° pulse는 M의 17%를 signal로 만들지만 B₀ 방향에서는 1.5%만 줄입니다. 이만큼은 금방 회복됩니다. Gray matter와 white matter는 95% 이상, CSF는 79%를 유지하므로 모든 조직의 signal이 비슷하게 약합니다.',
    '<b>Two ways to little T1 contrast.</b> Wait long (long TR), or take little away (small flip angle). The second one is much faster. That is why gradient echo sequences can be proton density- or T2*-weighted with a TR of a few hundred milliseconds.':
        '<b>T1 contrast를 줄이는 두 가지 방법.</b> 오래 기다리거나(긴 TR), pulse마다 M을 조금만 쓰면(작은 flip angle) 됩니다. 두 번째 방법이 훨씬 빠릅니다. 그래서 gradient echo는 TR이 수백 ms여도 proton density-weighted나 T2*-weighted가 될 수 있습니다.',
    '<b>Signal and loss are not two parts of one whole.</b> Of the M before the pulse, sin α becomes signal and cos α stays along B₀. For a small angle sin α is still clearly above zero, while cos α is nearly 1: some signal at almost no cost.':
        '<b>Signal이 되는 비율과 줄어드는 비율을 더해도 100%가 되지 않습니다.</b> Pulse 직전의 M 가운데 sin α만큼이 signal이 되고 cos α만큼이 B₀ 방향에 남습니다. 각도가 작으면 sin α는 0보다 뚜렷이 크지만 cos α는 거의 1입니다. M을 거의 잃지 않고 signal을 얻습니다.',
    '<b>Compared with the Ernst angle</b> (Part 1, step 7): each tissue has its own. Well above it the image is T1-weighted, well below it T1 hardly matters.':
        '<b>Ernst angle과 비교하면</b>(Part 1, 7단계): Ernst angle은 조직마다 다릅니다. 이보다 훨씬 큰 각도에서는 T1-weighted가 되고, 훨씬 작은 각도에서는 T1의 영향이 거의 없습니다.',
    '<b>The cost.</b> A small angle also gives little signal, so the image is grainier.':
        '<b>단점.</b> 각도가 작으면 signal도 적어 영상이 더 거칩니다.',
    '<b>In the clinic.</b> T1-weighted: for example TR 250 ms, 80°. T2*-weighted: TR 500 to 800 ms, about 20°, with a longer TE (step 5).':
        '<b>임상 영상.</b> T1-weighted: 예를 들어 TR 250 ms, 80°. T2*-weighted: TR 500~800 ms, 약 20°, 더 긴 TE(5단계).',
    '<b>About the model.</b> Spoiled gradient echo in the steady state, S = PD · sin α · (1 − E₁)/(1 − E₁ cos α) with E₁ = e<sup>−TR/T1</sup>. The echo time is set to zero in this step.':
        '<b>모델에 대하여.</b> Steady state에 이른 spoiled gradient echo이며 S = PD · sin α · (1 − E₁)/(1 − E₁ cos α), E₁ = e<sup>−TR/T1</sup>입니다. 이 단계에서는 echo time을 0으로 두었습니다.',
    'How much of each tissue becomes signal?':
        '조직마다 얼마나 signal이 될까요?',
    'Gradient-echo image':
        'Gradient echo 영상',
    'What one pulse does to M':
        'Pulse 하나가 M에 하는 일',
    'Share of M':
        'M의 비율',
    'turned into signal':
        'signal이 되는 비율',
    'taken away from B₀':
        'B₀ 방향에서 줄어드는 비율',
    '<strong>T1 contrast is gone.</strong> The pulse gives {0} signal but takes only {1} of M away, so M stays nearly full (white matter {2}, CSF {3}). What is left is mostly proton density.':
        '<strong>T1 contrast가 사라졌습니다.</strong> Pulse로 얻는 signal은 {0}인데 M은 {1}만 줄어 거의 그대로 유지됩니다(white matter {2}, CSF {3}). 남은 차이는 주로 proton density입니다.',
    '<strong>T1-weighted.</strong> Each pulse takes {0} of M away, and {1} ms is too short to make up for it. White matter is at {2} of its M, CSF at only {3}.':
        '<strong>T1-weighted.</strong> Pulse마다 M의 {0}가 줄어드는데 {1} ms는 이를 회복하기에 짧습니다. White matter의 M은 {2}, CSF의 M은 {3}에 머뭅니다.',
    '<strong>In between.</strong> Grey and white matter now look alike. CSF is still held back by its long T1, at {0} of its M.':
        '<strong>중간 단계.</strong> Gray matter와 white matter가 비슷하게 보입니다. CSF는 T1이 길어 M이 아직 {0}에 머뭅니다.',
    '<strong>Little T1 contrast.</strong> Grey matter is slightly brighter than white matter because it has more protons. Only CSF is still held back by its long T1, at {0} of its M.':
        '<strong>T1 contrast가 약합니다.</strong> Gray matter는 proton이 더 많아 white matter보다 조금 밝습니다. CSF만 T1이 길어 M이 아직 {0}에 머뭅니다.'
}, [
    '<span class="highlight">Tissue</span> Contrast',
    'signal',
    'Fat',
    'White matter',
    'White',
    'white matter',
    'CSF',
    'Repetition time TR',
    'Echo time TE',
    'Echo time TE (ms)',
    'Weighting',
    'T1-weighted',
    'T2-weighted',
    'Proton density',
    'proton density',
    'Lesion',
    'Spin echo',
    'Gradient echo',
    'gradient echo',
    'Sequence',
    'Spin echo (SE)',
    'Gradient echo (spoiled GRE)',
    'Flip angle',
    'Flip angle α',
    'Flip angle (°)',
    'S = PD · <span style="color:#338ced">(1 − E₁)/(1 − E₁ cos α)</span> · <span style="color:#e76624">sin α</span> · <span style="color:#d28e05">e<sup>−TE/T2*</sup></span>'
]);
