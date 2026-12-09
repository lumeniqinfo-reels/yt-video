// Resumable chunked render: node tools/render_chunks.mjs [chunkFrames=1800] [concurrency=2]
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import {execFileSync} from 'child_process';

const root = path.resolve('.');
const CH = Number(process.argv[2] || 1800);
const CONC = Number(process.argv[3] || 2);
const tl = JSON.parse(fs.readFileSync('src/timeline.json', 'utf8'));
const total = tl.total;
fs.mkdirSync('out/chunks', {recursive: true});
const log = (m) => { const l = `[${new Date().toISOString()}] ${m}`; console.log(l); fs.appendFileSync('out/render.log', l + '\n'); };

const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const comp = await selectComposition({serveUrl, id: 'Main'});
const n = Math.ceil(total / CH);
for (let i = 0; i < n; i++) {
  const a = i * CH, b = Math.min(total - 1, (i + 1) * CH - 1);
  const out = `out/chunks/c${String(i).padStart(3, '0')}.mp4`;
  if (fs.existsSync(out + '.done')) { log(`skip chunk ${i}`); continue; }
  const t = Date.now();
  await renderMedia({
    composition: comp, serveUrl, codec: 'h264', outputLocation: out, frameRange: [a, b],
    crf: 16, pixelFormat: 'yuv420p', x264Preset: 'medium', imageFormat: 'jpeg', jpegQuality: 95,
    muted: true, concurrency: CONC, timeoutInMilliseconds: 180000, enforceAudioTrack: false,
  });
  fs.writeFileSync(out + '.done', String(Date.now()));
  const sec = (Date.now() - t) / 1000;
  log(`chunk ${i + 1}/${n} frames ${a}-${b} in ${sec.toFixed(0)}s (${((b - a + 1) / sec).toFixed(2)} fps)`);
}
// concat + mux
const list = Array.from({length: n}, (_, i) => `file 'chunks/c${String(i).padStart(3, '0')}.mp4'`).join('\n');
fs.writeFileSync('out/chunks.txt', list);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', 'out/chunks.txt', '-c', 'copy', 'out/video_silent.mp4']);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'out/video_silent.mp4', '-i', 'out/audio.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-movflags', '+faststart', '-shortest', 'out/final.mp4']);
const probe = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate,nb_frames,codec_name:format=duration,size', '-of', 'default=nw=1', 'out/final.mp4']).toString();
fs.writeFileSync('out/FINAL_REPORT.txt', probe);
log('ALL DONE\n' + probe);
