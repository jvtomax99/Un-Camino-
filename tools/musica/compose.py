# The intro's music (src/components/Introduccion.astro). Original, written in
# code: no samples, no loops from anywhere else, so there is no license.
# A slow 3/4 nylon guitar in the manner of a pasillo, warm low strings, a few
# piano notes for the tune, and a violin that rises with the sunrise. D major.
# 72 beats a minute, 3 beats a bar: one bar is 2.5 s, one picture is 2 bars
# (5 s), six pictures, then the last chord rings out.
#
# Make the file (from the repo root):
#   python3 -I tools/musica/compose.py /tmp/intro.wav
#   ffmpeg -y -i /tmp/intro.wav -af loudnorm=I=-18:TP=-1.5 -ar 44100 -c:a aac -b:a 56k public/sonidos/introduccion.m4a
# A new take gets a new file name, so phones never keep the old one.
import numpy as np, wave, sys

SR = 44100
BPM = 72
BEAT = 60 / BPM
BAR = 3 * BEAT
rng = np.random.default_rng(7)

NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
def N(s): return NOTE[s[:-1]] + 12 * (int(s[-1]) + 1)
def hz(m): return 440 * 2 ** ((m - 69) / 12)

LEN = 13 * BAR + 3.0
T = int(LEN * SR)
buf = np.zeros((2, T + 6 * SR))

def put(sig, t, pan):
    i = max(0, int(t * SR))
    j = min(buf.shape[1], i + len(sig))
    s = sig[: j - i]
    buf[0, i:j] += s * np.cos((pan + 1) * np.pi / 4)
    buf[1, i:j] += s * np.sin((pan + 1) * np.pi / 4)

def guitar(m, vel, ring=3.2):
    # nylon string: plucked a little off the bridge, soft attack, highs die first
    f = hz(m); n = int(ring * SR); t = np.arange(n) / SR; s = np.zeros(n)
    p = 0.18
    for k in range(1, 16):
        fk = f * k * (1 + 0.00012 * k * k)
        if fk > 6000: break
        a = abs(np.sin(np.pi * k * p)) / k ** 1.6
        s += a * np.sin(2 * np.pi * fk * t + rng.random() * 6) * np.exp(-t * (0.9 + 0.55 * k) * (f / 200) ** 0.25)
    body = np.sin(2 * np.pi * 110 * t) * np.exp(-t * 9) * 0.04  # the wooden box
    env = np.minimum(1, t / 0.004)
    return (s + body) * env * vel * 0.22

def piano(m, dur, vel):
    f = hz(m); n = int((dur + 3) * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + 0.0003 * k * k)
        if fk > 5000: break
        s += np.sin(2 * np.pi * fk * t + rng.random()) * np.exp(-t * (0.5 + 0.6 * k) * (f / 260) ** 0.3) / k ** 2.0
    env = np.minimum(1, t / 0.012); rel = np.clip(1 - (t - dur) / 0.8, 0, 1)
    return s * env * np.maximum(rel, 0.15 * np.exp(-np.maximum(t - dur, 0) * 1.5)) * vel * 0.30

def pad(m, dur, vel, att=1.6):
    # warm low strings, a few slightly detuned voices
    f = hz(m); n = int((dur + 2.5) * SR); t = np.arange(n) / SR; s = np.zeros(n)
    for d in (-6, -2, 3, 7):
        ff = f * 2 ** (d / 1200) * (1 + 0.002 * np.sin(2 * np.pi * 4.7 * t + rng.random() * 6))
        ph = 2 * np.pi * np.cumsum(ff) / SR
        for k in range(1, 7):
            if f * k > 2500: break
            s += np.sin(k * ph + rng.random() * 6) / k ** 2.2
    a = np.clip(t / att, 0, 1) ** 2; rel = np.clip(1 - (t - dur) / 2.2, 0, 1)
    return s * a * rel * vel * 0.018

def violin(notes, vel):
    # one legato bowed line: notes=[(midi, beats)], glides, delayed vibrato
    durs = [d * BEAT for _, d in notes]; tot = sum(durs) + 2.0; n = int(tot * SR); t = np.arange(n) / SR
    f = np.zeros(n); amp = np.zeros(n); vib = np.zeros(n); pos = 0
    for (m, _), d in zip(notes, durs):
        a = int(pos * SR); b = int((pos + d) * SR); f[a:b] = hz(m)
        lt = np.arange(b - a) / SR
        amp[a:b] = np.minimum(1, lt / 0.25) * (0.85 + 0.15 * np.sin(np.pi * np.minimum(lt / d, 1)))
        vib[a:b] = np.clip((lt - 0.3) / 0.5, 0, 1)
        pos += d
    e = int(pos * SR); f[e:] = f[e - 1]; amp[e:] = amp[e - 1] * np.exp(-np.arange(n - e) / SR / 0.6)
    k = int(0.07 * SR); f = np.exp(np.convolve(np.log(f), np.ones(k) / k, 'same')); f[:k] = f[k]; f[-k:] = f[-k - 1]
    amp = np.convolve(amp, np.ones(k) / k, 'same')
    f = f * (1 + 0.004 * vib * np.sin(2 * np.pi * 5.2 * t))
    ph = 2 * np.pi * np.cumsum(f) / SR; s = np.zeros(n)
    body = lambda x: 1 / (1 + ((x - 480) / 250) ** 2) + 0.7 / (1 + ((x - 1000) / 350) ** 2) + 0.35 / (1 + ((x - 2600) / 700) ** 2)
    for kk in range(1, 14):
        fk = f * kk; w = body(fk) / kk ** 0.9; w[fk > 7000] = 0
        s += np.sin(kk * ph) * w
    s += np.convolve(rng.normal(0, 0.004, n), np.ones(24) / 24, "same") * amp  # a breath of bow, low-passed
    return s * amp * vel * 0.06

