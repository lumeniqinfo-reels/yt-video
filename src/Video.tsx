import React, {useMemo} from 'react';
import {AbsoluteFill, Img, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import tl from './timeline.json';
import {C, FONT, FONT2, FPS, Prop3D, clamp01, ease} from './ui';
import {SCENES} from './scenes';

const scenes = tl.scenes;
const YP = [0, -520, 420, -380, 520, -260, 380, -520, 300, -420, 460, -300];
const POS = scenes.map((_, i) => ({x: i * 2500, y: YP[i % YP.length]}));
const ACCM: Record<string, string> = {s01: C.gold, s02: C.gold, s03: C.red, s04: C.red, s05: C.blue, s14: C.blue, s06: C.purple, s07: C.purple, s08: C.red, s15: C.gold, s16: C.red, s10: C.green, s17: C.gold, s09: C.purple, s18: C.green, s19: C.red, s11: C.blue, s20: C.blue, s21: C.purple, s22: C.gold, s23: C.blue, s24: C.gold, s12: C.green, s25: C.red, s26: C.gold, s13: C.green};
const ACC = scenes.map((s) => ACCM[s.id] ?? C.gold);
const SRCM: Record<string, string> = {s01: '', s02: 'GALLUP', s03: 'GALLUP', s04: 'GALLUP', s05: 'GALLUP', s14: 'GALLUP', s20: 'GALLUP', s11: 'GALLUP', s24: 'THE BIG PICTURE', s12: 'TAKEAWAYS', s25: 'GENERAL HELP', s26: 'RECAP', s13: 'THANKS FOR WATCHING'};
const SRC = scenes.map((s) => SRCM[s.id] ?? 'PEW RESEARCH');
const TRANS = 36; // frames either side of a scene boundary

function camAt(frame: number) {
  let i = 0;
  for (let k = 0; k < scenes.length - 1; k++) if (frame >= scenes[k + 1].start - TRANS) i = k + 1;
  const prev = Math.max(0, i - 1);
  const next = scenes[i];
  const p = i === 0 ? 1 : ease(clamp01((frame - (next.start - TRANS)) / (TRANS * 2)));
  const a = POS[prev], b = POS[i];
  const dir = b.y >= a.y ? 1 : -1;
  const s = Math.sin(Math.PI * p);
  const cx = a.x + (b.x - a.x) * p + Math.sin(frame / 95) * 22;
  const cy = a.y + (b.y - a.y) * p + Math.cos(frame / 120) * 9;
  const zoom = 1 + 0.02 * Math.sin(frame / 210) - 0.16 * s;
  const rot = Math.sin(frame / 260) * 0.25 + dir * 2 * s * (i === 0 ? 0 : 1);
  return {cx, cy, zoom, rot, idx: i, blend: p};
}

/* ---------- background (screen space, never empty) ---------- */
const SYMS = ['$', '%', '¢', '↑', '$', '€', '%', '↑', '$', '¢', '%', '$', '↑', '$', '%', '¢', '$', '↑'];
const BG: React.FC<{frame: number; cam: ReturnType<typeof camAt>}> = ({frame, cam}) => {
  const a = ACC[cam.idx], pa = ACC[Math.max(0, cam.idx - 1)];
  const gx = -(cam.cx * 0.25) % 120, gy = -(cam.cy * 0.25) % 120;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{background: `radial-gradient(1200px 800px at ${30 + Math.sin(frame / 300) * 15}% ${35 + Math.cos(frame / 260) * 12}%, ${pa}2e, transparent 70%)`, opacity: 1 - cam.blend}} />
      <AbsoluteFill style={{background: `radial-gradient(1200px 800px at ${70 + Math.cos(frame / 280) * 15}% ${65 + Math.sin(frame / 240) * 12}%, ${a}2e, transparent 70%)`, opacity: cam.blend}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(120,150,255,0.09) 2px, transparent 2px), linear-gradient(90deg, rgba(120,150,255,0.09) 2px, transparent 2px)', backgroundSize: '120px 120px', backgroundPosition: `${gx}px ${gy}px`}} />
      {SYMS.slice(0, 5).map((s, i) => {
        const sp = 0.35 + (i % 5) * 0.18;
        const x = ((i * 337 + 80 - cam.cx * (0.06 + (i % 4) * 0.03)) % 2100 + 2100) % 2100 - 90;
        const y = (((i * 211) + 1200 - frame * sp * 1.2) % 1300 + 1300) % 1300 - 110;
        const size = 70 + (i % 4) * 36;
        return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: size, color: a, opacity: 0.06, transform: `rotate(${Math.sin(frame / 80 + i) * 14}deg)`}}>{s}</div>;
      })}
      {[0, 1].map((i) => {
        const sz = 110 + (i % 3) * 45;
        const x = ((i * 523 + 140 - cam.cx * (0.1 + (i % 3) * 0.04)) % 2200 + 2200) % 2200 - 140;
        const y = (((i * 331) + 1300 - frame * (0.7 + (i % 3) * 0.35)) % 1400 + 1400) % 1400 - 160;
        return <Prop3D key={'p' + i} name={(['coin', 'dollar', 'arrow', 'coin', 'dollar'] as const)[i]} size={sz} x={x} y={y} f={frame} offset={i * 17} rot={Math.sin(frame / 90 + i) * 8} opacity={0.3} />;
      })}
      {[0].map((i) => (
        <div key={i} style={{position: 'absolute', left: 1500 - i * 700 - (cam.cx * 0.05) % 300, top: 120 + i * 300, width: 520 + i * 120, height: 520 + i * 120, borderRadius: '50%', border: `3px solid ${a}22`, transform: `rotate(${frame * (0.15 + i * 0.05)}deg) scale(${1 + Math.sin(frame / 90 + i) * 0.04})`}} />
      ))}
      <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 300px rgba(0,0,0,0.65)'}} />
    </AbsoluteFill>
  );
};

