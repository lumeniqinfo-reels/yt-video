import React from 'react';
import {S14,S15,S16,S17,S18,S19,S20,S21,S22,S23,S24,S25,S26} from './scenes2';
import {Prop3D, Ghost} from './ui';
import {C, Card, Chip, Counter, FONT, FONT2, Kicker, Pop, PopSticker, Ring, Sticker, Src, clamp01, cue, ease, pop} from './ui';

type P = {f: number};
const Abs: React.FC<{x: number; y: number; w?: number; h?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>{children}</div>
);
const big = (size: number, color: string = C.white): React.CSSProperties => ({fontFamily: FONT, fontSize: size, color, lineHeight: 1});
const body = (size: number, color: string = C.white): React.CSSProperties => ({fontFamily: FONT2, fontWeight: 800, fontSize: size, color, lineHeight: 1.15});

/* ---------- 01 HOOK ---------- */
export const S01: React.FC<P> = ({f}) => (
  <>
    <Prop3D name="coin" size={330} x={960} y={880} f={f} start={30} />
    <Prop3D name="dollar" size={280} x={420} y={880} f={f} start={40} offset={24} />
    <Prop3D name="coin" size={250} x={1500} y={880} f={f} start={50} offset={40} />
    <Abs x={0} y={170} w={1920}>
      <Kicker words={['WHY', 'IS', 'EVERYTHING']} f={f} start={18} size={140} />
      <div style={{height: 14}} />
      <Kicker words={['SO', 'EXPENSIVE?']} f={f} start={48} size={140} accentIdx={[1]} accent={C.red} />
    </Abs>
    <Abs x={0} y={560} w={1920} style={{display: 'flex', justifyContent: 'center', gap: 30}}>
      <Pop f={f} start={cue('s01', 'Groceries', 3)}><Chip color={C.green}>GROCERIES</Chip></Pop>
      <Pop f={f} start={cue('s01', 'rent', 3.6)}><Chip color={C.blue}>RENT</Chip></Pop>
      <Pop f={f} start={cue('s01', 'gas', 4)}><Chip color={C.gold}>GAS</Chip></Pop>
      <Pop f={f} start={cue('s01', 'doctor', 4.4)}><Chip color={C.red}>DOCTOR VISITS</Chip></Pop>
    </Abs>
    <Abs x={0} y={660} w={1920} style={{textAlign: 'center'}}>
      <Pop f={f} start={cue('s01', 'So let', 10)} from="up" style={body(40, C.dim)}>GALLUP × PEW RESEARCH · 2026 DATA</Pop>
    </Abs>
    <PopSticker name="1f4b8" size={200} x={120} y={330} f={f} start={8} rot={-10} />
    <PopSticker name="1f62c" size={190} x={1800} y={330} f={f} start={14} rot={8} />
    <PopSticker name="1f6d2" size={190} x={250} y={640} f={f} start={cue('s01', 'Groceries', 3)} />
    <PopSticker name="1f3e0" size={190} x={1680} y={640} f={f} start={cue('s01', 'rent', 3.6)} />
    <PopSticker name="26a1" size={150} x={560} y={760} f={f} start={cue('s01', 'gas', 4)} />
    <PopSticker name="1f697" size={150} x={1360} y={760} f={f} start={cue('s01', 'doctor', 4.4)} />
  </>
);