def hum(): return rng.normal(0, 0.010)

# One chord per bar: (bass, three chord notes). Two bars per picture.
CHORDS = [
    ('D2', ['A3', 'D4', 'F#4']), ('B1', ['F#3', 'B3', 'D4']),     # Guayaquil at dawn
    ('G2', ['G3', 'B3', 'D4']), ('A2', ['E3', 'A3', 'C#4']),      # Antes del trasplante
    ('B1', ['F#3', 'B3', 'D4']), ('F#2', ['F#3', 'A3', 'C#4']),   # En el hospital (tender)
    ('G2', ['G3', 'B3', 'D4']), ('F#2', ['A3', 'D4', 'F#4']),     # La vuelta a casa (D over F#)
    ('E2', ['G3', 'B3', 'D4']), ('A2', ['G3', 'C#4', 'E4']),      # El cuidador (Em7, A7)
    ('G2', ['G3', 'B3', 'D4']), ('A2', ['E3', 'A3', 'D4']),       # the path up (G, Asus4)
    ('D2', ['A3', 'D4', 'F#4']),                                  # the sunrise
]
# The tune, on piano from the second picture; the violin takes it at the sunrise.
MEL = {
    2: [('B4', 2), ('A4', 1)],
    3: [('C#5', 1.5), ('B4', .5), ('A4', 1)],
    4: [('D5', 2), ('C#5', 1)],
    5: [('A4', 3)],
    6: [('B4', 1.5), ('C#5', .5), ('D5', 1)],
    7: [('F#5', 2), ('E5', 1)],
    8: [('G5', 2), ('F#5', 1)],
    9: [('E5', 3)],
}

for b, (bass, ch) in enumerate(CHORDS):
    t0 = b * BAR
    last = b == len(CHORDS) - 1
    lo = [N(x) for x in ch]
    if last:
        # the sunrise: a slow rolled chord, held
        for k, m in enumerate([N(bass)] + lo + [lo[1] + 12, lo[2] + 12]):
            put(guitar(m, 0.55, ring=5.0), t0 + k * 0.07, -0.4 + 0.12 * k)
    else:
        # pasillo feel: bass on 1, then the chord rocking in eighths on 2 and 3
        put(guitar(N(bass), 0.6 + rng.normal(0, .03)), t0 + hum(), -0.15)
        pattern = [lo[1], lo[2], lo[0] + 12, lo[2], lo[1]]
        if b == 11: pattern = [lo[1], lo[2], lo[0] + 12, lo[2] + 0, lo[1] + 12]  # lift into the sunrise
        for k, m in enumerate(pattern):
            put(guitar(m, 0.42 + 0.06 * (k == 1) + rng.normal(0, .03)), t0 + (k + 1) * BEAT / 2 + hum(), -0.45 + 0.18 * k)
    # strings: silent for the first picture, then softly under everything
    if b >= 2:
        v = 0.55 if b < 10 else 0.9
        dur = BAR if not last else 4.0
        put(pad(N(bass) + 12, dur, v), t0, -0.2)
        put(pad(lo[0], dur, v * 0.6), t0 + 0.05, 0.3)
        put(pad(lo[2], dur, v * 0.45), t0 + 0.1, -0.4)
    if b in MEL:
        tt = t0
        for nm, d in MEL[b]:
            put(piano(N(nm), d * BEAT, 0.52 + rng.normal(0, .03)), tt + hum(), 0.15); tt += d * BEAT

# The violin enters for the climb up the path and lands on the sunrise.
put(violin([(N('D5'), 1), (N('E5'), 1), (N('F#5'), 1), (N('G5'), 1.5), (N('E5'), 1.5), (N('F#5'), 5)], 0.9), 10 * BAR, 0.1)
# A last high piano note, like the sun touching the water.
put(piano(N('A5'), 2.5, 0.35), 12 * BAR + 0.9, 0.3)
put(piano(N('D6'), 2.5, 0.28), 12 * BAR + 1.6, 0.35)

# A soft room.
ir_n = int(3.2 * SR); ti = np.arange(ir_n) / SR
def ir():
    x = rng.normal(0, 1, ir_n) * np.exp(-ti * 2.1); k = np.ones(13) / 13
    for _ in range(3): x = np.convolve(x, k, 'same')
    x[:int(0.022 * SR)] = 0; return x / np.sqrt((x ** 2).sum())
from numpy.fft import rfft, irfft
def conv(a, h):
    n = len(a) + len(h); n2 = 1 << (n - 1).bit_length(); return irfft(rfft(a, n2) * rfft(h, n2), n2)[:len(a)]
wet = np.stack([conv(buf[0], ir()), conv(buf[1], ir())])
out = (0.7 * buf + 0.55 * wet)[:, :T]
# fade in over the first half second, out over the last three
t = np.arange(T) / SR
out *= np.clip(t / 0.5, 0, 1) * np.clip((LEN - t) / 3.0, 0, 1)
out = np.tanh(out / np.abs(out).max() * 1.1) / np.tanh(1.1) * 0.7
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out.T * 32767).astype(np.int16).tobytes()); w.close()
print('seconds', round(LEN, 2), 'bar', BAR)
