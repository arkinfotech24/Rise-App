"""Generates short music-box style WAV files of public-domain classical melodies.
These are used as native iOS/Android notification sounds (must be under 30 s).
Run:  python3 tools/make_sounds.py
"""
import wave, struct, math, os
import numpy as np

SR = 44100
NOTE = {n: i for i, n in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}

def freq(name):
    if name == 'R':
        return 0
    pitch, octave = name[:-1], int(name[-1])
    midi = 12 * (octave + 1) + NOTE[pitch]
    return 440.0 * 2 ** ((midi - 69) / 12)

# (note, beats) — all compositions are public domain
TUNES = {
    'ode_to_joy':   (150, [('E4',1),('E4',1),('F4',1),('G4',1),('G4',1),('F4',1),('E4',1),('D4',1),
                           ('C4',1),('C4',1),('D4',1),('E4',1),('E4',1.5),('D4',.5),('D4',2)]),
    'fur_elise':    (140, [('E5',.5),('D#5',.5),('E5',.5),('D#5',.5),('E5',.5),('B4',.5),('D5',.5),('C5',.5),
                           ('A4',1.5),('C4',.5),('E4',.5),('A4',.5),('B4',1.5),('E4',.5),('G#4',.5),('B4',.5),('C5',2)]),
    'canon_in_d':   (90,  [('F#5',1),('E5',1),('D5',1),('C#5',1),('B4',1),('A4',1),('B4',1),('C#5',1),('D5',2)]),
    'nachtmusik':   (150, [('G5',1),('R',.5),('D5',.5),('G5',1),('R',.5),('D5',.5),('G5',.5),('D5',.5),
                           ('G5',.5),('B5',.5),('D6',2)]),
    'morning_mood': (120, [('G5',.5),('E5',.5),('D5',.5),('C5',.5),('D5',.5),('E5',.5),('G5',.5),('E5',.5),
                           ('D5',.5),('C5',.5),('D5',.25),('E5',.25),('D5',.25),('E5',.25),('G5',1),('E5',.5),
                           ('G5',.5),('A5',.5),('E5',.5),('A5',.5),('G5',.5),('E5',.5),('D5',.5),('C5',2)]),
}

def render(bpm, notes):
    beat = 60.0 / bpm
    out = []
    for name, beats in notes:
        dur = beats * beat
        n = int(SR * dur)
        t = np.arange(n) / SR
        f = freq(name)
        if f == 0:
            out.append(np.zeros(n)); continue
        tone = (np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t) + .12*np.sin(6*np.pi*f*t))
        env = np.minimum(1, t / 0.01) * np.exp(-3.2 * t / max(dur, .25))
        out.append(tone * env)
    sig = np.concatenate(out + [np.zeros(int(SR * .6))])
    sig = sig / np.max(np.abs(sig)) * 0.8
    return sig

def save(path, sig):
    with wave.open(path, 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((sig * 32767).astype('<i2').tobytes())

if __name__ == '__main__':
    out_dir = os.path.join(os.path.dirname(__file__), '..', 'www', 'sounds')
    os.makedirs(out_dir, exist_ok=True)
    for key, (bpm, notes) in TUNES.items():
        sig = render(bpm, notes)
        save(os.path.join(out_dir, key + '.wav'), sig)
        print(f'{key}.wav  {len(sig)/SR:.1f}s')
