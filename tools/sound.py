"""Synthesize an energetic finance-style music bed + scene sound effects (numpy, no samples needed)."""
import json, os, wave, numpy as np
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tl = json.load(open(root + '/src/timeline.json'))
SR = 48000
dur = tl['total'] / tl['fps']
N = int(dur * SR)
rng = np.random.default_rng(3)
BPM = 104.0
beat = 60.0 / BPM
t_all = np.arange(N) / SR

def mix_in(buf, sig, at, gain=1.0):
    i = int(at * SR)
    if i >= len(buf): return
    sig = sig[: len(buf) - i]
    buf[i:i + len(sig)] += sig * gain

def env(n, a=0.005, r=0.2):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr) if nr < n else 0
    return e

def sine(f, d, ph=0): 
    t = np.arange(int(d * SR)) / SR
    return np.sin(2 * np.pi * f * t + ph)

def lp(x, c):  # one-pole lowpass
    a = np.exp(-2 * np.pi * c / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a) * x[i] + a * s; y[i] = s
    return y

def kick():
    d = 0.32; t = np.arange(int(d * SR)) / SR
    f = 45 + 110 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)

def hat():
    d = 0.06; n = rng.standard_normal(int(d * SR)); n = np.diff(n, prepend=0)
    return n * np.exp(-np.arange(len(n)) / SR * 70) * 0.5

def clap():
    d = 0.18; n = rng.standard_normal(int(d * SR)); n = lp(n, 3500) - lp(n, 600)
    return n * np.exp(-np.arange(len(n)) / SR * 22)

def pluck(f, d=0.35):
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 9)

chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G (midi)
mf = lambda m: 440.0 * 2 ** ((m - 69) / 12)

# section intensity by time: soft intro, builds, drops at scene starts
starts = [s['start'] / tl['fps'] for s in tl['scenes']]
def intensity(t):
    if t < 6: return 0.25
    if t < 20: return 0.6
    if t > dur - 25: return 0.55
    return 0.9

L = np.zeros(N); R = np.zeros(N)
music = np.zeros(N)
bars = int(dur / (beat * 4)) + 1
for b in range(bars):
    t0 = b * beat * 4
    ch = chords[(b // 2) % 4]
    I = intensity(t0)
    # pad
    for m in ch:
        d = beat * 4
        s = (sine(mf(m), d) + sine(mf(m) * 1.005, d, 1.3)) * 0.05
        s *= np.minimum(np.linspace(0, 1, len(s)) * 6, 1) * np.minimum(np.linspace(1, 0, len(s)) * 6, 1)
        mix_in(music, s, t0, 0.8 * (0.5 + I))
    # bass: eighth notes on root
    root_f = mf(ch[0] - 24)
    for k in range(8):
        s = sine(root_f, beat * 0.5) * env(int(beat * 0.5 * SR), 0.005, 0.12) * 0.22
        mix_in(music, s, t0 + k * beat * 0.5, I)
    # drums
    if I > 0.5:
        for k in range(4):
            mix_in(music, kick(), t0 + k * beat, 0.55 * I)
            mix_in(music, hat(), t0 + k * beat + beat * 0.5, 0.35 * I)
        mix_in(music, clap(), t0 + beat, 0.28 * I); mix_in(music, clap(), t0 + 3 * beat, 0.28 * I)
    # arpeggio
    if I > 0.7:
        for k in range(8):
            m = ch[k % 3] + 12 * (1 + (k // 3 % 2))
            mix_in(music, pluck(mf(m)) * 0.08, t0 + k * beat * 0.5, 1)
music = np.tanh(music * 1.4) * 0.8

# sound effects
sfx = np.zeros(N)
def whoosh(d=0.9):
    n = rng.standard_normal(int(d * SR)); t = np.linspace(0, 1, len(n))
    y = lp(n, 400) * (1 - t) * 0 + (lp(n, 2500) - lp(n, 250)) * np.sin(np.pi * t) ** 2
    return y * 0.9
def impact():
    d = 0.8; t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * 55 * t * np.exp(-t * 1.2)) * np.exp(-t * 5) + 0.12 * rng.standard_normal(len(t)) * np.exp(-t * 14))
def chime(f=1318):
    d = 1.2; t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 4) * 0.35
def pop(f=520):
    d = 0.12; t = np.arange(int(d * SR)) / SR
    return np.sin(2 * np.pi * (f + 600 * np.exp(-t * 40)) * t) * np.exp(-t * 30) * 0.5
for k, s in enumerate(tl['scenes']):
    t0 = s['start'] / tl['fps']
    mix_in(sfx, whoosh(), max(0, t0 - 0.55), 0.55)
    mix_in(sfx, impact(), t0 + 0.05, 0.5)
    mix_in(sfx, chime(1318 if k % 2 else 1568), t0 + 0.12, 0.35)
    sdur = s['frames'] / tl['fps']
    for j, off in enumerate([1.4, 2.6, 4.1, 6.0, 8.5]):
        if off < sdur - 1:
            mix_in(sfx, pop(480 + 70 * j), t0 + off, 0.45)

def save(name, x, pan=0.0):
    x = np.clip(x, -1, 1)
    st = np.stack([x, x], 1)
    pcm = (st * 32767).astype('<i2')
    with wave.open(os.path.join(root, 'out', name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
os.makedirs(os.path.join(root, 'out'), exist_ok=True)
save('music.wav', music); save('sfx.wav', sfx)
print('sound ok', dur)
