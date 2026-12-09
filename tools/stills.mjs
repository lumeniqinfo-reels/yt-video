import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
const root = path.resolve('.');
const tl = JSON.parse(fs.readFileSync('src/timeline.json','utf8'));
const frames = process.argv[2]
  ? process.argv[2].split(',').map(Number)
  : tl.scenes.map(s => s.start + Math.round(s.frames * 0.62));
const t0 = Date.now();
const serveUrl = await bundle({entryPoint: path.join(root,'src/index.ts'), publicDir: path.join(root,'public')});
console.log('bundled', ((Date.now()-t0)/1000).toFixed(0)+'s');
const comp = await selectComposition({serveUrl, id:'Main'});
for (const f of frames) {
  const t = Date.now();
  await renderStill({composition: comp, serveUrl, frame: f, output: `out/stills/f${String(f).padStart(5,'0')}.png`, imageFormat:'png', timeoutInMilliseconds: 120000});
  console.log('frame', f, ((Date.now()-t)/1000).toFixed(1)+'s');
}