/* ---------- 02 GALLUP #1 ---------- */
export const S02: React.FC<P> = ({f}) => {
  const c31 = cue('s02', 'The top answer', 8);
  const c5 = cue('s02', 'five years', 12);
  return (
    <>
      <Abs x={110} y={110} w={800}><Pop f={f} start={8} from="left"><Chip color={C.blue}>GALLUP · MOST IMPORTANT FINANCIAL PROBLEM</Chip></Pop></Abs>
      <Prop3D name="coin" size={260} x={1700} y={420} f={f} start={20} />
      <Abs x={150} y={220}>
        <Pop f={f} start={14}>
          <Ring pct={31} f={f} start={c31} size={520} color={C.gold} stroke={56} dur={80}>
            <Counter to={31} f={f} start={c31} dur={80} suffix="%" style={big(190, C.gold)} />
            <div style={body(34, C.dim)}>OF U.S. ADULTS</div>
          </Ring>
        </Pop>
      </Abs>
      <Abs x={780} y={230} w={1000}>
        <Kicker words={['INFLATION', '&', 'HIGH', 'PRICES']} f={f} start={cue('s02', 'Inflation and high', 7)} size={104} align="left" accentIdx={[0]} />
        <div style={{height: 26}} />
        <Pop f={f} start={c31 + 20} from="up" style={body(44, C.dim)}>named as their #1 financial problem — in their own words</Pop>
      </Abs>
      <Abs x={780} y={560} w={1000} style={{display: 'flex', gap: 18, alignItems: 'center'}}>
        {[2022, 2023, 2024, 2025, 2026].map((y, i) => (
          <Pop key={y} f={f} start={c5 + i * 12}>
            <div style={{width: 150, height: 120, borderRadius: 24, background: i === 4 ? C.gold : 'rgba(255,197,61,0.22)', color: i === 4 ? '#0A0F24' : C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
              <div style={big(44, 'inherit')}>#1</div>
              <div style={body(26, 'inherit')}>{y}</div>
            </div>
          </Pop>
        ))}
      </Abs>
      <Abs x={780} y={700} w={1000}><Pop f={f} start={c5 + 60} from="up" style={big(48, C.gold)}>5 YEARS IN A ROW</Pop></Abs>
      <Abs x={110} y={790}><Src f={f}>Gallup, Apr 28 2026 · survey Apr 1–15 · 1,001 adults</Src></Abs>
      <PopSticker name="1f4c8" size={190} x={1700} y={170} f={f} start={22} rot={8} />
      <PopSticker name="1f525" size={150} x={1000} y={760} f={f} start={c5} />
    </>
  );
};

/* ---------- 03 ENERGY ---------- */
export const S03: React.FC<P> = ({f}) => {
  const cE = cue('s03', 'Energy costs', 3);
  const bars = [
    {label: 'INFLATION / PRICES', v: 31, color: C.gold, at: 20, txt: '31%'},
    {label: 'ENERGY COSTS', v: 13, color: C.red, at: cE, txt: '13%'},
    {label: 'HOUSING COSTS', v: 13, color: C.blue, at: cue('s03', 'It now ties', 8), txt: 'TIED'},
  ];
  return (
    <>
      <Abs x={110} y={110}><Pop f={f} start={6} from="left"><Chip color={C.red}>SECOND BIGGEST WORRY</Chip></Pop></Abs>
      <Prop3D name="arrow" size={340} x={1540} y={760} f={f} start={cE} />
      {bars.map((b, i) => {
        const h = 470 * (b.v / 31) * ease(clamp01((f - b.at) / 50));
        return (
          <Abs key={i} x={170 + i * 330} y={230} w={270} h={560}>
            <div style={{position: 'absolute', bottom: 60, width: 270, height: h, borderRadius: '28px 28px 8px 8px', background: `linear-gradient(180deg, ${b.color}, ${b.color}99)`, boxShadow: `0 0 50px ${b.color}66`}} />
            <div style={{position: 'absolute', bottom: 60 + h + 12, width: 270, textAlign: 'center', ...big(70, b.color)}}>{b.txt}</div>
            <div style={{position: 'absolute', bottom: 0, width: 270, textAlign: 'center', ...body(26, C.dim)}}>{b.label}</div>
          </Abs>
        );
      })}
      <Abs x={1200} y={250} w={620}>
        <Pop f={f} start={cE + 10}>
          <Card style={{padding: '30px 40px'}} glow={C.red}>
            <div style={big(120, C.red)}>+<Counter to={10} f={f} start={cE + 10} dur={50} /> PTS</div>
            <div style={body(36, C.white)}>in a single year</div>
          </Card>
        </Pop>
      </Abs>
      <Abs x={1230} y={520} w={560}>
        <Pop f={f} start={cue('s03', 'highest since', 6)}>
          <div style={{transform: 'rotate(-5deg)', border: `8px solid ${C.gold}`, borderRadius: 18, padding: '18px 26px', ...big(66, C.gold), textAlign: 'center'}}>HIGHEST SINCE 2008</div>
        </Pop>
      </Abs>
      <Abs x={110} y={810}><Src f={f}>Gallup, Apr 2026</Src></Abs>
      <PopSticker name="26a1" size={230} x={1560} y={700} f={f} start={cE} rot={10} />
      <PopSticker name="1f3e0" size={140} x={1130} y={170} f={f} start={cue('s03', 'It now ties', 8)} />
    </>
  );
};

/* ---------- 04 OUTLOOK ---------- */
export const S04: React.FC<P> = ({f}) => {
  const c55 = cue('s04', 'Fifty-five', 2);
  const cG = cue('s04', 'The only similar', 10);
  return (
    <>
      <Abs x={0} y={120} w={1920} style={{textAlign: 'center'}}><Pop f={f} start={8} from="up" style={body(46, C.dim)}>AMERICANS SAY THEIR FINANCES ARE…</Pop></Abs>
      <Prop3D name="arrow" size={300} x={300} y={640} f={f} start={c55} flip />
      <Prop3D name="arrow" size={300} x={1620} y={640} f={f} start={c55 + 10} flip offset={36} />
      <Abs x={0} y={190} w={1920} style={{textAlign: 'center'}}>
        <Counter to={55} f={f} start={c55} dur={70} suffix="%" style={big(420, C.red)} />
      </Abs>
      <Abs x={0} y={600} w={1920} style={{textAlign: 'center'}}><Kicker words={['GETTING', 'WORSE']} f={f} start={c55 + 20} size={100} accent={C.red} accentIdx={[1]} /></Abs>
      <Abs x={0} y={730} w={1920} style={{display: 'flex', justifyContent: 'center', gap: 24}}>
        <Pop f={f} start={cue('s04', "That's a record", 6)}><Chip color={C.red} style={{color: '#fff'}}>ALL-TIME RECORD</Chip></Pop>
        <Pop f={f} start={cue('s04', 'fifth year', 8)}><Chip color={C.gold}>5TH YEAR IN A ROW</Chip></Pop>
        <Pop f={f} start={cG}><Chip color={C.purple} style={{color: '#fff'}}>ONLY MATCH: GREAT RECESSION</Chip></Pop>
      </Abs>
      <PopSticker name="1f4c9" size={260} x={250} y={400} f={f} start={c55} rot={-6} />
      <PopSticker name="1f622" size={230} x={1680} y={400} f={f} start={c55 + 14} rot={6} />
      <Abs x={110} y={830}><Src f={f}>Gallup, Apr 2026 · 55% vs 53% last year, 47% in 2024</Src></Abs>
    </>
  );
};

/* ---------- 05 INFLATION PARADOX ---------- */
export const S05: React.FC<P> = ({f}) => {
  const cLine = cue('s05', 'Look at the line', 4);
  const cJan = cue('s05', 'one point four', 6);
  const cDec = cue('s05', 'seven percent', 10);
  const cPeak = cue('s05', 'nine point one', 14);
  const cLow = cue('s05', 'under three', 20);
  const cCatch = cue('s05', 'Here', 24);
  const c55 = cue('s05', 'fifty-five', 29);
  const W = 1000, H = 480, ox = 120, oy = 190;
  const X = (t: number) => ox + t * W;
  const Y = (v: number) => oy + H - (v / 10) * H;
  const pts = [[0.09, 1.4], [0.38, 7], [0.55, 9.1], [1, 2.9]];
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0])} ${Y(p[1])}`).join(' ');
  const draw = ease(clamp01((f - cLine) / (cLow + 60 - cLine)));
  const dot = (t: number, v: number, at: number, label: string, color: string, below = false) => (
    <g opacity={clamp01((f - at) / 8)}>
      <circle cx={X(t)} cy={Y(v)} r={16 + 6 * (1 - pop(f, at))} fill={color} />
      <text x={X(t)} y={below ? Y(v) + 72 : Y(v) - 32} textAnchor="middle" fontFamily={FONT} fontSize={52} fill={color}>{label}</text>
    </g>
  );
  const stair = ease(clamp01((f - cCatch) / 120));
  return (
    <>
      <Abs x={110} y={110}><Pop f={f} start={6} from="left"><Chip color={C.blue}>U.S. INFLATION RATE</Chip></Pop></Abs>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 2.5, 5, 7.5, 10].map((v) => (
          <g key={v}><line x1={ox} x2={ox + W} y1={Y(v)} y2={Y(v)} stroke="rgba(130,150,220,0.2)" strokeWidth={2} /><text x={ox - 14} y={Y(v) + 8} textAnchor="end" fontFamily={FONT2} fontWeight={800} fontSize={26} fill={C.dim}>{v}%</text></g>
        ))}
        <path d={path} fill="none" stroke={C.gold} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        {dot(0.09, 1.4, cJan, '1.4%', C.green, true)}
        {dot(0.38, 7, cDec, '7%', C.gold)}
        {dot(0.55, 9.1, cPeak, '9.1%', C.red)}
        <g opacity={clamp01((f - cLow) / 10)}>
          <rect x={X(0.78)} y={Y(3)} width={W * 0.22} height={Y(0) - Y(3)} fill={C.green} opacity={0.2} />
          <text x={X(0.89)} y={Y(1.2)} textAnchor="middle" fontFamily={FONT} fontSize={44} fill={C.green}>UNDER 3%</text>
        </g>
        <text x={X(0.09)} y={oy + H + 44} textAnchor="middle" fontFamily={FONT2} fontWeight={800} fontSize={26} fill={C.dim}>JAN 2021</text>
        <text x={X(0.38)} y={oy + H + 44} textAnchor="middle" fontFamily={FONT2} fontWeight={800} fontSize={26} fill={C.dim}>DEC 2021</text>
        <text x={X(0.55)} y={oy + H + 44} textAnchor="middle" fontFamily={FONT2} fontWeight={800} fontSize={26} fill={C.dim}>JUN 2022</text>
        <text x={X(1)} y={oy + H + 44} textAnchor="end" fontFamily={FONT2} fontWeight={800} fontSize={26} fill={C.dim}>SINCE EARLY 2025</text>
      </svg>
      {/* price-level staircase */}
      <Abs x={1200} y={130} w={620}>
        <Pop f={f} start={cCatch}>
          <Card style={{padding: 30, height: 560}} glow={C.red}>
            <div style={big(44, C.white)}>INFLATION = <span style={{color: C.gold}}>SPEED</span></div>
            <div style={big(44, C.white)}>PRICES = <span style={{color: C.red}}>LEVEL</span></div>
            <svg width={560} height={360} style={{marginTop: 20}}>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const a = clamp01(stair * 6 - i);
                return <rect key={i} x={20 + i * 88} y={330 - (i + 1) * 52 * a} width={80} height={(i + 1) * 52 * a} rx={8} fill={i < 3 ? C.red : C.gold} opacity={0.5 + i * 0.1} />;
              })}
              <text x={20} y={352} textAnchor="start" fontFamily={FONT2} fontWeight={800} fontSize={19} fill={C.dim}>ILLUSTRATION: SLOWER RISE ≠ LOWER PRICES</text>
            </svg>
          </Card>
        </Pop>
      </Abs>
      <Abs x={1200} y={730} w={620}>
        <Pop f={f} start={c55} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 20, background: C.red, borderRadius: 28, padding: '14px 30px'}}>
            <Counter to={55} f={f} start={c55} dur={50} suffix="%" style={big(96, '#fff')} />
            <div style={body(32, '#fff')}>say recent price rises were a hardship</div>
          </div>
        </Pop>
      </Abs>
      <Abs x={110} y={830}><Src f={f}>Gallup, Apr 2026</Src></Abs>
      <PopSticker name="1f914" size={170} x={1030} y={150} f={f} start={cue('s05', 'wasnt inflation', 4)} />
    </>
  );
};

/* ---------- 06 PEW INTRO ---------- */
export const S06: React.FC<P> = ({f}) => {
  const c44 = cue('s06', 'Forty-four', 9);
  return (
    <>
      <Abs x={110} y={110}><Pop f={f} start={6} from="left"><Chip color={C.purple} style={{color: '#fff'}}>PEW RESEARCH CENTER</Chip></Pop></Abs>
      <Abs x={110} y={230} w={760}>
        <Pop f={f} start={cue('s06', 'more than five', 3)}>
          <Card style={{padding: '34px 44px'}} glow={C.purple}>
            <Counter to={5166} f={f} start={cue('s06', 'more than five', 3)} dur={70} style={big(120, C.purple)} />
            <div style={body(40, C.white)}>U.S. ADULTS SURVEYED</div>
          </Card>
        </Pop>
      </Abs>
      <Abs x={110} y={520} w={760}>
        <Kicker words={['DID', 'YOU', 'STRUGGLE', 'TO', 'PAY', 'FOR', 'THE', 'BASICS?']} f={f} start={cue('s06', 'did you struggle', 6)} size={64} align="left" accentIdx={[2]} />
      </Abs>
      <Abs x={1010} y={170}>
        <Pop f={f} start={10}>
          <Ring pct={44} f={f} start={c44} size={620} color={C.red} stroke={70} dur={90}>
            <Counter to={44} f={f} start={c44} dur={90} suffix="%" style={big(230, C.red)} />
            <div style={body(36, C.white)}>HAD TROUBLE WITH</div>
            <div style={body(36, C.white)}>AT LEAST ONE</div>
          </Ring>
        </Pop>
      </Abs>
      <Abs x={110} y={810}><Src f={f}>Pew Research, Oct 14 2026 · surveys Jul 20–Aug 30</Src></Abs>
      <PopSticker name="1f631" size={170} x={900} y={180} f={f} start={c44} rot={-8} />
      <PopSticker name="1f4a1" size={130} x={780} y={760} f={f} start={cue('s06', 'simple question', 5)} />
    </>
  );
};

/* ---------- 07 BREAKDOWN ---------- */
export const S07: React.FC<P> = ({f}) => {
  const rows = [
    {label: 'TROUBLE PAYING FOR MEDICAL CARE', v: 28, color: C.red, icon: '1f6a8', at: cue('s07', 'Twenty-eight', 1)},
    {label: 'PROBLEMS WITH DAILY TRANSPORTATION', v: 22, color: C.gold, icon: '1f697', at: cue('s07', 'Twenty-two', 4)},
    {label: 'PROBLEMS PAYING RENT OR MORTGAGE', v: 21, color: C.blue, icon: '1f3e0', at: cue('s07', 'Twenty-one', 7)},
    {label: 'GOT FOOD FROM A FOOD BANK OR PANTRY', v: 20, color: C.green, icon: '1f355', at: cue('s07', 'twenty percent got', 10)},
  ];
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={C.purple} style={{color: '#fff'}}>IN THE PAST YEAR…</Chip></Pop></Abs>
      {rows.map((r, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={230} y={242 + i * 150} w={1050} h={80} r={20} />)}
      {rows.map((r, i) => {
        const w = 1050 * (r.v / 30) * ease(clamp01((f - r.at) / 45));
        return (
          <Abs key={i} x={110} y={200 + i * 150} w={1700} h={130}>
            <Pop f={f} start={r.at - 6} from="left">
              <div style={{position: 'relative', height: 130}}>
                <div style={{position: 'absolute', left: 120, top: 0, ...body(30, C.dim)}}>{r.label}</div>
                <div style={{position: 'absolute', left: 120, top: 42, height: 80, width: w, borderRadius: 20, background: `linear-gradient(90deg, ${r.color}, ${r.color}bb)`, boxShadow: `0 0 40px ${r.color}55`}} />
                <div style={{position: 'absolute', left: 120 + w + 24, top: 36, ...big(80, r.color)}}><Counter to={r.v} f={f} start={r.at} dur={45} suffix="%" /></div>
                <div style={{position: 'absolute', left: -10, top: 10}}><Sticker name={r.icon} size={110} /></div>
              </div>
            </Pop>
          </Abs>
        );
      })}
      <Abs x={110} y={810}><Src f={f}>Pew Research, Oct 2026 · food = used a food bank/pantry</Src></Abs>
    </>
  );
};

/* ---------- 08 INCOME GAP ---------- */
export const S08: React.FC<P> = ({f}) => {
  const cols = [
    {label: 'LOWER INCOME', v: 71, color: C.red, icon: '1f62d', at: cue('s08', 'Among lower', 4)},
    {label: 'MIDDLE INCOME', v: 39, color: C.gold, icon: '1f914', at: cue('s08', 'In the middle', 8)},
    {label: 'UPPER INCOME', v: 13, color: C.green, icon: '1f60e', at: cue('s08', 'In the upper', 10)},
  ];
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={C.purple} style={{color: '#fff'}}>HIT AT LEAST ONE PROBLEM</Chip></Pop></Abs>
      <Abs x={1180} y={200} w={640}>
        <Kicker words={['THE', 'PAIN', "ISN'T", 'SPREAD', 'EVENLY']} f={f} start={cue('s08', 'But the pain', 2)} size={92} align="left" accentIdx={[1, 4]} accent={C.red} />
      </Abs>
      {cols.map((c, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={140 + i * 330} y={260} w={290} h={480} r={28} />)}
      {cols.map((c, i) => {
        const h = 480 * (c.v / 71) * ease(clamp01((f - c.at) / 55));
        return (
          <Abs key={i} x={140 + i * 330} y={170} w={290} h={640}>
            <div style={{position: 'absolute', bottom: 70, left: 0, width: 290, height: h, borderRadius: '30px 30px 10px 10px', background: `linear-gradient(180deg, ${c.color}, ${c.color}88)`, boxShadow: `0 0 50px ${c.color}66`}} />
            <div style={{position: 'absolute', bottom: 70 + h + 8, width: 290, textAlign: 'center', ...big(88, c.color)}}><Counter to={c.v} f={f} start={c.at} dur={55} suffix="%" /></div>
            <div style={{position: 'absolute', bottom: 0, width: 290, textAlign: 'center', ...body(30, C.dim)}}>{c.label}</div>
            <div style={{position: 'absolute', bottom: 70 + h - 70, left: 80, opacity: clamp01((f - c.at - 40) / 10)}}><Sticker name={c.icon} size={130} /></div>
          </Abs>
        );
      })}
      <Abs x={1180} y={560} w={640}><Pop f={f} start={cue('s08', 'In the upper', 10) + 20} from="up"><Card style={{padding: '22px 32px'}} glow={C.red}><div style={body(38, C.white)}>That's <span style={{color: C.red}}>over 5×</span> the hardship rate of the top tier.</div></Card></Pop></Abs>
      <Abs x={110} y={825}><Src f={f}>Pew Research, Oct 2026 · income tiers by adjusted 2025 earnings</Src></Abs>
    </>
  );
};

/* ---------- 09 CUSHION ---------- */
export const S09: React.FC<P> = ({f}) => {
  const tiles = [
    {v: 53, t: "HAVE NO 3-MONTH EMERGENCY FUND", color: C.red, icon: '1f631', at: cue('s09', 'Fifty-three', 3)},
    {v: 27, t: "COULDN'T PAY SOME MONTHLY BILLS", color: C.gold, icon: '1f6a8', at: cue('s09', 'Twenty-seven', 7)},
    {v: 70, t: 'CUT BACK ON EXTRAS THIS YEAR', color: C.blue, icon: '1f4c9', at: cue('s09', 'Seventy', 10)},
    {v: 60, t: "SAY INCOME ISN'T ENOUGH FOR THE LIFE THEY WANT", color: C.purple, icon: '1f622', at: cue('s09', 'sixty percent say', 13)},
  ];
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={C.purple} style={{color: '#fff'}}>THE REAL PROBLEM: THE CUSHION</Chip></Pop></Abs>
      <Prop3D name="coin" size={200} x={1760} y={150} f={f} start={14} />
      {tiles.map((t, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={110 + (i % 2) * 870} y={200 + Math.floor(i / 2) * 310} w={830} h={280} r={36} />)}
      {tiles.map((t, i) => (
        <Abs key={i} x={110 + (i % 2) * 870} y={200 + Math.floor(i / 2) * 310} w={830} h={280}>
          <Pop f={f} start={t.at - 8}>
            <Card style={{height: 280, padding: '26px 40px', display: 'flex', alignItems: 'center', gap: 30}} glow={t.color}>
              <Sticker name={t.icon} size={150} />
              <div>
                <Counter to={t.v} f={f} start={t.at} dur={50} suffix="%" style={big(130, t.color)} />
                <div style={body(34, C.white)}>{t.t}</div>
              </div>
            </Card>
          </Pop>
        </Abs>
      ))}
      <Abs x={110} y={830}><Src f={f}>Pew Research, Oct 2026</Src></Abs>
    </>
  );
};

/* ---------- 10 AGE ---------- */
export const S10: React.FC<P> = ({f}) => {
  const cY = cue('s10', 'Sixty percent', 3);
  const cO = cue('s10', 'sixty-five and older', 7);
  const rY = 330 * ease(clamp01((f - cY) / 50)), rO = 330 * Math.sqrt(26 / 60) * ease(clamp01((f - cO) / 50));
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={C.purple} style={{color: '#fff'}}>AGE MATTERS TOO</Chip></Pop></Abs>
      <Abs x={110} y={160} w={820} h={700}>
        <div style={{position: 'absolute', left: 410 - rY, top: 330 - rY, width: rY * 2, height: rY * 2, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, ${C.red}, ${C.red}88)`, boxShadow: `0 0 80px ${C.red}66`}} />
        <div style={{position: 'absolute', left: 0, top: 250, width: 820, textAlign: 'center', ...big(150, '#fff')}}><Counter to={60} f={f} start={cY} dur={50} suffix="%" /></div>
        <div style={{position: 'absolute', left: 0, top: 640, width: 820, textAlign: 'center', ...body(46, C.white)}}>AGES 18–29</div>
      </Abs>
      <Abs x={1000} y={160} w={820} h={700}>
        <div style={{position: 'absolute', left: 410 - rO, top: 330 - rO, width: rO * 2, height: rO * 2, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, ${C.green}, ${C.green}88)`, boxShadow: `0 0 80px ${C.green}66`}} />
        <div style={{position: 'absolute', left: 0, top: 270, width: 820, textAlign: 'center', ...big(120, '#06210F')}}><Counter to={26} f={f} start={cO} dur={50} suffix="%" /></div>
        <div style={{position: 'absolute', left: 0, top: 640, width: 820, textAlign: 'center', ...body(46, C.white)}}>AGES 65+</div>
      </Abs>
      <PopSticker name="1f4aa" size={170} x={960} y={420} f={f} start={cO + 20} />
      <Abs x={110} y={830}><Src f={f}>Pew Research, Oct 2026 · at least one of four hardships</Src></Abs>
    </>
  );
};

/* ---------- 11 WORRIES ---------- */
export const S11: React.FC<P> = ({f}) => {
  const rows = [
    {t: 'NOT ENOUGH FOR RETIREMENT', v: 62, color: C.purple, icon: '1f631', at: cue('s11', 'sixty-two', 3)},
    {t: 'MEDICAL COSTS AFTER SERIOUS ILLNESS', v: 60, color: C.red, icon: '1f6a8', at: cue('s11', 'Sixty percent worry', 8)},
    {t: 'MAKING MINIMUM CREDIT CARD PAYMENTS', v: 28, color: C.gold, icon: '1f4b8', at: cue('s11', 'minimum credit card', 13)},
  ];
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={C.blue}>GALLUP · % WHO WORRY</Chip></Pop></Abs>
      {rows.map((r, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={250} y={254 + i * 200} w={1100} h={96} r={24} />)}
      {rows.map((r, i) => {
        const w = 1100 * (r.v / 70) * ease(clamp01((f - r.at) / 50));
        return (
          <Abs key={i} x={110} y={200 + i * 200} w={1700} h={170}>
            <Pop f={f} start={r.at - 6} from="left">
              <div style={{position: 'relative', height: 170}}>
                <div style={{position: 'absolute', left: 140, top: 0, ...body(34, C.dim)}}>{r.t}</div>
                <div style={{position: 'absolute', left: 140, top: 54, height: 96, width: w, borderRadius: 24, background: `linear-gradient(90deg, ${r.color}, ${r.color}bb)`, boxShadow: `0 0 40px ${r.color}55`}} />
                <div style={{position: 'absolute', left: 140 + w + 24, top: 44, ...big(96, r.color)}}><Counter to={r.v} f={f} start={r.at} dur={45} suffix="%" /></div>
                <div style={{position: 'absolute', left: -10, top: 20}}><Sticker name={r.icon} size={130} /></div>
              </div>
            </Pop>
          </Abs>
        );
      })}
      <Abs x={1330} y={690} w={480}><Pop f={f} start={cue('s11', 'up eleven', 17)}><Chip color={C.gold} style={{fontSize: 40}}>▲ UP 11 PTS SINCE 2021</Chip></Pop></Abs>
      <Abs x={110} y={825}><Src f={f}>Gallup, Apr 2026</Src></Abs>
    </>
  );
};

/* ---------- 12 WHAT NOW ---------- */
export const S12: React.FC<P> = ({f}) => {
  const items = [
    {t: 'KNOW WHERE YOUR MONEY GOES', c: C.blue, at: cue('s12', 'Know exactly', 8), icon: '1f440'},
    {t: 'BUILD A SMALL BUFFER FIRST', c: C.green, at: cue('s12', 'Build a small', 11), icon: '1f4aa'},
    {t: 'PAY DOWN HIGHEST-INTEREST DEBT', c: C.gold, at: cue('s12', 'Pay down', 15), icon: '1f3af'},
    {t: 'SHOP INSURANCE & ENERGY YEARLY', c: C.purple, at: cue('s12', 'shop your big', 18), icon: '1f4a1'},
  ];
  return (
    <>
      <Abs x={110} y={100} w={1700}><Kicker words={['SMALL', 'MOVES', 'THAT', 'HELP']} f={f} start={cue('s12', 'Now, some', 2)} size={80} align="left" accentIdx={[0]} accent={C.green} /></Abs>
      {items.map((it, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={110} y={235 + i * 138} w={1250} h={118} r={36} />)}
      {items.map((it, i) => (
        <Abs key={i} x={110} y={235 + i * 138} w={1250} h={118}>
          <Pop f={f} start={it.at} from="right">
            <Card style={{height: 118, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px'}} glow={it.c}>
              <div style={{width: 74, height: 74, borderRadius: '50%', background: it.c, color: '#0A0F24', ...big(46, '#0A0F24'), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <div style={body(44, C.white)}>{it.t}</div>
            </Card>
          </Pop>
          <div style={{position: 'absolute', right: -190, top: -8}}><PopSticker name="2705" size={110} x={55} y={67} f={f} start={it.at + 24} /></div>
        </Abs>
      ))}
      <PopSticker name="1f4aa" size={330} x={1640} y={400} f={f} start={cue('s12', 'general ideas', 3)} rot={8} />
      <Abs x={110} y={810} w={1700}><Pop f={f} start={cue('s12', 'This is general', 22)} from="up"><Chip color="rgba(255,255,255,0.12)" style={{color: C.dim, fontFamily: FONT2, fontWeight: 800, fontSize: 30}}>GENERAL EDUCATION · NOT PERSONAL FINANCIAL ADVICE</Chip></Pop></Abs>
    </>
  );
};

/* ---------- 13 OUTRO ---------- */
export const S13: React.FC<P> = ({f}) => (
  <>
    <Prop3D name="coin" size={300} x={960} y={900} f={f} start={40} />
    <Prop3D name="dollar" size={260} x={1480} y={900} f={f} start={50} offset={20} />
    <Prop3D name="dollar" size={260} x={440} y={900} f={f} start={50} offset={50} />
    <Abs x={0} y={110} w={1920}>
      <Kicker words={['PRICES', 'MAY', 'NOT', 'FALL', 'BACK.']} f={f} start={14} size={96} />
      <div style={{height: 10}} />
      <Kicker words={['YOUR', 'AWARENESS', 'CAN', 'GROW.']} f={f} start={cue('s13', 'But your', 3)} size={96} accent={C.green} accentIdx={[1]} />
    </Abs>
    <Abs x={380} y={520} w={600}>
      <Pop f={f} start={cue('s13', 'subscribe', 5)}>
        <div style={{background: '#FF2D2D', borderRadius: 28, padding: '22px 40px', display: 'flex', alignItems: 'center', gap: 20, ...big(60, '#fff')}}>▶ SUBSCRIBE</div>
      </Pop>
    </Abs>
    <Abs x={1010} y={500} w={620}>
      <Pop f={f} start={cue('s13', 'comments', 7)}>
        <Card style={{padding: '26px 36px'}} glow={C.gold}><div style={body(42, C.gold)}>💬 WHICH BILL HURTS THE MOST RIGHT NOW?</div></Card>
      </Pop>
    </Abs>
    <Abs x={0} y={760} w={1920} style={{textAlign: 'center'}}>
      <Pop f={f} start={cue('s13', 'Sources', 9)} from="up" style={body(36, C.dim)}>SOURCES: GALLUP (APR 28, 2026) · PEW RESEARCH CENTER (OCT 14, 2026)</Pop>
    </Abs>
    <PopSticker name="1f389" size={200} x={190} y={650} f={f} start={cue('s13', 'subscribe', 5)} />
    <PopSticker name="1f64f" size={180} x={1730} y={650} f={f} start={cue('s13', 'comments', 7)} />
  </>
);

export const SCENES: Record<string, React.FC<P>> = {s01: S01, s02: S02, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12, s13: S13, s14: S14, s15: S15, s16: S16, s17: S17, s18: S18, s19: S19, s20: S20, s21: S21, s22: S22, s23: S23, s24: S24, s25: S25, s26: S26};
