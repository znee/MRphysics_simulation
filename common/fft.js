/**
 * Small typed-array FFT shared by the simulators.
 * Forward: e^(-i2πkx/n), unscaled. Inverse: e^(+i2πkx/n), scaled by 1/n (1/n² in 2D).
 * Sizes must be powers of two.
 */
const FFT = (() => {
    const plans = {};

    function plan(n) {
        if (plans[n]) return plans[n];
        const cos = new Float64Array(n / 2), sin = new Float64Array(n / 2);
        for (let i = 0; i < n / 2; i++) {
            cos[i] = Math.cos(2 * Math.PI * i / n);
            sin[i] = Math.sin(2 * Math.PI * i / n);
        }
        const rev = new Uint32Array(n);
        for (let i = 1; i < n; i++) rev[i] = (rev[i >> 1] >> 1) | (i & 1 ? n >> 1 : 0);
        return (plans[n] = { cos, sin, rev });
    }

    /** In-place 1D transform of re + i·im */
    function fft(re, im, inverse = false) {
        const n = re.length;
        const { cos, sin, rev } = plan(n);
        for (let i = 0; i < n; i++) {
            const j = rev[i];
            if (j > i) {
                let t = re[i]; re[i] = re[j]; re[j] = t;
                t = im[i]; im[i] = im[j]; im[j] = t;
            }
        }
        const sign = inverse ? 1 : -1;
        for (let size = 2; size <= n; size *= 2) {
            const half = size / 2, stride = n / size;
            for (let start = 0; start < n; start += size) {
                for (let k = 0; k < half; k++) {
                    const wr = cos[k * stride], wi = sign * sin[k * stride];
                    const a = start + k, b = a + half;
                    const xr = re[b] * wr - im[b] * wi;
                    const xi = re[b] * wi + im[b] * wr;
                    re[b] = re[a] - xr; im[b] = im[a] - xi;
                    re[a] += xr; im[a] += xi;
                }
            }
        }
        if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
    }

    /** Swap halves (its own inverse for even n) */
    function shift(a) {
        const h = a.length / 2;
        for (let i = 0; i < h; i++) { const t = a[i]; a[i] = a[i + h]; a[i + h] = t; }
    }

    /** Centred 1D transform: origin at index n/2 in both domains */
    function fftc(re, im, inverse = false) {
        shift(re); shift(im);
        fft(re, im, inverse);
        shift(re); shift(im);
    }

    /** Time signal (origin at index 0) → spectrum with zero frequency at index n/2 */
    function spectrum(re, im) {
        fft(re, im);
        shift(re); shift(im);
    }

    /** Centred 2D transform of n×n row-major arrays, in place */
    function fft2c(re, im, n, inverse = false) {
        for (let y = 0; y < n; y++) {
            fftc(re.subarray(y * n, y * n + n), im.subarray(y * n, y * n + n), inverse);
        }
        const cr = new Float64Array(n), ci = new Float64Array(n);
        for (let x = 0; x < n; x++) {
            for (let y = 0; y < n; y++) { cr[y] = re[y * n + x]; ci[y] = im[y * n + x]; }
            fftc(cr, ci, inverse);
            for (let y = 0; y < n; y++) { re[y * n + x] = cr[y]; im[y * n + x] = ci[y]; }
        }
    }

    return { fft, fftc, fft2c, spectrum };
})();
