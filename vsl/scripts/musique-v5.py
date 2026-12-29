# Musique de la VSL v5, synthétisée ici (aucun droit de tiers) : ré majeur, 84 à la noire.
# Une note tenue et sourde pendant le problème, le silence avant la réponse, puis ça s'ouvre.
import json, os, subprocess
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
V = json.load(open(os.path.join(R, "src/v5/voix.json"), encoding="utf8"))
SR, BPM = 44100, 84
D = V["duree"]; N = int(D * SR); B = 60 / BPM
deb = [s["debut"] for s in V["scenes"]]
t = np.arange(N) / SR; rng = np.random.default_rng(5)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
L = np.zeros(N); Rr = np.zeros(N)
def pose(sig, at, pan=0.0, g=1.0):
    i = int(at * SR)
    if i >= N or i < 0: return
    n = min(len(sig), N - i); L[i:i+n] += sig[:n] * g * (1 - max(0, pan)); Rr[i:i+n] += sig[:n] * g * (1 + min(0, pan))
def bas(x, f): return sosfilt(butter(2, f / (SR / 2), output="sos"), x)
def nappe(notes, d, f=900):
    n = int((d + 1.6) * SR); u = np.arange(n) / SR; s = np.zeros(n)
    for m in notes:
        for det in (-0.06, 0.05):
            w = hz(m + det); s += sum(np.sin(2 * np.pi * w * k * u + rng.random() * 6) / k ** 1.7 for k in (1, 2, 3, 4))
    return bas(s, f) * np.clip(u / 0.9, 0, 1) * np.clip((d + 1.6 - u) / 1.6, 0, 1) / (len(notes) * 2)
def corde(m, d=1.7, f=2600):
    n = int(d * SR); u = np.arange(n) / SR; w = hz(m)
    s = np.sin(2 * np.pi * w * u + 1.6 * np.exp(-u * 9) * np.sin(2 * np.pi * 2 * w * u)) * np.exp(-u * 3.4) + 0.25 * np.sin(2 * np.pi * 2 * w * u) * np.exp(-u * 7)
    return bas(s, f) * np.clip(u / 0.004, 0, 1)
def pied():
    u = np.arange(int(0.34 * SR)) / SR
    return np.sin(2 * np.pi * (46 * u + 34 * (1 - np.exp(-u * 26)) / 26)) * np.exp(-u * 11)
def souffle():
    u = np.arange(int(0.07 * SR)) / SR; x = rng.standard_normal(len(u))
    return (x - bas(x, 6500)) * np.exp(-u * 75)
ouvre = deb[3] - 0.55; silence = deb[2] - 0.95
# 1. Avant la réponse : une nappe basse, deux notes qui insistent.
x = 0.0
while x < silence:
    d = min(4 * B, silence - x); pose(nappe([38, 45, 53], d, 520), x, 0, 0.5)
    for k in range(4):
        if x + k * B < silence - 0.2: pose(corde(57 if k % 2 else 62, 1.1, 1200), x + k * B, 0.25 if k % 2 else -0.25, 0.16)
    x += 4 * B
# 2. Ça s'ouvre : ré, si mineur, sol, la.
ACC = [([50, 57, 61, 66], 38), ([47, 54, 62, 66], 35), ([43, 55, 59, 66], 31), ([45, 57, 61, 64], 33)]
mel = [74, 69, 78, 73, 76, 69, 81, 74]
x, k = ouvre, 0
while x < D - 1.0:
    notes, b = ACC[k % 4]; d = 4 * B; plein = x >= deb[4] - 1.0; calme = deb[8] - 0.5 <= x < deb[9] - 1.0
    pose(nappe(notes, d, 1500 if plein else 1100), x, 0, 0.5)
    pose(bas(np.sin(2 * np.pi * hz(b + 12) * np.arange(int(d * SR)) / SR) * np.clip((d - np.arange(int(d * SR)) / SR) / 0.5, 0, 1), 300), x, 0, 0.17)
    for i in range(8):
        a = x + i * B / 2
        if a < D - 1.4:
            pose(corde(notes[(i * 3) % 4] + (12 if i % 2 else 24), 1.5), a, 0.45 if i % 2 else -0.45, 0.11 if i % 4 else 0.15)
            if plein and not calme and i % 2: pose(souffle(), a, 0.2, 0.035)
    if plein and not calme:
        for i in (0, 2): pose(pied(), x + i * B, 0, 0.3)
    if k % 2: pose(corde(mel[k % 8], 2.6), x + 3 * B, 0.1, 0.12)
    x += d; k += 1
for m, p in ((50, 0), (57, -.3), (62, .3), (66, -.2), (74, .2)): pose(corde(m, 3.2), D - 2.0, p, 0.16)
# Réverbération courte et retrait sous la voix.
u = np.arange(int(1.9 * SR)) / SR; ir = rng.standard_normal((2, len(u))) * np.exp(-u * 3.6); ir = np.stack([bas(q, 4200) for q in ir]); ir /= np.sqrt((ir ** 2).sum(axis=1, keepdims=True))
M = np.stack([L + 0.3 * fftconvolve(L, ir[0])[:N], Rr + 0.3 * fftconvolve(Rr, ir[1])[:N]])
g = np.ones(N)
for s in V["scenes"]:
    for p in s["phrases"]: g[int(max(0, p["s"] - 0.12) * SR):int((p["e"] + 0.1) * SR)] = 0.5
h = int(0.16 * SR); c = np.cumsum(np.concatenate([[0], g])); idx = np.arange(N); a, z = np.clip(idx - h, 0, N), np.clip(idx + h, 0, N); g = (c[z] - c[a]) / np.maximum(1, z - a)
M *= g * np.clip((D - t) / 1.1, 0, 1)
M = np.tanh(M / np.abs(M).max() * 1.3) * 0.8
pcm = (M.T * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "loudnorm=I=-27:TP=-3:LRA=11", "-ar", "44100", "-b:a", "160k", os.path.join(R, "public/v5/musique.mp3")], input=pcm, check=True)
print("musique :", round(D, 1), "s")
