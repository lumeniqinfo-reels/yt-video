"""Build final audio: voice (placed by timeline) + synthesized ambient bed, ducked, normalized to ~-14 LUFS."""
import json, os, subprocess
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tl = json.load(open(root + '/src/timeline.json'))
dur = tl['total'] / tl['fps']
os.makedirs(root + '/out', exist_ok=True)

# 1) voice track: each scene mp3 delayed to its audioStart
inputs, filt, labels = [], [], []
for i, s in enumerate(tl['scenes']):
    inputs += ['-i', f"{root}/public/audio/{s['id']}.mp3"]
    ms = int(s['audioStart'] / tl['fps'] * 1000)
    filt.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]")
    labels.append(f"[v{i}]")
filt.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0:duration=longest,apad=whole_dur={dur:.3f},atrim=0:{dur:.3f}[voice]")
subprocess.check_call(['ffmpeg', '-y', '-v', 'error'] + inputs + ['-filter_complex', ';'.join(filt), '-map', '[voice]', '-ar', '48000', root + '/out/voice.wav'])

# 2) ambient bed: slow evolving chords (Am - F - C - G), detuned sines, lowpassed, with soft pulse
chords = [[110.0, 164.81, 220.0, 261.63], [87.31, 130.81, 174.61, 220.0], [130.81, 196.0, 261.63, 329.63], [98.0, 146.83, 196.0, 246.94]]
seg = 12.0
parts = []
n = int(dur // seg) + 1
expr_inputs = []
for k in range(n):
    ch = chords[k % 4]
    terms = '+'.join(f"sin(2*PI*{f}*t)*0.12+sin(2*PI*{f*1.004}*t)*0.08" for f in ch)
    expr_inputs.append(f"aevalsrc='({terms})*(0.55+0.45*sin(PI*t/{seg}))':d={seg}:s=48000:c=stereo")
cmd = ['ffmpeg', '-y', '-v', 'error']
for e in expr_inputs:
    cmd += ['-f', 'lavfi', '-i', e]
cf = ''.join(f"[{k}:a]" for k in range(n)) + f"concat=n={n}:v=0:a=1,atrim=0:{dur:.3f},lowpass=f=1800,aecho=0.8:0.6:700:0.35,volume=0.9[bed]"
cmd += ['-filter_complex', cf, '-map', '[bed]', root + '/out/bed.wav']
subprocess.check_call(cmd)

# 3) duck bed under voice, mix, loudness-normalize
fc = ("[1:a]asplit=2[vm][vs];[0:a][vs]sidechaincompress=threshold=0.02:ratio=9:attack=20:release=450[ducked];"
      "[ducked]volume=0.55[d2];[vm][d2]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', root + '/out/bed.wav', '-i', root + '/out/voice.wav', '-filter_complex', fc, '-map', '[out]', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', root + '/out/audio.m4a'])
print('audio ok', dur)
