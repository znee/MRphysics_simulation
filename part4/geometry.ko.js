/**
 * Korean text of Part 4.1. Left: the English text exactly as in the page or script ({0} = a value).
 * Second list: texts that stay in English. How it works: ../common/i18n.js
 */
I18N.add({
    'Part 4.1: k-Space Geometry | MR Physics Simulation':
        'Part 4.1: k-Space Geometry | MR Physics 시뮬레이션',
    'How the shape of the measurement sets the shape of the image':
        '측정하는 모양에 따라 영상의 모양이 정해지는 원리',
    '<b>Read the numbers.</b> k<sub>x</sub> = 3 means that the gradient has twisted the phase by three full turns from the left edge of the field of view to the right edge.':
        '<b>숫자 읽기.</b> k<sub>x</sub> = 3은 FOV의 왼쪽 끝에서 오른쪽 끝까지 가는 동안 gradient가 phase를 세 바퀴 돌려 놓았다는 뜻입니다.',
    '<b>Try the dot.</b> Its signal stays strong everywhere in k-space: a sharp point contains all spatial frequencies. <b>Try the striped disc:</b> it is bright where the pattern matches its own stripes, at k<sub>x</sub> = ±6.':
        '<b>작은 점을 골라 보세요.</b> k-space 어디에서나 signal이 강합니다. 아주 작은 점 하나에는 모든 spatial frequency가 들어 있기 때문입니다. <b>줄무늬 원판도 골라 보세요.</b> 입힌 줄무늬가 원판 자체의 줄무늬와 맞는 곳, 곧 k<sub>x</sub> = ±6에서 k-space가 밝습니다.',
    '<b>The coloured line</b> adds up the voxels row by row. When the voxels agree it runs straight and gets long; when they disagree it curls up.':
        '<b>색이 있는 선</b>은 voxel을 한 행씩 더해 나간 것입니다. Voxel끼리 phase가 맞으면 선이 곧고 길게 뻗고, 어긋나면 동그랗게 말립니다.',
    '<b>Phase and frequency encoding are the same thing.</b> Both are travel in k-space. The phase-encoding gradient is a short trip along k<sub>y</sub> before the readout; the frequency-encoding gradient travels along k<sub>x</sub> while the receiver is on.':
        '<b>Phase encoding과 frequency encoding은 같은 것입니다.</b> 둘 다 k-space 안에서 이동하는 일입니다. Phase encoding gradient는 readout 전에 k<sub>y</sub> 방향으로 짧게 이동시키고, frequency encoding gradient는 receiver가 켜져 있는 동안 k<sub>x</sub> 방향으로 이동시킵니다.',
    '<b>The echo</b> occurs when the path crosses the centre: all voxels are in step again.':
        '<b>Echo</b>는 경로가 중심을 지날 때 생깁니다. 이때 모든 voxel의 phase가 다시 맞습니다.',
    '<b>A 180° pulse</b> (not shown) jumps to the opposite side of the centre.':
        '<b>180° pulse</b>를 주면 중심의 반대편으로 건너뜁니다(그림에는 없음).',
    'Sixteen lines are drawn here; a clinical image needs 128 to 512.':
        '여기서는 선을 16개만 그렸습니다. 임상 영상에는 128~512개가 필요합니다.',
    '<b>FOV = 1/Δk.</b> If the head is larger than the FOV, the part outside wraps to the opposite side. This shows along the phase direction (here up-down). Along the frequency direction scanners sample faster and filter, so the image is simply cut off.':
        '<b>FOV = 1/Δk.</b> 머리가 FOV보다 크면 벗어난 부분이 반대쪽으로 넘어옵니다. 이 현상은 phase 방향(여기서는 위아래)으로 나타납니다. Frequency 방향으로는 스캐너가 더 빨리 sampling하고 filter로 걸러 내므로 영상이 그냥 잘릴 뿐입니다.',
    '<b>Pixel = 1/(2 k<sub>max</sub>).</b> Going further out needs a longer or stronger readout gradient, and more phase-encoding steps, which cost scan time.':
        '<b>Pixel = 1/(2 k<sub>max</sub>).</b> 더 바깥까지 가려면 readout gradient가 더 길거나 강해야 합니다. Phase encoding 횟수도 늘려야 하므로 scan time이 길어집니다.',
    '<b>Same rule as in Fourier step 4:</b> sampling interval sets the range, total coverage sets the detail.':
        '<b>Fourier transform 4단계와 같은 규칙입니다.</b> Sampling 간격이 범위를 정하고, sampling한 전체 폭이 세밀함을 정합니다.',
    'Smaller pixels also hold less signal; the next lesson shows the price in SNR and time.':
        'Pixel이 작으면 그 안의 signal도 적습니다. SNR과 시간에 어떤 영향을 주는지는 다음 강의에서 다룹니다.',
    '<b>Centre = contrast and signal, edge = detail.</b> Both parts cover the whole image; they just carry different kinds of information.':
        '<b>중심 = contrast와 signal, 가장자리 = 세부.</b> 둘 다 영상 전체에 관여합니다. 담고 있는 정보의 종류가 다를 뿐입니다.',
    'Where this is used.':
        '이렇게 쓰입니다.',
    '<b>Contrast-enhanced MRA:</b> the centre is collected first, when arterial contrast peaks.':
        '<b>Contrast-enhanced MRA:</b> 동맥의 contrast가 가장 높을 때 중심부터 얻습니다.',
    '<b>TSE/FSE:</b> the echo placed at the centre decides the weighting.':
        '<b>TSE/FSE:</b> 중심에 놓인 echo가 weighting을 결정합니다.',
    '<b>Keyhole and view sharing:</b> only the centre is refreshed at every time point.':
        '<b>Keyhole과 view sharing:</b> 시점마다 중심만 새로 얻습니다.',
    '<b>Motion</b> while the centre is collected does the most harm.':
        '<b>움직임</b>은 중심을 얻는 동안 일어날 때 가장 해롭습니다.',
    '|S| = {0} of the maximum':
        '|S| = 최댓값의 {0}',
    'magnified ×{0}':
        '×{0} 확대',
    'Line by line':
        '한 줄씩',
    'Most routine imaging. Robust and predictable; one line per excitation makes it slow, so TSE/FSE collects several lines per excitation.':
        '대부분의 일반 검사에 쓰입니다. 안정적이고 결과를 예측하기 쉽습니다. Excitation 한 번에 선을 하나만 얻으면 느리므로, TSE/FSE는 excitation 한 번에 선을 여러 개 얻습니다.',
    'Diffusion and fMRI. The whole image in one excitation (tens of ms), at the price of distortion near air and bone.':
        'Diffusion과 fMRI에 쓰입니다. Excitation 한 번(수십 ms)으로 영상 전체를 얻지만, 그 대신 공기와 뼈 근처에 distortion이 생깁니다.',
    'Moving regions (free-breathing abdomen, cardiac). Every spoke crosses the centre, so motion gives mild streaks instead of ghosts.':
        '움직이는 부위(자유 호흡 중인 복부, 심장)에 쓰입니다. 모든 spoke가 중심을 지나므로 움직임이 있어도 ghost 대신 약한 streak만 생깁니다.',
    'Fast cardiac, perfusion and fMRI scans. Very efficient; field errors blur the image instead of shifting it.':
        '심장, perfusion, fMRI를 빠르게 검사할 때 쓰입니다. 효율이 매우 높습니다. 자기장이 고르지 않으면 영상이 밀리는 대신 흐려집니다.',
    'dots: every 8th sample · frame: ±k max':
        '점: sample 8개마다 하나 · 테두리: ±k max',
    'One point':
        '점 하나',
    'What does one point of k-space mean?':
        'k-space의 점 하나는 무엇을 뜻할까요?',
    'Gradients impose a stripe pattern on the patient. The coil adds up every voxel under that pattern, and the total is one point. Click in k-space to choose the pattern.':
        'Gradient는 환자에게 줄무늬를 입힙니다. Coil은 줄무늬를 입은 모든 voxel을 더하고, 그 합이 점 하나가 됩니다. k-space를 클릭해 줄무늬를 골라 보세요.',
    'Which part of the patient does a single k-space point describe?':
        'k-space의 점 하나는 환자의 어느 부분을 나타낼까요?',
    'The voxel at the same place in the image':
        '영상에서 같은 자리에 있는 voxel',
    'The whole slice':
        'Slice 전체',
    'One row of the image':
        '영상의 한 행',
    'The coil always hears every voxel at once. A k-space point says how strongly the whole slice matches one stripe pattern. It is not a pixel.':
        'Coil은 언제나 모든 voxel의 signal을 한꺼번에 받습니다. k-space의 점 하나는 slice 전체가 한 줄무늬와 얼마나 잘 맞는지를 나타냅니다. 이 점은 pixel이 아닙니다.',
    'k<sub>x</sub> (stripes across)':
        'k<sub>x</sub> (좌우로 반복되는 횟수)',
    'k<sub>y</sub> (stripes up-down)':
        'k<sub>y</sub> (위아래로 반복되는 횟수)',
    'Object':
        '물체',
    'Brain':
        '뇌',
    'Disc':
        '원판',
    'One small dot':
        '작은 점 하나',
    'Striped disc (6 cycles)':
        '줄무늬 원판 (6주기)',
    '1. Patient under the stripe pattern':
        '1. 줄무늬를 입힌 환자',
    '2. All voxels added up':
        '2. 모든 voxel의 합',
    '3. Stored as one point':
        '3. 점 하나로 저장',
    'click or drag':
        '클릭하거나 끌기',
    'Loading the image…':
        '영상을 불러오는 중…',
    '<strong>The centre: no stripes.</strong> All voxels are in step, so the signal is largest. It equals the total brightness of the slice.':
        '<strong>중심: 줄무늬 없음.</strong> 모든 voxel의 phase가 맞아 signal이 가장 큽니다. 이 값은 slice 전체의 밝기를 더한 것과 같습니다.',
    '<strong>Coarse stripes, near the centre.</strong> Voxels under opposite parts of a stripe cancel: {0} of the maximum is left.':
        '<strong>굵은 줄무늬, 중심 근처.</strong> 줄무늬의 밝은 쪽과 어두운 쪽에 놓인 voxel끼리 상쇄되어 signal이 최댓값의 {0}만 남습니다.',
    '<strong>Fine stripes, far from the centre.</strong> Neighbouring voxels cancel, so only {0} is left. Edges and small detail live here.':
        '<strong>촘촘한 줄무늬, 중심에서 먼 곳.</strong> 이웃한 voxel끼리 상쇄되어 {0}만 남습니다. 윤곽과 작은 구조의 정보가 여기에 담겨 있습니다.',
    'How do gradients move us through k-space?':
        'Gradient로 k-space를 어떻게 돌아다닐까요?',
    'Every excitation starts at the centre. From there the gradients steer: their direction sets where we go, their strength how fast. Only the points passed with the receiver on are stored.':
        'Excitation을 할 때마다 중심에서 출발합니다. 그다음은 gradient로 조종합니다. Gradient의 방향이 갈 곳을 정하고, 세기가 속도를 정합니다. Receiver를 켠 채로 지나간 점만 저장됩니다.',
    'A gradient stays on with constant strength. What happens in k-space?':
        'Gradient를 일정한 세기로 계속 켜 두면 k-space에서는 어떤 일이 일어날까요?',
    'We stay at one point':
        '한 점에 머문다',
    'We travel in a straight line at constant speed':
        '일정한 속도로 직선을 따라 이동한다',
    'We jump to the edge':
        '가장자리로 건너뛴다',
    'k is the running total of the gradient: k(t) = (γ/2π) ∫ G dt. A constant gradient means steady travel, a reversed gradient means travelling back.':
        'k는 gradient를 계속 누적한 값입니다: k(t) = (γ/2π) ∫ G dt. Gradient가 일정하면 일정한 속도로 나아가고, gradient를 뒤집으면 되돌아옵니다.',
    'Follow the path':
        '경로 따라가기',
    '<strong>One excitation</strong> for this image.':
        '이 영상은 <strong>excitation 한 번</strong>으로 얻습니다.',
    '<strong>{0} excitations</strong> for this image.':
        '이 영상을 얻으려면 <strong>excitation {0}번</strong>이 필요합니다.',
    'Path through k-space':
        'k-space 속 경로',
    'dots = stored samples':
        '점 = 저장한 sample',
    'what the scanner plays':
        '스캐너가 내보내는 파형',
    'receiver on':
        'receiver 켬',
    'Time since the excitation (ms, schematic)':
        'Excitation 후 시간 (ms, 모식도)',
    'Time':
        '시간',
    'Gradient strength':
        'Gradient 세기',
    'excitation {0} of {1}':
        'excitation {0}/{1}',
    '<strong>Excitation.</strong> All spins are in step: we are at the centre of k-space.':
        '<strong>Excitation.</strong> 모든 spin의 phase가 맞습니다. 지금 위치는 k-space의 중심입니다.',
    '<strong>k-space is covered.</strong> An inverse Fourier transform now gives the image, whatever the path was.':
        '<strong>k-space를 다 채웠습니다.</strong> 어떤 경로로 채웠든 이제 inverse Fourier transform을 하면 영상이 나옵니다.',
    '<strong>Readout.</strong> Gx is on and the receiver stores one horizontal line.':
        '<strong>Readout.</strong> Gx가 켜져 있고 receiver가 가로선 하나를 저장합니다.',
    '<strong>Set-up.</strong> Gy picks the line, Gx moves to its left end.':
        '<strong>준비.</strong> Gy로 선을 고르고, Gx로 그 선의 왼쪽 끝까지 갑니다.',
    '<strong>EPI.</strong> Gx swings back and forth, and a small Gy blip steps up one line each time.':
        '<strong>EPI.</strong> Gx가 방향을 번갈아 바꾸고, 그때마다 작은 Gy blip이 선 하나만큼 위로 옮겨 줍니다.',
    '<strong>Radial.</strong> Gx and Gy are on together. Their ratio sets the angle of the spoke.':
        '<strong>Radial.</strong> Gx와 Gy를 함께 켭니다. 둘의 비율이 spoke의 각도를 정합니다.',
    '<strong>Spiral.</strong> Both gradients oscillate and grow, winding out from the centre.':
        '<strong>Spiral.</strong> 두 gradient가 진동하면서 점점 커지고, 경로는 중심에서 바깥으로 감겨 나갑니다.',
    'FOV & pixel size':
        'FOV와 pixel 크기',
    'What sets the field of view and the pixel size?':
        'FOV와 pixel 크기는 무엇이 정할까요?',
    'Two distances in k-space decide it all. The gap between samples sets the field of view. The distance to the outermost sample sets the pixel size.':
        '모든 것은 k-space의 두 거리로 정해집니다. Sample 사이의 간격이 FOV를 정하고, 가장 바깥 sample까지의 거리가 pixel 크기를 정합니다.',
    'You halve the field of view and keep the matrix. What must happen in k-space?':
        'Matrix는 그대로 두고 FOV를 절반으로 줄입니다. k-space에서는 무엇이 달라져야 할까요?',
    'Samples move closer together':
        'Sample 간격이 좁아진다',
    'Samples move further apart and reach further out':
        'Sample 간격이 넓어지고 더 바깥까지 간다',
    'Nothing changes':
        '아무것도 달라지지 않는다',
    'FOV = 1/Δk, so half the FOV needs twice the gap. With the same number of samples the outermost one is now twice as far out: pixels are half as big.':
        'FOV = 1/Δk이므로 FOV가 절반이면 간격은 두 배여야 합니다. Sample 수가 같으면 가장 바깥 sample도 두 배 멀어지므로 pixel 크기는 절반이 됩니다.',
    'Field of view':
        'FOV',
    'Gap Δk = 1/FOV = <strong>{0} /m</strong><br>Reach k<sub>max</sub> = <strong>{1} /m</strong><br>Pixel = FOV/matrix = <strong>{2} mm</strong>':
        '간격 Δk = 1/FOV = <strong>{0} /m</strong><br>최대 거리 k<sub>max</sub> = <strong>{1} /m</strong><br>Pixel = FOV/matrix = <strong>{2} mm</strong>',
    'Samples in k-space':
        'k-space의 sample',
    'Resulting image':
        '결과 영상',
    '<strong>Wrap-around, and cut off at the sides.</strong> The front and the back of the head fold over each other. Along the frequency direction (here left-right) the image is cut off instead.':
        '<strong>Wrap-around, 그리고 양옆이 잘림.</strong> 머리의 앞쪽과 뒤쪽이 서로 겹칩니다. Frequency 방향(여기서는 좌우)으로는 겹치지 않고 잘리기만 합니다.',
    '<strong>Wrap-around.</strong> The gap between samples is too large for this head, so its front and back fold over each other.':
        '<strong>Wrap-around.</strong> 이 머리를 담기에는 sample 간격이 너무 넓어 앞쪽과 뒤쪽이 서로 겹칩니다.',
    '<strong>Wrap-around begins.</strong> The head is 206 mm long. The scalp of the forehead and of the back of the head already appears on the opposite side.':
        '<strong>Wrap-around가 시작됩니다.</strong> 머리의 앞뒤 길이는 206 mm입니다. 이마와 뒤통수의 scalp이 벌써 반대쪽에 나타납니다.',
    '<strong>Coarse pixels.</strong> Only the centre of k-space is sampled, so pixels are {0} mm wide.':
        '<strong>거친 pixel.</strong> k-space의 중심만 sampling했으므로 pixel의 폭이 {0} mm입니다.',
    '<strong>The head fits, pixels are {0} mm.</strong> Shrink the FOV to see it wrap, or the matrix to see it blur.':
        '<strong>머리가 다 들어오고 pixel은 {0} mm입니다.</strong> FOV를 줄이면 wrap-around가 생기고, matrix를 줄이면 영상이 흐려집니다. 직접 확인해 보세요.',
    'Centre & edge':
        '중심과 가장자리',
    'What lives in the centre, and what at the edge?':
        '중심에는 무엇이 있고 가장자리에는 무엇이 있을까요?',
    'Keep only a part of k-space and look at the image. Then combine the centre of one scan with the edge of another.':
        'k-space의 일부만 남기고 영상을 보세요. 그다음 한 영상의 k-space 중심을 다른 영상의 k-space 가장자리와 합쳐 보세요.',
    'The centre comes from a T2-weighted scan and all the rest from a T1-weighted scan. What does the image look like?':
        'k-space의 중심은 T2-weighted 영상에서, 나머지는 모두 T1-weighted 영상에서 가져왔습니다. 합친 영상은 어떻게 보일까요?',
    'An even mix of both':
        '둘이 반반 섞인 영상',
    'The centre carries the contrast. In TSE/FSE this is why the echo that fills the centre sets the "effective TE" of the image.':
        'Contrast는 중심에 담겨 있습니다. 그래서 TSE/FSE에서는 중심을 채우는 echo가 영상의 "effective TE"를 정합니다.',
    'Which part is used':
        '사용할 부분',
    'Centre only':
        '중심만',
    'Edge only':
        '가장자리만',
    'Everything':
        '전체',
    'T2w centre + T1w edge':
        'T2w 중심 + T1w 가장자리',
    'T1w centre + T2w edge':
        'T1w 중심 + T2w 가장자리',
    'Size of the centre':
        '중심의 크기',
    '{0}% of the way out':
        '가장자리까지의 {0}%',
    'The centre holds <strong>{0}%</strong> of all samples':
        '전체 sample의 <strong>{0}%</strong>가 중심에 들어 있습니다',
    'k-space used':
        '사용한 k-space',
    'Continue: Image quality →':
        '이어서: Image quality →',
    '<strong>Centre only.</strong> Contrast is right, but the image is blurred.':
        '<strong>중심만.</strong> Contrast는 맞지만 영상이 흐립니다.',
    '<strong>Edge only.</strong> Sharp outlines, but hardly any contrast between larger areas (shown brighter).':
        '<strong>가장자리만.</strong> 윤곽은 선명하지만 넓은 영역 사이의 contrast는 거의 없습니다(더 밝게 표시).',
    '<strong>All of k-space.</strong> Contrast and detail together.':
        '<strong>k-space 전체.</strong> Contrast와 세부가 모두 있습니다.',
    '<strong>T2w centre with T1w edge.</strong> CSF is bright: the centre decides the contrast.':
        '<strong>T2w 중심과 T1w 가장자리.</strong> CSF가 밝습니다. Contrast는 중심이 결정합니다.',
    '<strong>T1w centre with T2w edge.</strong> The ventricles are dark, although most of the samples are T2-weighted. The centre decides the contrast.':
        '<strong>T1w 중심과 T2w 가장자리.</strong> Sample은 대부분 T2-weighted인데도 뇌실이 어둡습니다. Contrast는 중심이 결정합니다.',
    '<strong>T1w centre with T2w edge.</strong> The frontal horns are dark, although most of the samples are T2-weighted. Narrow CSF spaces count as detail and stay bright.':
        '<strong>T1w 중심과 T2w 가장자리.</strong> Sample은 대부분 T2-weighted인데도 frontal horn이 어둡습니다. 좁은 CSF 공간은 세부에 해당하므로 밝게 남습니다.',
    '<strong>A small dot.</strong> A few neighbouring voxels cannot cancel completely: {0} of the maximum is left.':
        '<strong>작은 점.</strong> 이웃한 voxel 몇 개만으로는 완전히 상쇄될 수 없습니다. Signal은 최댓값의 {0}입니다.',
    "<strong>A match.</strong> The pattern lines up with the disc's own stripes: {0} of the maximum.":
        '<strong>일치.</strong> 입힌 줄무늬가 원판 자체의 줄무늬와 맞습니다. Signal은 최댓값의 {0}입니다.',
    '<strong>The centre is too small.</strong> Contrast information reaches beyond this circle, so the edge still carries part of it.':
        '<strong>중심이 너무 작습니다.</strong> Contrast 정보가 이 원 바깥까지 퍼져 있어, 가장자리에도 일부가 들어 있습니다.',
    'dots: every 8th sample · ±k max is outside the picture':
        '점: sample 8개마다 하나 · ±k max는 그림 밖'
}, [
    '<span class="highlight">k-Space</span> Geometry',
    'Radial',
    'Spiral',
    'Trajectories',
    'Trajectory',
    'Gradients',
    'Matrix',
    'T1-weighted',
    'T2-weighted'
]);