/* ---------- captions ---------- */
type Chunk = {words: {t: string; s: number}[]; s: number; e: number};
const chunksFor = (idx: number): Chunk[] => {
  const sc = scenes[idx];
  const out: Chunk[] = [];
  let cur: {t: string; s: number}[] = [];
  sc.words.forEach((w, i) => {
    cur.push({t: w.t, s: w.s});
    const chars = cur.reduce((a, c) => a + c.t.length + 1, 0);
    const nextLen = i + 1 < sc.words.length ? sc.words[i + 1].t.length + 1 : 0;
    const end = /[.?!,:;]$/.test(w.t) && cur.length >= 2;
    if (cur.length >= 6 || chars + nextLen > 30 || end || i === sc.words.length - 1) {
      const last = sc.words[i];
      out.push({words: cur, s: cur[0].s, e: last.s + last.d});
      cur = [];
    }
  });
  return out;
};
const ALL_CHUNKS = scenes.map((_, i) => chunksFor(i));

const Captions: React.FC<{frame: number; idx: number}> = ({frame, idx}) => {
  const sc = scenes[idx];
  const t = (frame - sc.audioStart) / FPS;
  const chunks = ALL_CHUNKS[idx];
  let ch = chunks.find((c) => t >= c.s - 0.05 && t < c.e + 0.25) ?? null;
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 48, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', flexWrap: 'nowrap', whiteSpace: 'nowrap', gap: 26, padding: '14px 40px', maxWidth: 1800, background: 'rgba(5,8,22,0.82)', borderRadius: 28, border: `2px solid ${C.line}`}}>
        {ch.words.map((w, i) => {
          const active = t >= w.s && (i === ch.words.length - 1 || t < ch.words[i + 1].s);
          const done = t >= w.s;
          return <span key={i} style={{fontFamily: FONT, fontSize: 54, color: active ? C.gold : done ? C.white : 'rgba(245,247,255,0.55)', transform: `scale(${active ? 1.07 : 1}) translateY(${active ? -3 : 0}px)`, display: 'inline-block', textTransform: 'uppercase'}}>{w.t}</span>;
        })}
      </div>
    </div>
  );
};

/* ---------- HUD ---------- */
const TICK = ['INFLATION 31%', 'ENERGY COSTS 13% (+10 PTS)', 'FINANCES WORSENING 55% (RECORD)', '44% STRUGGLED WITH A BASIC NECESSITY', '53% NO 3-MONTH EMERGENCY FUND', 'RETIREMENT WORRY 62%'];
const Ticker: React.FC<{frame: number; color: string}> = ({frame, color}) => {
  const txt = TICK.join('   ◆   ') + '   ◆   ';
  const w = 2600;
  const x = -((frame * 3.2) % w);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 20, height: 74, background: color, overflow: 'hidden', display: 'flex', alignItems: 'center'}}>
      <div style={{whiteSpace: 'nowrap', transform: `translateX(${x}px)`, fontFamily: FONT, fontSize: 38, color: '#0A0F24', letterSpacing: 2}}>{txt + txt + txt}</div>
    </div>
  );
};

const USE_3D = !!(getInputProps() as {bg?: boolean}).bg;

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = camAt(frame);
  const visible = scenes.map((_, i) => i).filter((i) => frame >= scenes[i].start - 110 && frame <= scenes[i].start + scenes[i].frames + 110);
  const accent = ACC[cam.idx];
  const total = tl.total;
  const sc = scenes[cam.idx];
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      {USE_3D ? (
        <>
          <Img src={staticFile(`w/w_${String(frame - (frame % 2)).padStart(6, '0')}.png`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,10,0.55) 100%)'}} />
        </>
      ) : (
        <BG frame={frame} cam={cam} />
      )}
      {/* world: one continuous camera */}
      <div style={{position: 'absolute', left: 960, top: 540, width: 0, height: 0, transform: `scale(${cam.zoom}) rotate(${USE_3D ? 0 : cam.rot}deg) translate(${-cam.cx}px, ${-cam.cy}px)`}}>
        {visible.map((i) => {
          const S = SCENES[scenes[i].id];
          return (
            <div key={i} style={{position: 'absolute', left: POS[i].x - 960, top: POS[i].y - 540, width: 1920, height: 1080}}>
              <S f={frame - scenes[i].start} />
            </div>
          );
        })}
      </div>
      {/* HUD (screen space) */}
      <div style={{position: 'absolute', left: 40, top: 26, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 18, height: 18, borderRadius: '50%', background: C.red, opacity: 0.6 + 0.4 * Math.sin(frame / 12)}} />
        <div style={{fontFamily: FONT, fontSize: 30, color: C.white, letterSpacing: 3}}>MONEY MATTERS · 2026</div>
      </div>
      <div style={{position: 'absolute', right: 40, top: 26, fontFamily: FONT2, fontWeight: 800, fontSize: 28, color: accent, letterSpacing: 3}}>{SRC[cam.idx] && `● ${SRC[cam.idx]}`}</div>
      <Captions frame={frame} idx={cam.idx} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 10, width: `${(frame / total) * 100}%`, background: C.white}} />
    </AbsoluteFill>
  );
};
