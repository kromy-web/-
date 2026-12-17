import sys, json, subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt, hilbert, find_peaks
sys.stdout.reconfigure(encoding="utf-8")
D = sys.argv[1]
SR = 16000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', D + '/recitation.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, dtype=np.float32)

A31 = "وَلِلَّهِ مَا فِی ٱلسَّمَٰوَٰتِ وَمَا فِی ٱلۡأَرۡضِ لِیَجۡزِیَ ٱلَّذِینَ أَسَٰۤءُوا۟ بِمَا عَمِلُوا۟ وَیَجۡزِیَ ٱلَّذِینَ أَحۡسَنُوا۟ بِٱلۡحُسۡنَى".split()
A32 = "ٱلَّذِینَ یَجۡتَنِبُونَ كَبَٰۤئِرَ ٱلۡإِثۡمِ وَٱلۡفَوَٰحِشَ إِلَّا ٱللَّمَمَۚ إِنَّ رَبَّكَ وَٰسِعُ ٱلۡمَغۡفِرَةِۚ هُوَ أَعۡلَمُ بِكُمۡ إِذۡ أَنشَأَكُم مِّنَ ٱلۡأَرۡضِ وَإِذۡ أَنتُمۡ أَجِنَّةࣱ فِی بُطُونِ أُمَّهَٰتِكُمۡۖ فَلَا تُزَكُّوۤا۟ أَنفُسَكُمۡۖ هُوَ أَعۡلَمُ بِمَنِ ٱتَّقَىٰۤ".split()
assert len(A31) == 16 and len(A32) == 31, (len(A31), len(A32))
W = [(31, i, w) for i, w in enumerate(A31)] + [(32, i, w) for i, w in enumerate(A32)]

# sub-segments: (first global word, last global word, voiced start, voiced end)
SEGS = [(0, 11, 0.25, 22.15), (12, 15, 24.00, 35.05), (16, 22, 35.40, 49.20),
        (23, 26, 51.10, 59.85), (27, 39, 60.75, 87.20), (40, 46, 88.00, 99.45)]

VOW = set('ًࣰٌࣱٍࣲَُِٰ')
MARKS = set(chr(c) for c in range(0x064b, 0x0660)) | set(chr(c) for c in range(0x06d6, 0x06ee)) | {'ٰ', 'ࣰ', 'ࣱ', 'ࣲ'}
def weight(w):
    s = sum(1 for c in w if c in VOW) + 0.5 * w.count('ّ') + 0.6 * w.count('ۤ')
    for i, c in enumerate(w):
        if c in 'اویىي' and (i + 1 == len(w) or w[i + 1] not in MARKS):
            s += 0.6
    return max(1.0, s)

# syllable nuclei
sos = butter(4, [300, 3000], btype='band', fs=SR, output='sos')
env = np.abs(hilbert(sosfiltfilt(sos, x)))
env = sosfiltfilt(butter(2, 10, fs=SR, output='sos'), env)
ds = 100
e = env[::ds]; fs2 = SR / ds
pk, _ = find_peaks(e, distance=int(0.09 * fs2), prominence=np.percentile(e, 60) * 0.15)
nuc = pk / fs2

# whisper starts (1:1 except last segment where whisper merged هو+أعلم)
asr = json.load(open(D + '/asr.json', encoding='utf-8'))
ws = [w['s'] for s in asr for w in s['words']]
assert len(ws) == 46, len(ws)
wmap = list(range(40)) + [40, 41, 42, 43, 43, 44, 45]
wst = [ws[k] for k in wmap]
wst[44] = ws[43] + 0.45 * (ws[44] - ws[43])  # أعلم inside "وأعلموا"

starts = [0.0] * len(W); ends = [0.0] * len(W)
for a, b, t0, t1 in SEGS:
    n = nuc[(nuc >= t0) & (nuc <= t1)]
    wts = np.array([weight(W[i][2]) for i in range(a, b + 1)])
    cum = np.concatenate([[0], np.cumsum(wts)]) / wts.sum()
    for k, i in enumerate(range(a, b + 1)):
        if k == 0:
            s_n = t0
        else:
            q = cum[k]
            s_n = float(np.quantile(n, q)) if len(n) > 3 else t0 + q * (t1 - t0)
        s_w = min(max(wst[i], t0), t1)
        starts[i] = t0 if k == 0 else 0.5 * s_n + 0.5 * s_w
    for i in range(a, b + 1):
        ends[i] = starts[i + 1] if i < b else t1
    for i in range(a + 1, b + 1):  # keep monotonic, min 0.25 s
        starts[i] = max(starts[i], starts[i - 1] + 0.25)

for i, (ay, k, w) in enumerate(W):
    print(f'{ay}:{k:2d} {starts[i]:6.2f}-{ends[i]:6.2f} {w}')

# envelope 60/s for the waveform
hop = SR // 60
n = len(x) // hop
rms = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1))
rms = sosfiltfilt(butter(2, 7, fs=60, output='sos'), rms)
rms = np.clip(rms / np.percentile(rms, 97), 0, 1.3)

data = {'words': [{'a': ay, 'k': k, 't': w, 's': round(starts[i], 3), 'e': round(ends[i], 3)} for i, (ay, k, w) in enumerate(W)],
        'env': [round(float(v), 3) for v in rms], 'dur': len(x) / SR}
open(D + '/timing.json', 'w', encoding='utf-8').write(json.dumps(data, ensure_ascii=False))
print('nuclei', len(nuc), 'dur', data['dur'])
