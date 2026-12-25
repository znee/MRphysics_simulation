/**
 * Korean text of Part 2. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 2: MR Parameters & Contrast | MR Physics Simulation':
        'Part 2: MR Parameters & Contrast | MR Physics 시뮬레이션',
    'Interactive educational tool for MRI signal processing and contrast mechanisms':
        '직접 조작하며 배우는 MRI signal 처리와 contrast의 원리',
    'Presets':
        '예시 설정',
    'Global Settings':
        '공통 설정',
    'Sequence Type':
        'Sequence 종류',
    'B0 Field Strength (T)':
        'B0 자기장 세기 (T)',
    'Inhomogeneity Dephasing R2′ (s⁻¹, at 1.5 T)':
        '자기장 불균일 dephasing R2′ (s⁻¹, 1.5 T 기준)',
    'How to Read Charts?':
        '그래프 읽는 법',
    'Sequence Mechanics':
        'Sequence 작동 원리',
    'Signal vs TR':
        'TR에 따른 signal',
    'Signal vs TE':
        'TE에 따른 signal',
    'Signal vs TI':
        'TI에 따른 signal',
    'Show Signed':
        '부호 표시',
    'Signal vs Flip Angle':
        'Flip angle에 따른 signal',
    'Magnetization Dynamics':
        'Magnetization의 움직임',
    'Frame 1/16':
        '프레임 1/16',
    'Current sequence parameters':
        '현재 sequence parameter',
    'Decay Rate Comparison':
        'Decay rate 비교',
    "SE: Only R2 contributes (180° cancels R2')":
        "SE: R2만 작용 (180° pulse가 R2'을 상쇄)",
    "GRE: R2* = R2 + R2' (static ΔB0 persists)":
        "GRE: R2* = R2 + R2' (고정된 ΔB0가 그대로 남음)",
    'Decay rate values':
        'Decay rate 값',
    'Understanding the Charts':
        '그래프 이해하기',
    'Signal vs Parameter Charts':
        'Parameter에 따른 signal 그래프',
    'Each chart shows how signal intensity changes as you vary a sequence parameter:':
        '각 그래프는 sequence parameter 하나를 바꿀 때 signal intensity가 어떻게 달라지는지 보여 줍니다.',
    '<strong>X-axis:</strong> The parameter being varied (TR, TE, TI, or FA)':
        '<strong>X축:</strong> 바꾸는 parameter (TR, TE, TI 또는 FA)',
    '<strong>Y-axis:</strong> Resulting signal intensity':
        '<strong>Y축:</strong> 그때 얻는 signal intensity',
    '<strong>Red dashed line:</strong> Your current parameter value':
        '<strong>빨간 점선:</strong> 현재 parameter 값',
    '<strong>Colored curves:</strong> Different tissue types':
        '<strong>색깔별 곡선:</strong> 서로 다른 조직',
    'Maximize tissue contrast by finding where curves are most separated.':
        '곡선 사이가 가장 크게 벌어지는 곳을 찾으면 조직 간 contrast를 최대로 만들 수 있습니다.',
    'Signal vs TI (Inversion Recovery)':
        'TI에 따른 signal (Inversion Recovery)',
    'The "V-shaped bounce" in IR curves occurs at the <em>Null Point</em>:':
        'IR 곡선이 "V자로 튀어 오르는" 곳이 <em>null point</em>입니다.',
    'After 180° inversion, M<sub>z</sub> starts negative and recovers toward positive':
        '180° inversion 직후 M<sub>z</sub>는 음수에서 시작해 양수 쪽으로 회복됩니다.',
    'MRI displays <strong>magnitude</strong> (absolute value), so negative appears as positive':
        'MRI는 <strong>magnitude</strong>(절댓값)를 표시하므로 음수도 양수로 보입니다.',
    'This creates a "bounce" where signal crosses zero':
        '그래서 signal이 0을 지나는 곳에서 곡선이 "튀어 오르는" 모양이 됩니다.',
    'Each tissue nulls at TI = T1·ln[2/(1 + e<sup>-TR/T1</sup>)] (≈ 0.69·T1 when TR ≫ T1; e.g., at 1.5 T: CSF ≈ 2550 ms at TR 9000, Fat ≈ 170 ms; tissue T1, and so the null TI, lengthens at higher B0, CSF ≈ unchanged)':
        '각 조직의 signal은 TI = T1·ln[2/(1 + e<sup>-TR/T1</sup>)]에서 0이 됩니다(TR ≫ T1이면 ≈ 0.69·T1). 예를 들어 1.5 T에서 CSF는 TR 9000일 때 ≈ 2550 ms, fat은 ≈ 170 ms입니다. B0가 높아지면 조직의 T1이 길어져 null TI도 길어지지만, CSF는 거의 변하지 않습니다.',
    '<strong>Tip:</strong> Toggle "Show Signed" to see the true recovery curve without the bounce.':
        '<strong>팁:</strong> "부호 표시"를 켜면 튀어 오르지 않는 실제 회복 곡선이 보입니다.',
    'Loading brain...':
        '뇌 영상을 불러오는 중...',
    'Current':
        '현재',
    'TR (ms) — IR needs TR ≥ TI + TE':
        'TR (ms) · IR에서는 TR ≥ TI + TE 필요',
    '{0} (Pure T2, dashed)':
        '{0} (T2만, 점선)',
    'TI (ms) — limited to TI ≤ TR − TE':
        'TI (ms) · TI ≤ TR − TE로 제한',
    'T1 at {0} T ≈ {1} ms (1.5 T) × (B0/1.5)^{2}; T2 held field-independent':
        '{0} T에서 T1 ≈ {1} ms (1.5 T) × (B0/1.5)^{2}; T2는 자기장 세기와 무관하다고 가정',
    '1.5 T = reference values. Higher B0 → longer T1 (WM/GM ≈ ∝ B0^0.38) and larger R2′ (shorter T2*).':
        '1.5 T = 기준값. B0 증가 → T1이 길어지고(WM/GM ≈ ∝ B0^0.38) R2′이 커짐(T2*는 짧아짐).',
    'at the same TR, less T1 recovery; STIR fat-null TI lengthens':
        '같은 TR에서 T1 recovery가 덜 되고, STIR의 fat null TI가 길어짐',
    'at the same TR, more T1 recovery; STIR fat-null TI shortens':
        '같은 TR에서 T1 recovery가 더 되고, STIR의 fat null TI가 짧아짐',
    '{0} T: T1 ×{1} (WM/GM), ×{2} (fat), CSF ≈ same → {3}. R2′ ×{4} → {5}. S ∝ B0.':
        '{0} T: T1 ×{1} (WM/GM), ×{2} (fat), CSF ≈ 그대로 → {3}. R2′ ×{4} → {5}. S ∝ B0.',
    'shorter T2*':
        'T2*가 짧아짐',
    'longer T2*':
        'T2*가 길어짐',
    'Approximate model: T1(B0) ≈ T1(1.5 T)·(B0/1.5)^b, b ≈ 0.38 WM/GM (after Rooney et al., MRM 2007), ≈ 0.2 fat, ≈ 0 CSF. R2′ ∝ B0. T2 treated as field-independent (simplification). Signal scaled ∝ B0 (≈ SNR), which cancels in the auto-windowed image.':
        '근사 모델: T1(B0) ≈ T1(1.5 T)·(B0/1.5)^b, b는 WM/GM ≈ 0.38 (Rooney et al., MRM 2007에 따름), fat ≈ 0.2, CSF ≈ 0. R2′ ∝ B0. T2는 자기장 세기와 무관하다고 단순화했습니다. Signal ∝ B0로 계산하지만(≈ SNR), 영상에서는 window가 자동으로 맞춰지므로 그 차이가 상쇄됩니다.',
    '▶ Play':
        '▶ 재생',
    '⏸ Pause':
        '⏸ 일시정지',
    'Mz aligned with B0, no transverse magnetization':
        'Mz가 B0와 나란하고, transverse magnetization은 없습니다.',
    'RF pulse tips Mz into transverse plane (Mxy)':
        'RF pulse가 Mz를 transverse plane으로 눕힙니다(Mxy).',
    'Spins precess, begin to dephase due to T2* effects':
        'Spin이 precession하면서 T2* 효과로 dephasing되기 시작합니다.',
    'Field inhomogeneities cause progressive phase spread':
        '자기장이 불균일해서 phase가 점점 더 벌어집니다.',
    'Signal decreases as spins lose coherence':
        'Spin이 coherence를 잃으면서 signal이 줄어듭니다.',
    'T2* decay continues, spins spread across phase wheel':
        'T2* decay가 계속되면서 spin이 phase 원을 따라 넓게 퍼집니다.',
    'Dephasing close to its maximum before the 180° pulse':
        '180° pulse를 앞두고 dephasing이 거의 최대에 이릅니다.',
    'Pre-180° Pulse':
        '180° pulse 직전',
    'Preparing for refocusing pulse':
        'Refocusing pulse를 준비합니다.',
    'Refocusing pulse flips spin phases - fast spins now behind':
        'Refocusing pulse가 spin의 phase를 뒤집습니다. 이제 빠른 spin이 뒤에 있습니다.',
    'Spins begin to reconverge as fast ones catch up':
        '빠른 spin이 따라잡으면서 spin이 다시 모이기 시작합니다.',
    'Phase coherence increasing':
        'Phase coherence가 높아집니다.',
    'Spins approaching alignment':
        'Spin이 점점 나란해집니다.',
    'Nearly rephased - signal recovering':
        '거의 rephasing되었습니다. Signal이 회복되고 있습니다.',
    'Almost at echo peak':
        'Echo의 peak에 거의 다 왔습니다.',
    'Near Echo':
        'Echo 직전',
    'Spins nearly fully rephased':
        'Spin이 거의 완전히 rephasing되었습니다.',
    'Maximum signal - field inhomogeneity refocused, only T2 decay remains':
        'Signal이 최대입니다. 자기장 불균일의 효과는 refocusing되어 사라지고 T2 decay만 남습니다.',
    'Mz aligned with B0, ready for excitation':
        'Mz가 B0와 나란하고, excitation할 준비가 되었습니다.',
    '{0}° pulse tips partial Mz into Mxy':
        '{0}° pulse가 Mz의 일부를 Mxy로 눕힙니다.',
    'Spins precess and dephase due to gradients + T2*':
        'Spin이 precession하면서 gradient와 T2* 때문에 dephasing됩니다.',
    'Gradient dephasing + field inhomogeneity effects':
        'Gradient로 생기는 dephasing에 자기장 불균일의 효과가 더해집니다.',
    'Rapid signal loss from gradient and T2*':
        'Gradient와 T2* 때문에 signal이 빠르게 줄어듭니다.',
    'Continued dephasing - low signal':
        'Dephasing이 계속되어 signal이 낮습니다.',
    'Gradient-induced dephasing close to its maximum':
        'Gradient로 생긴 dephasing이 거의 최대에 이릅니다.',
    'Gradient Reversal':
        'Gradient 반전',
    'Readout gradient polarity reversed':
        'Readout gradient의 극성을 뒤집었습니다.',
    'Gradient rephasing begins - spins reconverging':
        'Gradient rephasing이 시작되어 spin이 다시 모입니다.',
    'Partial recovery of phase coherence':
        'Phase coherence가 일부 회복됩니다.',
    'T2* effects remain - incomplete refocus':
        'T2* 효과가 남아 있어 refocusing이 완전하지 않습니다.',
    'Approaching gradient echo':
        'Gradient echo에 가까워집니다.',
    'Nearly at echo center':
        'Echo의 중심에 거의 다 왔습니다.',
    'Gradient-induced dephasing cancelled':
        'Gradient로 생긴 dephasing이 상쇄되었습니다.',
    'T2* effects persist - lower signal than SE':
        'T2* 효과는 그대로 남아 SE보다 signal이 낮습니다.',
    'Partial refocus - T2* decay remains (no 180° pulse)':
        '일부만 refocusing됩니다. 180° pulse가 없어서 T2* decay는 그대로 남습니다.',
    'Mz at maximum (+M0), aligned with B0':
        'Mz가 최댓값(+M0)이고 B0와 나란합니다.',
    'Inversion pulse flips Mz to -M0':
        'Inversion pulse가 Mz를 -M0로 뒤집습니다.',
    'Mz recovering toward +M0 via T1 relaxation':
        'T1 relaxation으로 Mz가 +M0 쪽으로 회복됩니다.',
    'Longitudinal magnetization increasing':
        'Longitudinal magnetization이 증가합니다.',
    'Mz approaching null point':
        'Mz가 null point에 가까워집니다.',
    'Recovery continues - Mz may cross zero':
        '회복이 계속됩니다. Mz가 0을 지날 수도 있습니다.',
    'Tissue-specific recovery rates create contrast':
        '조직마다 회복 속도가 달라서 contrast가 생깁니다.',
    'Near TI - time for readout':
        'TI가 다 되어 갑니다. 이제 readout할 때입니다.',
    'Mz value determines signal magnitude':
        'Readout하는 순간의 Mz 값이 signal의 magnitude를 결정합니다.',
    'TI={0}ms reached - readout pulse applied':
        'TI={0}ms가 되어 readout pulse를 줍니다.',
    'Excitation converts Mz to Mxy; a 180° refocusing pulse follows (IR spin echo)':
        'Excitation으로 Mz가 Mxy로 바뀌고, 이어서 180° refocusing pulse가 옵니다(IR spin echo).',
    'Spins dephase (field inhomogeneity + T2)':
        'Spin이 dephasing됩니다(자기장 불균일 + T2).',
    'Refocusing pulse at TI + TE/2 flips spin phases':
        'TI + TE/2에 주는 refocusing pulse가 spin의 phase를 뒤집습니다.',
    'Spins reconverge as fast ones catch up':
        '빠른 spin이 따라잡으면서 spin이 다시 모입니다.',
    'Echo at TI + TE: IR (T1) contrast with T2 decay, inhomogeneity refocused':
        'TI + TE에 생기는 echo입니다. IR (T1) contrast에 T2 decay가 더해지고, 자기장 불균일의 효과는 refocusing되어 사라집니다.',
    'Unknown':
        '알 수 없음',
    'Current TE':
        '현재 TE',
    'At TI':
        'TI 시점',
    'R2′ = 2π·Δf (Δf ≈ {0} Hz at 1.5 T), ∝ B0 → {1} s⁻¹ at {2} T<br>':
        'R2′ = 2π·Δf (1.5 T에서 Δf ≈ {0} Hz), ∝ B0 → {2} T에서 {1} s⁻¹<br>',
    'WM: T2={0}ms → T2*={1}ms (R2′={2} s⁻¹ at {3} T)':
        'WM: T2={0}ms → T2*={1}ms ({3} T에서 R2′={2} s⁻¹)',
    'scaled to the brightest tissue':
        '가장 밝은 조직에 맞춰 표시',
    'Why does the image look like this?':
        '왜 이렇게 보일까요?',
    '<b>Between the pulses (TR)</b> M grows back along B₀ with T1: white matter to {0} of its maximum, CSF to {1}.':
        '<b>Pulse 사이(TR)</b>에 M이 T1에 따라 B₀ 방향으로 회복됩니다. White matter는 최댓값의 {0}, CSF는 {1}까지 회복했습니다.',
    '<b>Between the pulses (TR)</b> M grows back with T1 and settles in a steady state (Part 1): white matter at {0} of its maximum, CSF at {1}.':
        '<b>Pulse 사이(TR)</b>에 M이 T1에 따라 회복되면서 steady state에 이릅니다(Part 1). White matter는 최댓값의 {0}, CSF는 {1}입니다.',
    '<b>After the 180° pulse (TI)</b> M grows back with T1, from below zero to above: white matter is at {0} of its maximum, CSF at {1}, fat at {2}.':
        '<b>180° pulse 이후(TI)</b> M이 T1에 따라 음수에서 양수로 회복됩니다. 지금 white matter는 최댓값의 {0}, CSF는 {1}, fat은 {2}입니다.',
    '<b>Until the signal is read (TE)</b> it fades with T2*: white matter keeps {0}, CSF {1}.':
        '<b>Signal을 읽을 때까지(TE)</b> signal이 T2*에 따라 줄어듭니다. White matter는 {0}, CSF는 {1}가 남습니다.',
    '<b>Until the signal is read (TE)</b> it fades with T2: white matter keeps {0}, CSF {1}.':
        '<b>Signal을 읽을 때까지(TE)</b> signal이 T2에 따라 줄어듭니다. White matter는 {0}, CSF는 {1}가 남습니다.',
    '<strong>No signal.</strong> A flip angle of 180° only turns M over and leaves nothing in the transverse plane.':
        '<strong>Signal이 없습니다.</strong> Flip angle이 180°이면 M이 반대 방향으로 뒤집힐 뿐, transverse plane에는 남지 않습니다.',
    'M below zero gives signal too, because the image shows only its size.':
        'M이 음수여도 그 크기만큼 밝게 보입니다. 영상은 M의 크기만 보여 주기 때문입니다.',
    '<strong>No tissue is nulled.</strong> A tissue turns black when TI falls where its curve in "Signal vs TI" touches zero.':
        '<strong>Null된 조직이 없습니다.</strong> "TI에 따른 signal" 그래프에서 조직의 곡선이 0에 닿는 곳에 TI를 맞추면 그 조직이 검게 보입니다.',
    'FLAIR uses this to darken CSF in a T2-weighted image.':
        'FLAIR는 이 원리로 T2-weighted 영상에서 CSF를 어둡게 합니다.',
    'STIR uses this to remove fat.':
        'STIR는 이 원리로 fat의 signal을 없앱니다.',
    '<strong>Nulled: {0}.</strong> There M is close to zero at this TI, so the pulse finds almost nothing to tip.':
        '<strong>Null된 조직: {0}.</strong> 이 TI에서 M이 0에 가까워 pulse가 눕힐 M이 거의 없습니다.',
    '<strong>T1 weighting: white matter is brighter than CSF.</strong> The TR is too short for CSF, which grows back slowly, so the next pulse finds little M to tip.':
        '<strong>T1 weighting: white matter가 CSF보다 밝습니다.</strong> TR이 짧아 천천히 회복하는 CSF에는 다음 pulse가 눕힐 M이 적습니다.',
    '<strong>T2* weighting: CSF is brighter than white matter.</strong> The TE is long enough for white matter to fade much more than CSF.':
        '<strong>T2* weighting: CSF가 white matter보다 밝습니다.</strong> TE가 길어 white matter의 signal이 CSF보다 훨씬 많이 줄었습니다.',
    '<strong>T2 weighting: CSF is brighter than white matter.</strong> The TE is long enough for white matter to fade much more than CSF.':
        '<strong>T2 weighting: CSF가 white matter보다 밝습니다.</strong> TE가 길어 white matter의 signal이 CSF보다 훨씬 많이 줄었습니다.',
    '<strong>CSF is brighter than white matter.</strong> It has the most protons and fades least. This outweighs its slow recovery.':
        '<strong>CSF가 white matter보다 밝습니다.</strong> CSF는 proton이 가장 많고 signal도 가장 적게 줄어듭니다. 그래서 회복이 느린데도 더 밝습니다.',
    '<strong>Mostly proton density.</strong> A long TR and a short TE leave little T1 or T2 contrast between gray and white matter.':
        '<strong>주로 proton density가 보입니다.</strong> TR이 길고 TE가 짧으면 gray matter와 white matter 사이에 T1과 T2에 의한 contrast가 거의 남지 않습니다.',
    '<strong>CSF and white matter look alike.</strong> CSF grows back slowly but also fades slowly, and here the two roughly cancel.':
        '<strong>CSF와 white matter의 밝기가 비슷합니다.</strong> CSF는 회복도 느리고 감소도 느린데, 여기서는 두 효과가 거의 상쇄됩니다.',
    '<strong>Mostly proton density.</strong> Little T1 or T2* contrast is left between gray and white matter.':
        '<strong>주로 proton density가 보입니다.</strong> Gray matter와 white matter 사이에 T1과 T2*에 의한 contrast가 거의 남지 않습니다.',
    'CSF has the most protons but is only back to {0}%, so it does not stand out.':
        'CSF는 proton이 가장 많지만 {0}%까지만 회복되어 두드러지지 않습니다.',
    '<strong>White matter is brighter than CSF.</strong> CSF grows back slowly, so the next pulse finds less M to tip. Gray matter is brighter still, so this is not a T1-weighted image.':
        '<strong>White matter가 CSF보다 밝습니다.</strong> CSF는 천천히 회복하므로 다음 pulse가 눕힐 M이 더 적습니다. Gray matter가 white matter보다 더 밝으므로 T1-weighted 영상은 아닙니다.',
    '<strong>Almost no signal is left.</strong> At this TE every tissue has faded, so a real image would show mostly noise.':
        '<strong>Signal이 거의 남지 않았습니다.</strong> 이 TE에서는 모든 조직의 signal이 거의 사라져 실제 영상이라면 대부분 noise로 보입니다.',
    '<strong>Almost no signal.</strong> The signal of every tissue is close to zero, so the image is black.':
        '<strong>Signal이 거의 없습니다.</strong> 모든 조직의 signal이 0에 가까워 영상이 검게 보입니다.'
}, [
    'MR Parameters and <span class="highlight">Contrast</span>',
    'T1-Weighted',
    'T2-Weighted',
    'T2*-Weighted',
    'Proton Density',
    'Spin Echo (SE)',
    'Gradient Echo (GRE)',
    'Inversion Recovery (IR)',
    'Larmor Frequency:',
    'Sequence Parameters',
    'Jinhee Jang, MD, PhD',
    "Department of Radiology, Seoul St. Mary's Hospital",
    'Pulse Sequence Timeline',
    'Timing parameters',
    'Mxy (Transverse)',
    'Mz (Longitudinal)',
    'Flip Angle (°)',
    'spoiler',
    'Mxy',
    'Fat',
    'Gray Matter',
    'White Matter',
    'T2 Decay (SE)',
    'T2* Decay (GRE)',
    'Equilibrium',
    '90° Excitation',
    'Free Precession',
    'Dephasing',
    'Max Dephase',
    '180° Refocus',
    'Rephasing',
    'Spin Echo!',
    'α° Excitation',
    'Gradient Echo',
    '180° Inversion',
    'T1 Recovery',
    '{0}° Excitation',
    'Spin Echo',
    'Signal: {0}%'
]);
