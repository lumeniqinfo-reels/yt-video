import React from 'react';
import {AbsoluteFill, Img, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import tl from './timeline.json';
import {C, FONT, FONT2, FPS, clamp01, ease} from './ui';
import {SHOTS, CREDITS} from './shots';

const scenes = tl.scenes;
const USE_3D = !!(getInputProps() as {bg?: boolean}).bg;
const FADE = 30;

const chunksFor = (idx: number) => {
  const sc = scenes[idx];
  const out: {words: {t: string; s: number}[]; s: number; e: number}[] = [];
  let cur: {t: string; s: number}[] = [];
  sc.words.forEach((w, i) => {
    cur.push({t: w.t, s: w.s});
    const chars = cur.reduce((a, c) => a + c.t.length + 1, 0);
    const nextLen = i + 1 < sc.words.length ? sc.words[i + 1].t.length + 1 : 0;
    const end = /[.?!,:;]$/.test(w.t) && cur.length >= 2;
    if (cur.length >= 6 || chars + nextLen > 34 || end || i === sc.words.length - 1) {
      out.push({words: cur, s: cur[0].s, e: w.s + (w as {d: number}).d});
      cur = [];
    }
  });
  return out;
};
const CH = scenes.map((_, i) => chunksFor(i));

const Captions: React.FC<{frame: number; idx: number}> = ({frame, idx}) => {
  const sc = scenes[idx];
  const t = (frame - sc.audioStart) / FPS;
  const ch = CH[idx].find((c) => t >= c.s - 0.05 && t < c.e + 0.2);
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 130, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', whiteSpace: 'nowrap', gap: 20, textShadow: '0 4px 24px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9)'}}>
        {ch.words.map((w, i) => {
          const active = t >= w.s && (i === ch.words.length - 1 || t < ch.words[i + 1].s);
          return <span key={i} style={{fontFamily: FONT, fontSize: 56, textTransform: 'uppercase', color: active ? '#FFC23D' : t >= w.s ? '#fff' : 'rgba(255,255,255,0.5)', transform: `scale(${active ? 1.06 : 1})`, display: 'inline-block'}}>{w.t}</span>;
        })}
      </div>
    </div>
  );
};

const Layer: React.FC<{i: number; frame: number}> = ({i, frame}) => {
  const sc = scenes[i];
  const shot = SHOTS[sc.id];
  if (!shot) return null;
  const f = frame - sc.start;
  const dur = sc.frames;
  const op = clamp01(f / FADE) * clamp01((dur - f) / FADE);
  const p = clamp01(f / dur);
  const acc = shot.accent ?? '#FFC23D';
  const dir = i % 2 ? 1 : -1;
  const hx = ease(clamp01((f - 8) / 26));
  const bx = ease(clamp01((f - 28) / 28));
  const head = shot.head && (
    <div style={{fontFamily: FONT, fontSize: shot.big ? 70 : shot.mode === 'both' ? 76 : 92, color: '#fff', letterSpacing: 2, opacity: hx, transform: `translateY(${(1 - hx) * 34}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.9)', lineHeight: 1.05}}>{shot.head}</div>
  );
  const big = shot.big && (
    <div style={{fontFamily: FONT, fontSize: shot.big.length > 14 ? 120 : 190, color: acc, opacity: bx, transform: `scale(${0.9 + 0.1 * bx})`, textShadow: `0 0 50px ${acc}88, 0 8px 30px rgba(0,0,0,0.9)`, lineHeight: 1.0, marginTop: 8}}>{shot.big}</div>
  );
  const photoSrc = shot.photo && staticFile(`photos/${shot.photo}.jpg`);
  return (
    <AbsoluteFill style={{opacity: op}}>
      {shot.mode === 'photo' && photoSrc && (
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <Img src={photoSrc} style={{position: 'absolute', left: '50%', top: '50%', minWidth: '100%', minHeight: '100%', width: 'auto', height: 'auto', transform: `translate(-50%,-50%) translate(${dir * p * -40}px, ${p * -20}px) scale(${1.06 + 0.12 * p})`, filter: 'contrast(1.08) saturate(1.05)'}} />
          <AbsoluteFill style={{background: shot.big ? 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.85) 100%)' : 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.05) 55%, rgba(0,0,0,0.78) 100%)'}} />
        </AbsoluteFill>
      )}
      {shot.mode === 'both' && photoSrc && (
        <div style={{position: 'absolute', right: 130, top: 150, width: 900, height: 600, transform: `rotate(${-2 + p * 2.5}deg) translateY(${(1 - ease(clamp01(f / 40))) * 80}px) scale(${1 + 0.04 * p})`, borderRadius: 10, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.8), 0 0 0 6px rgba(255,255,255,0.92)', opacity: ease(clamp01(f / 30))}}>
          <Img src={photoSrc} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + 0.1 * p})`}} />
        </div>
      )}
      <div style={{position: 'absolute', left: shot.mode === 'both' ? 120 : 0, right: shot.mode === 'both' ? 'auto' : 0, top: shot.mode === 'photo' ? 140 : shot.mode === 'both' ? 330 : 300, width: shot.mode === 'both' ? 720 : 1920, textAlign: shot.mode === 'both' ? 'left' : 'center', padding: shot.mode === 'both' ? 0 : '0 80px'}}>
        {head}
        {big}
      </div>
      {shot.label && (
        <div style={{position: 'absolute', left: 120, bottom: 220, fontFamily: FONT2, fontWeight: 700, fontSize: 28, color: '#fff', letterSpacing: 2, opacity: ease(clamp01((f - 30) / 20)), textShadow: '0 3px 14px #000'}}>
          <span style={{color: acc}}>▌</span> {shot.label}
          {shot.photo && CREDITS[shot.photo] && <div style={{fontSize: 18, fontWeight: 500, opacity: 0.7, marginTop: 4}}>Photo: {CREDITS[shot.photo]}</div>}
        </div>
      )}
    </AbsoluteFill>
  );
};

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>")`;

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  let idx = 0;
  scenes.forEach((s, i) => {
    if (frame >= s.start) idx = i;
  });
  const near = [idx - 1, idx, idx + 1].filter((i) => i >= 0 && i < scenes.length);
  const g = (frame * 37) % 300;
  return (
    <AbsoluteFill style={{background: '#02030a', overflow: 'hidden'}}>
      {USE_3D && (
        <>
          <Img src={staticFile(`w/w_${String(frame - (frame % 3)).padStart(6, '0')}.png`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080}} />
          {frame % 3 !== 0 && <Img src={staticFile(`w/w_${String(frame - (frame % 3) + 3).padStart(6, '0')}.png`)} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, opacity: (frame % 3) / 3}} />}
        </>
      )}
      {near.map((i) => (
        <Layer key={i} i={i} frame={frame} />
      ))}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,10,0.6) 100%)'}} />
      <AbsoluteFill style={{backgroundImage: GRAIN, backgroundPosition: `${g}px ${(g * 1.7) % 300}px`, opacity: 0.09, mixBlendMode: 'overlay'}} />
      <Captions frame={frame} idx={idx} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 70, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: `${(frame / tl.total) * 100}%`, background: C.gold}} />
    </AbsoluteFill>
  );
};
