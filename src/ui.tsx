import React, {useEffect, useState} from 'react';
import {Img, cancelRender, continueRender, delayRender, interpolate, spring, staticFile} from 'remotion';
import {Lottie} from '@remotion/lottie';
import tl from './timeline.json';
import {loadFont} from '@remotion/google-fonts/Montserrat';
const mont = loadFont('normal', {weights: ['700', '800', '900'], subsets: ['latin']});

export const FPS = 60;
export const C = {
  bg: '#060a18',
  gold: '#FFC53D',
  green: '#2EE6A6',
  red: '#FF5C6C',
  blue: '#4DA3FF',
  purple: '#9B7BFF',
  white: '#F5F7FF',
  dim: '#9AA5C9',
  card: 'rgba(16,24,52,0.88)',
  line: 'rgba(120,150,255,0.35)',
};
export const FONT = `${mont.fontFamily}, "Segoe UI Black", "Arial Black", Impact, sans-serif`;
export const FONT2 = `${mont.fontFamily}, "Segoe UI", "Helvetica Neue", Arial, sans-serif`;

export type Scene = (typeof tl.scenes)[number];
export const sceneById = (id: string) => tl.scenes.find((s) => s.id === id)!;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
/** frame (relative to scene start) at which `phrase` begins being spoken */
export const cue = (id: string, phrase: string, fallbackSec = 1): number => {
  const sc = sceneById(id);
  const target = norm(phrase);
  let joined = '';
  const starts: number[] = [];
  sc.words.forEach((w, i) => {
    starts.push(joined.length);
    joined += norm(w.t);
  });
  const at = joined.indexOf(target);
  const base = sc.audioStart - sc.start;
  if (at < 0) return base + Math.round(fallbackSec * FPS);
  let wi = 0;
  for (let i = 0; i < starts.length; i++) if (starts[i] <= at) wi = i;
  return base + Math.round(sc.words[wi].s * FPS);
};

export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const pop = (f: number, start: number, damping = 13, stiffness = 140) =>
  spring({frame: f - start, fps: FPS, config: {damping, stiffness, mass: 0.7}});

const cache = new Map<string, any>();
export const Sticker: React.FC<{name: string; size: number; style?: React.CSSProperties}> = ({name, size, style}) => {
  const [data, setData] = useState<any>(cache.get(name) ?? null);
  const [handle] = useState(() => (cache.get(name) ? null : delayRender('sticker ' + name)));
  useEffect(() => {
    if (data) return;
    fetch(staticFile(`stickers/${name}.json`))
      .then((r) => r.json())
      .then((j) => {
        cache.set(name, j);
        setData(j);
        if (handle !== null) continueRender(handle);
      })
      .catch((e) => cancelRender(e));
  }, []);
  if (!data) return null;
  return <Lottie animationData={data} loop style={{width: size, height: size, ...style}} />;
};

/** sticker that pops in, then bobs */
export const PopSticker: React.FC<{
  name: string; size: number; x: number; y: number; f: number; start: number; rot?: number;
}> = ({name, size, x, y, f, start, rot = 0}) => {
  const p = pop(f, start, 9, 120);
  const bob = Math.sin((f + x) / 24) * 10;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2 + bob, transform: `scale(${p}) rotate(${rot + Math.sin(f / 40 + y) * 4}deg)`, opacity: clamp01(p * 2)}}>
      <Sticker name={name} size={size} />
    </div>
  );
};

export const Pop: React.FC<{f: number; start: number; children: React.ReactNode; style?: React.CSSProperties; from?: 'scale' | 'up' | 'left' | 'right'}> = ({f, start, children, style, from = 'scale'}) => {
  const p = pop(f, start);
  const o = clamp01((f - start) / 8);
  let tr = `scale(${0.6 + 0.4 * p})`;
  if (from === 'up') tr = `translateY(${(1 - p) * 70}px)`;
  if (from === 'left') tr = `translateX(${(1 - p) * -140}px)`;
  if (from === 'right') tr = `translateX(${(1 - p) * 140}px)`;
  return <div style={{opacity: o, transform: tr, ...style}}>{children}</div>;
};

