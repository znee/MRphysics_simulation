/**
 * Korean text of Part 6. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 6: MR Spectroscopy | MR Physics Simulation':
        'Part 6: MR Spectroscopy | MR Physics 시뮬레이션',
    'Reading chemistry instead of position from the same signal':
        '같은 signal에서 위치 대신 화학 성분을 읽는 방법',
    '<b>ppm</b> = frequency difference ÷ scanner frequency × 10⁶. Water sits at 4.7 ppm. The axis runs from right to left by tradition: less shielded protons are on the left.':
        '<b>ppm</b> = frequency 차이 ÷ 스캐너 frequency × 10⁶. 물은 4.7 ppm에 있습니다. 축의 값은 관례에 따라 오른쪽에서 왼쪽으로 갈수록 커집니다. Shielding이 약한 proton이 왼쪽에 놓입니다.',
    '<b>Fat</b> lies about 3.5 ppm from water (1.2 ppm). That is the origin of fat saturation, in/opposed-phase imaging and the chemical-shift artifact (Part 4).':
        '<b>Fat</b>은 1.2 ppm에 있어 물과 약 3.5 ppm 떨어져 있습니다. Fat saturation, in/opposed-phase 영상, chemical shift artifact가 모두 이 차이에서 나옵니다(Part 4).',
    'The shading suggests how strongly electrons shield each proton; the differences are a few millionths of B₀.':
        '음영은 전자가 각 proton을 얼마나 강하게 shielding하는지 대략 보여 줍니다. 실제 차이는 B₀의 백만분의 몇에 불과합니다.',
    '<b>Same tool as in Part 3.</b> The Fourier transform sorts the mixed signal into frequencies. Peak <b>position</b> tells which molecule, peak <b>area</b> tells how much, peak <b>width</b> tells how even the field is.':
        '<b>Part 3에서 쓴 것과 같은 도구입니다.</b> Fourier transform은 섞인 signal을 frequency별로 나눕니다. Peak의 <b>위치</b>는 어떤 분자인지, <b>면적</b>은 얼마나 많은지, <b>폭</b>은 자기장이 얼마나 고른지 알려 줍니다.',
    '<b>Where does the voxel come from?</b> Gradients are used before the readout: three slice-selective pulses, one along each axis (PRESS or STEAM), leave signal only where the three slices cross.':
        '<b>Voxel은 어떻게 고를까요?</b> Gradient는 readout 전에 씁니다. 축마다 하나씩 slice-selective pulse를 세 번 주면(PRESS 또는 STEAM) 세 slice가 만나는 곳에만 signal이 남습니다.',
    'The plotted signal is the real part. The unrecorded part is filled with zeros before the transform.':
        '그래프의 signal은 real part입니다. 기록하지 않은 부분은 0으로 채운 뒤 Fourier transform을 합니다.',
    '<b>Water suppression.</b> Narrow-band pulses saturate water just before the measurement (CHESS and similar).':
        '<b>Water suppression.</b> 측정 직전에 bandwidth가 좁은 pulse로 물을 saturation시킵니다(CHESS 등).',
    '<b>Shimming</b> evens out the field in the voxel. Near bone, air, blood products or metal the field stays uneven and peaks merge: place the voxel elsewhere if you can.':
        '<b>Shimming</b>은 voxel 안의 자기장을 고르게 만듭니다. 뼈, 공기, 혈액 산물, 금속 근처에서는 자기장이 여전히 고르지 않아 peak가 합쳐집니다. 가능하면 voxel을 다른 곳에 놓으세요.',
    '<b>SNR</b> grows with voxel volume but only with the square root of the averages. Halving the side of the voxel costs a factor of 8 in signal, or 64 times the scan time.':
        '<b>SNR</b>은 voxel 부피에 비례해 커지지만, averages를 늘리면 그 제곱근만큼만 커집니다. Voxel 한 변을 절반으로 줄이면 signal이 8분의 1로 줄고, 이를 만회하려면 scan time이 64배 필요합니다.',
    '<b>Also avoid scalp fat</b> inside or next to the voxel: its broad lipid peaks imitate necrosis.':
        '<b>Scalp fat도 피하세요.</b> Voxel 안이나 바로 옆에 있으면 넓은 lipid peak가 생겨 necrosis처럼 보입니다.',
    '<b>Short TE (about 30 ms):</b> also shows myo-inositol, glutamate/glutamine and lipids. High signal, but a crowded baseline.':
        '<b>Short TE (약 30 ms):</b> myo-inositol, glutamate/glutamine, lipid도 보입니다. Signal은 높지만 baseline이 복잡합니다.',
    '<b>Intermediate TE (about 144 ms):</b> with PRESS lactate is inverted, so it stands out from lipid. Clean baseline.':
        '<b>Intermediate TE (약 144 ms):</b> PRESS에서는 lactate가 뒤집혀 lipid와 뚜렷이 구별됩니다. Baseline이 깨끗합니다.',
    '<b>Long TE (about 288 ms):</b> lactate upright, only long-T2 metabolites remain, lowest signal.':
        '<b>Long TE (약 288 ms):</b> lactate가 위를 향합니다. T2가 긴 metabolite만 남고 signal이 가장 낮습니다.',
    'At 3 T part of the inverted lactate signal can be lost with PRESS because its slices are shifted between the coupled protons, so a small or missing doublet does not exclude lactate.':
        '3 T에서 PRESS를 쓰면 뒤집힌 lactate signal의 일부가 사라질 수 있습니다. Coupling된 두 proton에서 선택되는 slice의 위치가 서로 어긋나기 때문입니다. 따라서 doublet이 작거나 보이지 않아도 lactate가 없다고 단정할 수 없습니다.',
    "<b>Hunter's angle.</b> In normal adult white matter the peaks rise from choline and creatine to NAA. A slope that falls instead is a quick warning sign.":
        "<b>Hunter's angle.</b> 정상 성인의 white matter에서는 choline과 creatine에서 NAA로 갈수록 peak가 높아집니다. 반대로 낮아지면 한눈에 이상을 의심할 수 있습니다.",
    '<b>Caution.</b> These are simulated textbook patterns. Real spectra vary with age, region, TE and field strength, and different diseases can look alike. Spectroscopy supports a diagnosis; it does not replace imaging or histology.':
        '<b>주의.</b> 여기 나온 것은 시뮬레이션으로 만든 교과서적인 양상입니다. 실제 spectrum은 나이, 부위, TE, 자기장 세기에 따라 달라지고, 서로 다른 질환이 비슷하게 보일 수도 있습니다. Spectroscopy는 진단을 뒷받침할 뿐, 영상이나 조직 검사를 대신하지 않습니다.',
    'healthy neurons':
        '건강한 neuron',
    'energy store, rough reference':
        '에너지 저장, 대략적인 기준',
    'membrane turnover':
        '세포막 turnover',
    'neurotransmission':
        '신경 전달',
    'anaerobic metabolism':
        '혐기성 대사',
    'Case A':
        '증례 A',
    'Choline is up (membrane turnover) and NAA is down (neurons lost). Lactate points to hypoxia; lipid, visible at short TE, points to necrosis.':
        'Choline이 증가하고(세포막 turnover) NAA가 감소했습니다(neuron 소실). Lactate는 hypoxia를, short TE에서 보이는 lipid는 necrosis를 시사합니다.',
    'Case B':
        '증례 B',
    'A large lactate doublet from anaerobic metabolism and low NAA, while choline is not raised.':
        '혐기성 대사 때문에 lactate doublet이 크고 NAA는 낮습니다. Choline은 증가하지 않았습니다.',
    'Case C':
        '증례 C',
    'The enzyme that breaks down NAA is missing, so NAA accumulates. A markedly raised NAA is almost specific for it.':
        'NAA를 분해하는 효소가 없어 NAA가 쌓입니다. NAA가 뚜렷하게 증가하는 것은 이 질환에 거의 특이적인 소견입니다.',
    'Case D':
        '증례 D',
    'No normal brain metabolites. Amino acids (0.9 ppm), acetate and succinate come from bacteria and pus, together with lactate.':
        '정상 뇌 metabolite가 없습니다. Amino acids (0.9 ppm), acetate, succinate는 세균과 고름에서 나오며, lactate도 함께 보입니다.',
    'Water':
        '물',
    'least shielded':
        'shielding 최소',
    'more shielded':
        'shielding 더 강함',
    'most shielded':
        'shielding 최대',
    '{0} Hz slower':
        '{0} Hz 느림',
    'reference':
        '기준',
    'Why do molecules have their own frequencies?':
        '분자마다 frequency가 왜 다를까요?',
    'Electrons around a proton shield it slightly from B₀. Different chemical groups shield differently, so their protons precess at slightly different speeds.':
        'Proton 주위의 전자는 B₀를 살짝 가려 줍니다. 이 shielding의 정도가 화학 구조마다 달라서 proton이 precession하는 속도도 조금씩 다릅니다.',
    'You go from 1.5 T to 3 T. How far is NAA from water?':
        '1.5 T에서 3 T로 바꾸면 NAA와 물 사이의 거리는 어떻게 될까요?',
    'Twice as far in ppm':
        'ppm으로 두 배가 된다',
    'Twice as far in Hz, unchanged in ppm':
        'Hz로는 두 배가 되고 ppm으로는 그대로다',
    'Unchanged in both':
        '둘 다 그대로다',
    'The frequency difference grows with B₀, and ppm divides that out. So every scanner shows NAA at 2.0 ppm, but at 3 T the peaks are better separated in Hz.':
        'Frequency 차이는 B₀에 비례해 커지지만, ppm은 이를 B₀로 나누어 상쇄한 값입니다. 그래서 어느 스캐너에서나 NAA는 2.0 ppm에 있습니다. 다만 3 T에서는 Hz로 본 peak 간격이 더 넓습니다.',
    'Let them precess':
        'Precession 시작',
    'Field strength':
        '자기장 세기',
    '1 ppm = <strong>{0} Hz</strong>. NAA lies <strong>{1} Hz</strong> below water':
        '1 ppm = <strong>{0} Hz</strong>. NAA는 물보다 <strong>{1} Hz</strong> 낮습니다',
    'Protons in three molecules':
        '세 분자의 proton',
    'turning with water, slowed':
        '물과 함께 돌면서 본 모습, 느리게 재생',
    'Distance from water in Hz':
        '물과의 거리 (Hz)',
    'The same peaks in ppm':
        '같은 peak (ppm)',
    'Frequency relative to water (Hz)':
        '물 기준 frequency (Hz)',
    '<strong>All start in step.</strong> The shading shows how strongly electrons shield each proton.':
        '<strong>모두 phase가 맞은 상태에서 출발합니다.</strong> 음영은 전자가 각 proton을 얼마나 강하게 shielding하는지 나타냅니다.',
    '<strong>They drift apart.</strong> Seen by someone turning with water, choline falls behind and NAA falls behind even faster.':
        '<strong>서로 벌어집니다.</strong> 물과 함께 돌면서 보면 choline이 뒤처지고, NAA는 더 빨리 뒤처집니다.',
    'FID to spectrum':
        'FID에서 spectrum으로',
    'How does one signal become a spectrum?':
        'Signal 하나가 어떻게 spectrum이 될까요?',
    'All molecules in the voxel ring at once. In imaging, frequency tells us the position. In spectroscopy the readout gradient stays off, so frequency tells us the chemistry.':
        'Voxel 안의 모든 분자가 한꺼번에 signal을 냅니다. 영상에서는 frequency가 위치를 알려 줍니다. Spectroscopy에서는 readout gradient를 켜지 않으므로 frequency가 화학 성분을 알려 줍니다.',
    'You record for only 20 ms instead of 500 ms. What happens to the spectrum?':
        '500 ms가 아니라 20 ms만 기록하면 spectrum은 어떻게 될까요?',
    'The peaks merge into broad humps':
        'Peak가 합쳐져 넓은 언덕처럼 된다',
    'The peaks move':
        'Peak의 위치가 옮겨 간다',
    'Only the peak heights change':
        'Peak의 높이만 달라진다',
    'Choline and creatine are only 22 Hz apart at 3 T. Telling them apart takes at least 1/22 s, about 45 ms. Short in time means broad in frequency.':
        '3 T에서 choline과 creatine은 22 Hz밖에 떨어져 있지 않습니다. 둘을 구별하려면 적어도 1/22 s, 약 45 ms 동안 기록해야 합니다. 시간이 짧으면 frequency의 폭은 넓어집니다.',
    'Record the signal':
        'Signal 기록하기',
    'Normal white matter, 3 T, TE 144 ms, water suppressed':
        '정상 white matter, 3 T, TE 144 ms, water suppression 적용',
    'Signal from the voxel':
        'Voxel에서 나온 signal',
    'Spectrum from what has been recorded so far':
        '지금까지 기록한 signal의 spectrum',
    'Still to come':
        '아직 기록 전',
    'Recorded':
        '기록됨',
    '<strong>Ready.</strong> Water is suppressed, the readout gradient is off.':
        '<strong>준비.</strong> Water suppression을 적용했고 readout gradient는 꺼져 있습니다.',
    '<strong>Too short.</strong> The peaks are broad humps that run into each other.':
        '<strong>너무 짧습니다.</strong> Peak가 넓은 언덕처럼 퍼져 서로 이어져 있습니다.',
    '<strong>Getting sharper.</strong> Creatine and choline start to separate.':
        '<strong>점점 선명해집니다.</strong> Creatine과 choline이 나뉘기 시작합니다.',
    '<strong>Three clear peaks:</strong> choline, creatine and NAA. Longer recording adds little once the signal has decayed.':
        '<strong>뚜렷한 peak 세 개:</strong> choline, creatine, NAA입니다. Decay가 끝난 뒤에는 더 오래 기록해도 거의 달라지지 않습니다.',
    '<strong>The normal pattern at TE 144 ms.</strong> NAA is the tallest peak; choline and creatine are lower and close together.':
        '<strong>TE 144 ms에서 보는 정상 양상입니다.</strong> NAA가 가장 높습니다. Choline과 creatine은 그보다 낮고 서로 가까이 붙어 있습니다.',
    'Good or bad?':
        '좋은 spectrum일까?',
    'What makes a spectrum readable?':
        'Spectrum을 제대로 읽으려면 무엇이 필요할까요?',
    'Metabolites are present in millimoles, water in tens of moles. Without water suppression, a good shim and enough signal, there is nothing to read.':
        'Metabolite는 millimole 단위로, 물은 수십 mole 단위로 들어 있습니다. Water suppression, 좋은 shimming, 충분한 signal이 없으면 읽을 것이 없습니다.',
    'How large is the water signal compared with NAA?':
        'Water signal은 NAA signal보다 얼마나 클까요?',
    'About the same':
        '거의 같다',
    'About ten times larger':
        '약 열 배 크다',
    'Thousands of times larger':
        '수천 배 크다',
    'Water protons reach about 80 mol/L, NAA methyl protons about 0.03 mol/L. Even a trace of unsuppressed water swamps the spectrum. Switch suppression off and see.':
        '물 proton은 약 80 mol/L, NAA의 methyl proton은 약 0.03 mol/L입니다. Suppression되지 않은 물이 조금만 있어도 spectrum을 뒤덮어 버립니다. Water suppression을 꺼서 확인해 보세요.',
    'Linewidth after shimming':
        'Shimming 후 linewidth',
    'Voxel side':
        'Voxel 한 변',
    'Relative SNR <strong>{0}×</strong> · scan time <strong>{1}</strong> (TR 2 s)':
        '상대 SNR <strong>{0}×</strong> · scan time <strong>{1}</strong> (TR 2 s)',
    'Voxel position':
        'Voxel 위치',
    'NAA is here':
        'NAA는 여기',
    '<strong>Only water is visible.</strong> NAA, creatine and choline are still there, thousands of times smaller.':
        '<strong>물만 보입니다.</strong> NAA, creatine, choline도 그대로 있지만 수천 배 작습니다.',
    '<strong>Poor shim.</strong> The peaks are broad: choline and creatine merge and their heights cannot be trusted.':
        '<strong>Shimming이 잘되지 않았습니다.</strong> Peak가 넓어 choline과 creatine이 합쳐지고, peak의 높이도 믿을 수 없습니다.',
    '<strong>Too little signal.</strong> Small peaks disappear in the noise. Enlarge the voxel or average longer.':
        '<strong>Signal이 너무 적습니다.</strong> 작은 peak가 noise에 묻힙니다. Voxel을 키우거나 averages를 늘리세요.',
    '<strong>A readable spectrum.</strong> Flat baseline, choline and creatine separated, peaks well above the noise.':
        '<strong>읽을 수 있는 spectrum입니다.</strong> Baseline이 평평하고, choline과 creatine이 나뉘어 있고, peak가 noise보다 훨씬 높습니다.',
    'Short or long TE?':
        'TE는 짧게 할까요, 길게 할까요?',
    'A short TE shows more metabolites. A long TE gives a simpler spectrum and has a trick that tells lactate from lipid. The example is a tumour with both.':
        'TE가 짧으면 metabolite가 더 많이 보입니다. TE가 길면 spectrum이 단순해지고, lactate와 lipid를 구별할 방법도 생깁니다. 예시는 lactate와 lipid가 모두 있는 tumor입니다.',
    'What does the lactate doublet do at TE 144 ms?':
        'TE 144 ms에서 lactate doublet은 어떻게 될까요?',
    'It disappears':
        '사라진다',
    'It points downward':
        '아래로 뒤집힌다',
    'It moves to 2 ppm':
        '2 ppm으로 옮겨 간다',
    'The neighbouring proton splits the lactate peak by J ≈ 7 Hz. After 1/J ≈ 144 ms both halves are upside down; at 288 ms they are upright again. Lipid does not do this.':
        '이웃한 proton 때문에 lactate peak는 J ≈ 7 Hz 간격으로 갈라집니다. 1/J ≈ 144 ms가 지나면 양쪽 모두 뒤집히고, 288 ms에는 다시 위를 향합니다. Lipid는 이렇게 되지 않습니다.',
    'Usual choices':
        '자주 쓰는 값',
    'Tumour spectrum at this TE':
        '이 TE에서 본 tumor의 spectrum',
    'Peak size against TE':
        'TE에 따른 peak 크기',
    'Signal (rel.)':
        'Signal (상대값)',
    '<strong>Short TE.</strong> Everything is visible, but lactate and lipid overlap at 1.3 ppm and cannot be told apart.':
        '<strong>Short TE.</strong> 모두 보이지만, lactate와 lipid가 1.3 ppm에서 겹쳐 구별할 수 없습니다.',
    '<strong>Lactate is upside down.</strong> The downward doublet at 1.3 ppm identifies lactate; lipid has mostly decayed.':
        '<strong>Lactate가 뒤집혔습니다.</strong> 1.3 ppm에서 아래로 향한 doublet이 보이면 lactate입니다. Lipid signal은 대부분 decay로 사라졌습니다.',
    '<strong>Lactate is neither up nor down.</strong> Parts of its doublet point up and parts point down, so its area is close to zero. That is why this TE is not used.':
        '<strong>Lactate가 위도 아래도 아닙니다.</strong> Doublet의 일부는 위로, 일부는 아래로 향해 면적이 거의 0이 됩니다. 그래서 이 TE는 쓰지 않습니다.',
    '<strong>Lactate is upright again.</strong> Only long-T2 metabolites are left and the signal is lower.':
        '<strong>Lactate가 다시 위를 향합니다.</strong> T2가 긴 metabolite만 남았고 signal은 더 낮습니다.',
    'Read a spectrum':
        'Spectrum 읽기',
    'How do you read it?':
        'Spectrum은 어떻게 읽을까요?',
    'Go from right to left: lipid and lactate, NAA, creatine, choline. Ask of each peak: higher or lower than normal? Then combine it with the images.':
        '오른쪽에서 왼쪽으로 lipid와 lactate, NAA, creatine, choline 순서로 봅니다. Peak마다 정상보다 높은지 낮은지 확인하고, 그 결과를 영상과 함께 판단하세요.',
    'Case A: what fits best?':
        '증례 A에 가장 잘 맞는 진단은 무엇일까요?',
    'High choline, low NAA, and lactate. Tick "Show the diagnosis" to check the other cases.':
        'Choline이 높고 NAA가 낮으며 lactate가 보입니다. "진단 보기"를 체크해 다른 증례도 확인해 보세요.',
    'Patient':
        '환자',
    'Show normal white matter for comparison':
        '정상 white matter와 비교하기',
    'Show the diagnosis':
        '진단 보기',
    'Creatine is too low to form ratios':
        'Creatine이 너무 낮아 비율을 구할 수 없습니다',
    'NAA/Cr <strong>{0}</strong> (normal {1}) · Cho/Cr <strong>{2}</strong> (normal {3})':
        'NAA/Cr <strong>{0}</strong> (정상 {1}) · Cho/Cr <strong>{2}</strong> (정상 {3})',
    'Patient spectrum':
        '환자의 spectrum',
    'Patient ({0})':
        '환자 ({0})',
    'Normal white matter':
        '정상 white matter',
    '<strong>{0}.</strong> Which peaks are higher or lower than normal? Decide first, then show the diagnosis.':
        '<strong>{0}.</strong> 정상보다 높거나 낮은 peak는 무엇일까요? 먼저 판단해 본 뒤 진단을 확인하세요.',
    '<strong>Lactate is only partly inverted,</strong> so its doublet is distorted. The inversion is complete at 144 ms.':
        '<strong>Lactate가 일부만 뒤집혀</strong> doublet의 모양이 일그러집니다. 144 ms에서 완전히 뒤집힙니다.'
}, [
    '<span class="highlight">MR</span> Spectroscopy',
    'Cho',
    'Lac',
    'Lipid',
    'Glx',
    'Lac + lipid',
    'Acetate',
    'Succinate',
    'Amino acids',
    'Ala',
    'N-acetylaspartate',
    'Creatine',
    'Choline',
    'Myo-inositol',
    'glial cells',
    'Glutamate + glutamine',
    'Lactate',
    'Lipids',
    'necrosis',
    'High-grade glioma',
    'Recent infarct',
    'Canavan disease',
    'Pyogenic abscess',
    'Chemical shift (ppm)',
    'ppm',
    'Chemical shift',
    'Spectrum',
    'Water suppression',
    'Averages',
    'Echo time',
    '<b>Myo-inositol</b>, 3.56 ppm: glial cells',
    '<b>Lipids</b>, 1.28 ppm: necrosis'
]);
