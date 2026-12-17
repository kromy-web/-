import os, sys, glob, json, site
sys.stdout.reconfigure(encoding="utf-8")
for sp in site.getsitepackages() + [site.getusersitepackages()]:
    for d in glob.glob(os.path.join(sp, "nvidia", "*", "bin")):
        os.add_dll_directory(d)
        os.environ["PATH"] = d + os.pathsep + os.environ["PATH"]
from faster_whisper import WhisperModel

audio, out = sys.argv[1], sys.argv[2]
try:
    m = WhisperModel("large-v3", device="cuda", compute_type="float16")
except Exception as e:
    print("cuda failed:", e)
    m = WhisperModel("large-v3", device="cpu", compute_type="int8")
import subprocess, numpy as np
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
pcm = np.frombuffer(raw, dtype=np.float32).copy()
segs, info = m.transcribe(pcm, language="ar", word_timestamps=True, beam_size=5,
                          vad_filter=False, condition_on_previous_text=False)
res = []
for s in segs:
    res.append({"start": s.start, "end": s.end, "text": s.text,
                "words": [{"w": w.word, "s": w.start, "e": w.end, "p": w.probability} for w in s.words]})
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text}", flush=True)
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("done")