export const Counter: React.FC<{to: number; f: number; start: number; dur?: number; suffix?: string; prefix?: string; decimals?: number; style?: React.CSSProperties}> = ({to, f, start, dur = 60, suffix = '', prefix = '', decimals = 0, style}) => {
  const v = to * ease(clamp01((f - start) / dur));
  const txt = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('en-US');
  return <span style={style}>{prefix}{txt}{suffix}</span>;
};

export const Ring: React.FC<{pct: number; f: number; start: number; size: number; color: string; stroke?: number; dur?: number; children?: React.ReactNode}> = ({pct, f, start, size, color, stroke = 36, dur = 70, children}) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const prog = ease(clamp01((f - start) / dur)) * (pct / 100);
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      <svg width={size} height={size} style={{transform: 'rotate(-90deg)'}}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(130,150,220,0.2)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>{children}</div>
    </div>
  );
};

export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode; glow?: string}> = ({style, children, glow = C.blue}) => (
  <div style={{background: C.card, border: `2px solid ${C.line}`, borderRadius: 36, boxShadow: `0 0 0 2px rgba(0,0,0,0.2), 0 30px 80px rgba(0,0,0,0.45), inset 0 0 60px ${glow}22`, ...style}}>{children}</div>
);

export const Chip: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = C.gold, style}) => (
  <div style={{display: 'inline-block', padding: '10px 26px', borderRadius: 999, background: color, color: '#0A0F24', fontFamily: FONT, fontSize: 34, letterSpacing: 1, ...style}}>{children}</div>
);

export const Kicker: React.FC<{words: string[]; f: number; start: number; size: number; color?: string; accent?: string; accentIdx?: number[]; gap?: number; align?: 'center' | 'left'}> = ({words, f, start, size, color = C.white, accent = C.gold, accentIdx = [], gap = 9, align = 'center'}) => (
  <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', gap: `0 ${size * 0.28}px`, fontFamily: FONT, fontSize: size, lineHeight: 1.04, color, textTransform: 'uppercase'}}>
    {words.map((w, i) => {
      const p = pop(f, start + i * gap, 11, 150);
      return (
        <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - p) * 90}px) scale(${0.7 + 0.3 * p}) rotate(${(1 - p) * -6}deg)`, opacity: clamp01((f - start - i * gap) / 6), color: accentIdx.includes(i) ? accent : color}}>{w}</span>
      );
    })}
  </div>
);

export const Src: React.FC<{children: React.ReactNode; f: number; start?: number}> = ({children, f, start = 20}) => (
  <Pop f={f} start={start} from="up" style={{fontFamily: FONT2, fontSize: 26, color: C.dim, letterSpacing: 1.5, fontWeight: 700}}>SOURCE · {children}</Pop>
);

export const PROP_FRAMES = 72;
/** Blender-rendered 3D prop (transparent PNG loop) */
export const Prop3D: React.FC<{name: 'coin' | 'dollar' | 'arrow'; size: number; x: number; y: number; f: number; start?: number; speed?: number; flip?: boolean; offset?: number; rot?: number; opacity?: number}> = ({name, size, x, y, f, start = 0, speed = 1, flip = false, offset = 0, rot = 0, opacity = 1}) => {
  const idx = (((Math.floor(f * speed) + offset) % PROP_FRAMES) + PROP_FRAMES) % PROP_FRAMES + 1;
  const p = pop(f, start, 10, 110);
  const bob = Math.sin((f + x) / 30) * 12;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2 + bob, width: size, height: size, opacity: opacity * clamp01(p * 2), transform: `scale(${p}) rotate(${rot}deg) ${flip ? 'scaleY(-1)' : ''}`}}>
      <Img src={staticFile(`p3d/${name}/f_${String(idx).padStart(4, "0")}.webp`)} style={{width: size, height: size}} />
    </div>
  );
};

/** faint placeholder frame so a layout never looks empty before its content pops in */
export const Ghost: React.FC<{x: number; y: number; w: number; h: number; f: number; start?: number; r?: number}> = ({x, y, w, h, f, start = 10, r = 30}) => {
  const p = pop(f, start, 16, 90);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, border: '2px dashed rgba(130,160,255,0.28)', background: 'rgba(16,24,52,0.35)', opacity: clamp01(p) * 0.9, transform: `scale(${0.96 + 0.04 * p})`}} />;
};
