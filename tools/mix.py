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

# 2) music + sfx come from tools/sound.py (python tools/sound.py)

# 3) duck bed under voice, mix, loudness-normalize
fc = ("[1:a]asplit=2[vm][vs];[0:a][vs]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[ducked];"
      "[ducked]volume=0.6[d2];[2:a]volume=0.55[fx];[vm][d2][fx]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', root + '/out/music.wav', '-i', root + '/out/voice.wav', '-i', root + '/out/sfx.wav', '-filter_complex', fc, '-map', '[out]', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', root + '/out/audio.m4a'])
print('audio ok', dur)
