import React from 'react';
import {Prop3D} from './ui';
import {Ghost, C, Card, Chip, Counter, FONT, FONT2, Kicker, Pop, PopSticker, Sticker, Src, clamp01, cue, ease} from './ui';

type P = {f: number};
const Abs: React.FC<{x: number; y: number; w?: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>{children}</div>
);
const big = (size: number, color: string = C.white): React.CSSProperties => ({fontFamily: FONT, fontSize: size, color, lineHeight: 1});
const body = (size: number, color: string = C.white): React.CSSProperties => ({fontFamily: FONT2, fontWeight: 800, fontSize: size, color, lineHeight: 1.15});

type Row = {label: string; v: number; color: string; icon?: string; ph: string; fb: number; note?: string};

/* horizontal bars: label left, bar, value */
const HBars: React.FC<{f: number; id: string; chip: string; chipColor?: string; rows: Row[]; max: number; src: string; sticker?: {name: string; x: number; y: number; size?: number}; extra?: React.ReactNode}> = ({f, id, chip, chipColor = C.blue, rows, max, src, sticker, extra}) => {
  const n = rows.length;
  const rh = Math.min(120, 640 / n);
  const fs = n > 6 ? 30 : 36;
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={chipColor} style={{color: chipColor === C.purple ? '#fff' : '#0A0F24'}}>{chip}</Chip></Pop></Abs>
      {rows.map((r, i) => <Ghost key={'g' + i} f={f} start={10 + i * 3} x={780} y={190 + i * rh + rh * 0.14} w={760} h={rh * 0.62} r={18} />)}
      {rows.map((r, i) => {
        const at = cue(id, r.ph, r.fb);
        const w = 760 * (r.v / max) * ease(clamp01((f - at) / 45));
        return (
          <Abs key={i} x={110} y={190 + i * rh} w={1700} h={rh}>
            <Pop f={f} start={at - 6} from="left">
              <div style={{position: 'relative', height: rh}}>
                <div style={{position: 'absolute', left: 0, top: rh / 2 - fs * 0.6, width: 640, ...body(fs, C.white)}}>{r.label}</div>
                <div style={{position: 'absolute', left: 670, top: rh * 0.14, height: rh * 0.62, width: w, borderRadius: 18, background: `linear-gradient(90deg, ${r.color}, ${r.color}bb)`, boxShadow: `0 0 36px ${r.color}55`}} />
                <div style={{position: 'absolute', left: 670 + w + 20, top: rh * 0.12, ...big(Math.min(80, rh * 0.62), r.color)}}><Counter to={r.v} f={f} start={at} dur={40} suffix="%" /></div>
                {r.icon && n <= 6 ? <div style={{position: 'absolute', left: 1500, top: 0, opacity: clamp01((f - at - 20) / 10)}}><Sticker name={r.icon} size={rh * 0.9} /></div> : null}
              </div>
            </Pop>
          </Abs>
        );
      })}
      {extra}
      {sticker ? <PopSticker name={sticker.name} size={sticker.size ?? 170} x={sticker.x} y={sticker.y} f={f} start={30} rot={8} /> : null}
      <Prop3D name="coin" size={170} x={1780} y={140} f={f} start={16} />
      <Abs x={110} y={835}><Src f={f}>{src}</Src></Abs>
    </>
  );
};

type Col = {label: string; v: number; color: string; icon?: string; ph: string; fb: number};
/* vertical bars */
const VBars: React.FC<{f: number; id: string; chip: string; chipColor?: string; cols: Col[]; max: number; src: string; headWords: string[]; headAcc?: number[]; headPh: string; callout?: React.ReactNode; calloutAt?: number}> = ({f, id, chip, chipColor = C.purple, cols, max, src, headWords, headAcc = [], headPh, callout, calloutAt = 60}) => {
  const n = cols.length;
  const cw = n >= 4 ? 230 : 290;
  const gap = n >= 4 ? 40 : 40;
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={chipColor} style={{color: chipColor === C.purple ? '#fff' : '#0A0F24'}}>{chip}</Chip></Pop></Abs>
      {cols.map((c, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={130 + i * (cw + gap)} y={280} w={cw} h={470} r={26} />)}
      {cols.map((c, i) => {
        const at = cue(id, c.ph, c.fb);
        const h = 470 * (c.v / max) * ease(clamp01((f - at) / 55));
        return (
          <Abs key={i} x={130 + i * (cw + gap)} y={170} w={cw} h={650}>
            <div style={{position: 'absolute', bottom: 70, left: 0, width: cw, height: h, borderRadius: '28px 28px 10px 10px', background: `linear-gradient(180deg, ${c.color}, ${c.color}88)`, boxShadow: `0 0 50px ${c.color}66`}} />
            <div style={{position: 'absolute', bottom: 70 + h + 8, width: cw, textAlign: 'center', ...big(n >= 4 ? 76 : 88, c.color)}}><Counter to={c.v} f={f} start={at} dur={55} suffix="%" /></div>
            <div style={{position: 'absolute', bottom: 0, width: cw, textAlign: 'center', ...body(n >= 4 ? 27 : 30, C.dim)}}>{c.label}</div>
            {c.icon ? <div style={{position: 'absolute', bottom: 70 + Math.max(0, h - 74), left: cw / 2 - 55, opacity: clamp01((f - at - 40) / 10)}}><Sticker name={c.icon} size={110} /></div> : null}
          </Abs>
        );
      })}
      <Abs x={1180} y={190} w={640}><Kicker words={headWords} f={f} start={cue(id, headPh, 2)} size={88} align="left" accentIdx={headAcc} accent={C.red} /></Abs>
      {callout ? <Abs x={1180} y={560} w={640}><Pop f={f} start={calloutAt} from="up">{callout}</Pop></Abs> : null}
      <Abs x={110} y={835}><Src f={f}>{src}</Src></Abs>
    </>
  );
};

type Tile = {v: number; t: string; sub?: string; color: string; icon: string; ph: string; fb: number};
/* tiles with counters */
const Tiles: React.FC<{f: number; id: string; chip: string; chipColor?: string; tiles: Tile[]; src: string; foot?: {text: string; ph: string; fb: number}}> = ({f, id, chip, chipColor = C.purple, tiles, src, foot}) => {
  const n = tiles.length;
  const three = n <= 3;
  return (
    <>
      <Abs x={110} y={105}><Pop f={f} start={6} from="left"><Chip color={chipColor} style={{color: chipColor === C.purple ? '#fff' : '#0A0F24'}}>{chip}</Chip></Pop></Abs>
      {tiles.map((t, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={three ? 110 + i * 590 : 110 + (i % 2) * 870} y={three ? 210 : 200 + Math.floor(i / 2) * 300} w={three ? 540 : 830} h={three ? 540 : 280} r={36} />)}
      {tiles.map((t, i) => {
        const at = cue(id, t.ph, t.fb);
        const x = three ? 110 + i * 590 : 110 + (i % 2) * 870;
        const y = three ? 210 : 200 + Math.floor(i / 2) * 300;
        const w = three ? 540 : 830, h = three ? 540 : 280;
        return (
          <Abs key={i} x={x} y={y} w={w} h={h}>
            <Pop f={f} start={at - 8}>
              <Card style={{height: h, padding: '24px 34px', display: 'flex', flexDirection: three ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: three ? 10 : 30, textAlign: three ? 'center' : 'left'}} glow={t.color}>
                <Sticker name={t.icon} size={three ? 170 : 140} />
                <div>
                  <Counter to={t.v} f={f} start={at} dur={50} suffix="%" style={big(three ? 150 : 120, t.color)} />
                  <div style={body(three ? 38 : 32, C.white)}>{t.t}</div>
                  {t.sub ? <div style={{...body(26, C.dim), marginTop: 6}}>{t.sub}</div> : null}
                </div>
              </Card>
            </Pop>
          </Abs>
        );
      })}
      {foot ? <Abs x={110} y={770} w={1700} style={{textAlign: 'center'}}><Pop f={f} start={cue(id, foot.ph, foot.fb)} from="up"><Chip color="rgba(255,255,255,0.12)" style={{color: C.white, fontFamily: FONT2, fontWeight: 800, fontSize: 36}}>{foot.text}</Chip></Pop></Abs> : null}
      <Abs x={110} y={835}><Src f={f}>{src}</Src></Abs>
    </>
  );
};

type Item = {t: string; c: string; ph: string; fb: number};
const List: React.FC<{f: number; id: string; head: string[]; headPh: string; headAcc?: number[]; headColor?: string; items: Item[]; sticker: {name: string; x: number; y: number; size: number; ph: string; fb: number}; foot?: {text: string; ph: string; fb: number}}> = ({f, id, head, headPh, headAcc = [], headColor = C.green, items, sticker, foot}) => {
  const n = items.length;
  const rh = Math.min(138, 560 / n);
  return (
    <>
      <Abs x={110} y={100} w={1700}><Kicker words={head} f={f} start={cue(id, headPh, 2)} size={80} align="left" accentIdx={headAcc} accent={headColor} /></Abs>
      {items.map((it, i) => <Ghost key={'g' + i} f={f} start={10 + i * 4} x={110} y={235 + i * rh} w={1250} h={rh - 16} r={36} />)}
      {items.map((it, i) => {
        const at = cue(id, it.ph, it.fb);
        return (
          <Abs key={i} x={110} y={235 + i * rh} w={1250} h={rh - 16}>
            <Pop f={f} start={at} from="right">
              <Card style={{height: rh - 16, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px'}} glow={it.c}>
                <div style={{width: 70, height: 70, flex: '0 0 70px', borderRadius: '50%', background: it.c, color: '#0A0F24', ...big(44, '#0A0F24'), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
                <div style={body(n > 4 ? 38 : 42, C.white)}>{it.t}</div>
              </Card>
            </Pop>
          </Abs>
        );
      })}
      <PopSticker name={sticker.name} size={sticker.size} x={sticker.x} y={sticker.y} f={f} start={cue(id, sticker.ph, sticker.fb)} rot={8} />
      {foot ? <Abs x={110} y={820} w={1700}><Pop f={f} start={cue(id, foot.ph, foot.fb)} from="up"><Chip color="rgba(255,255,255,0.12)" style={{color: C.dim, fontFamily: FONT2, fontWeight: 800, fontSize: 30}}>{foot.text}</Chip></Pop></Abs> : null}
    </>
  );
};

/* ---------- 14 GALLUP RATING ---------- */
export const S14: React.FC<P> = ({f}) => (
  <Tiles f={f} id="s14" chip="GALLUP · RATING OF OWN FINANCES" chipColor={C.blue} src="Gallup, Apr 2026 · 1,001 adults"
    tiles={[
      {v: 46, t: 'EXCELLENT OR GOOD', color: C.green, icon: '1f60e', ph: 'Forty-six', fb: 6},
      {v: 35, t: 'ONLY FAIR', color: C.gold, icon: '1f914', ph: 'Thirty-five', fb: 9},
      {v: 19, t: 'POOR', color: C.red, icon: '1f62d', ph: 'nineteen percent say poor', fb: 11},
    ]}
    foot={{text: '2016–2021: HALF OR MORE RATED THEIR FINANCES POSITIVELY', ph: 'Back in', fb: 17}} />
);

/* ---------- 15 RACE / ETHNICITY ---------- */
export const S15: React.FC<P> = ({f}) => (
  <VBars f={f} id="s15" chip="AT LEAST ONE BASIC-NEED HARDSHIP" max={65} src="Pew Research, Oct 2026 · by race & ethnicity"
    headWords={['NOT', 'EVENLY', 'SPREAD']} headAcc={[1]} headPh="isn't evenly"
    cols={[
      {label: 'WHITE', v: 36, color: C.blue, icon: '1f914', ph: 'thirty-six', fb: 5},
      {label: 'ASIAN', v: 27, color: C.green, icon: '1f60e', ph: 'twenty-seven', fb: 9},
      {label: 'HISPANIC', v: 60, color: C.gold, icon: '1f631', ph: 'sixty percent', fb: 11},
      {label: 'BLACK', v: 65, color: C.red, icon: '1f62d', ph: 'sixty-five', fb: 14},
    ]} />
);

/* ---------- 16 EDUCATION ---------- */
export const S16: React.FC<P> = ({f}) => (
  <VBars f={f} id="s16" chip="AT LEAST ONE BASIC-NEED HARDSHIP" max={59} src="Pew Research, Oct 2026 · by education"
    headWords={['EDUCATION', 'SHOWS', 'A', 'GAP']} headAcc={[0]} headPh="Education shows"
    cols={[
      {label: 'HIGH SCHOOL OR LESS', v: 59, color: C.red, icon: '1f631', ph: 'fifty-nine', fb: 6},
      {label: 'SOME COLLEGE', v: 47, color: C.gold, icon: '1f914', ph: 'forty-seven', fb: 9},
      {label: "BACHELOR'S +", v: 26, color: C.green, icon: '1f60e', ph: 'twenty-six', fb: 12},
    ]}
    callout={<Card style={{padding: '22px 30px'}} glow={C.red}><div style={body(38, C.white)}>Under a diploma: <span style={{color: C.red}}>over 2×</span> the hardship rate of a degree holder.</div></Card>} calloutAt={cue('s16', 'twenty-six', 12) + 20} />
);

/* ---------- 17 CHILDCARE ---------- */
export const S17: React.FC<P> = ({f}) => {
  const c19 = cue('s17', 'Nineteen', 3);
  return (
    <VBars f={f} id="s17" chip="PARENTS · TROUBLE PAYING FOR CHILDCARE" chipColor={C.gold} max={30} src="Pew Research, Oct 2026 · parents of children under 18"
      headWords={['AN', 'EXTRA', 'SQUEEZE']} headAcc={[1]} headPh="Parents face"
      cols={[
        {label: 'LOWER INCOME', v: 30, color: C.red, icon: '1f62d', ph: 'lower-income parents', fb: 8},
        {label: 'MIDDLE INCOME', v: 15, color: C.gold, icon: '1f914', ph: 'Middle income', fb: 11},
        {label: 'UPPER INCOME', v: 6, color: C.green, icon: '1f60e', ph: 'Upper income', fb: 13},
      ]}
      callout={<div style={{display: 'flex', alignItems: 'center', gap: 20, background: C.gold, borderRadius: 28, padding: '14px 30px'}}><Counter to={19} f={f} start={c19} dur={50} suffix="%" style={big(96, '#0A0F24')} /><div style={body(32, '#0A0F24')}>of all parents struggled</div></div>} calloutAt={c19} />
  );
};

/* ---------- 18 SAVING ---------- */
export const S18: React.FC<P> = ({f}) => {
  const c45 = cue('s18', 'Only forty-five', 6);
  return (
    <VBars f={f} id="s18" chip="ABLE TO SAVE IN THE PAST YEAR" chipColor={C.green} max={78} src="Pew Research, Oct 2026"
      headWords={['WHO', 'COULD', 'SAVE?']} headAcc={[2]} headPh="What about saving"
      cols={[
        {label: 'UPPER INCOME', v: 78, color: C.green, icon: '1f60e', ph: 'seventy-eight', fb: 9},
        {label: 'MIDDLE INCOME', v: 47, color: C.gold, icon: '1f914', ph: 'Middle income, forty-seven', fb: 12},
        {label: 'LOWER INCOME', v: 24, color: C.red, icon: '1f62d', ph: 'twenty-four', fb: 14},
      ]}
      callout={<div style={{display: 'flex', alignItems: 'center', gap: 20, background: C.red, borderRadius: 28, padding: '14px 30px'}}><Counter to={54} f={f} start={cue('s18', 'fifty-four', 18)} dur={50} suffix="%" style={big(96, '#fff')} /><div style={body(30, '#fff')}>haven't been able to save for the future</div></div>} calloutAt={cue('s18', 'fifty-four', 18)} />
  );
};

/* ---------- 19 BORROWING ---------- */
export const S19: React.FC<P> = ({f}) => (
  <Tiles f={f} id="s19" chip="WHEN MONEY RUNS SHORT, PEOPLE BORROW" chipColor={C.red} src="Pew Research, Oct 2026"
    tiles={[
      {v: 50, t: 'BORROWED FROM FRIENDS OR FAMILY', sub: 'vs 8% of those with no hardship', color: C.gold, icon: '1f64f', ph: 'fifty percent borrowed', fb: 6},
      {v: 31, t: 'TOOK A PAYDAY OR SHORT-TERM LOAN', sub: 'vs 4% of those with no hardship', color: C.red, icon: '1f6a8', ph: 'Thirty-one', fb: 10},
    ]}
    foot={{text: 'AMONG THOSE WITH AT LEAST ONE HARDSHIP', ph: 'Among those', fb: 3}} />
);

/* ---------- 20 GALLUP WORRIES ---------- */
export const S20: React.FC<P> = ({f}) => (
  <HBars f={f} id="s20" chip="GALLUP · % WHO WORRY" max={62} src="Gallup, Apr 2026" sticker={{name: '1f631', x: 1700, y: 190}}
    rows={[
      {label: 'INVESTMENT RETURNS', v: 54, color: C.blue, ph: 'Investment returns', fb: 3},
      {label: 'MAINTAINING STANDARD OF LIVING', v: 54, color: C.purple, ph: 'Maintaining your', fb: 6},
      {label: 'ROUTINE HEALTH CARE COSTS', v: 48, color: C.red, ph: 'Routine health', fb: 9},
      {label: 'PAYING NORMAL MONTHLY BILLS', v: 41, color: C.gold, ph: 'Paying normal', fb: 12},
      {label: 'AFFORDING COLLEGE', v: 40, color: C.green, ph: 'Affording college', fb: 15},
      {label: 'HOUSING COSTS', v: 35, color: C.blue, ph: 'And housing', fb: 19},
    ]} />
);

/* ---------- 21 PEW DAILY WORRIES ---------- */
export const S21: React.FC<P> = ({f}) => (
  <HBars f={f} id="s21" chip="PEW · WORRY EVERY DAY OR ALMOST EVERY DAY" chipColor={C.purple} max={40} src="Pew Research, Aug 24–30 2026"
    rows={[
      {label: 'SAVING FOR RETIREMENT', v: 37, color: C.purple, ph: 'Saving for retirement', fb: 6},
      {label: 'COST OF HEALTH CARE', v: 32, color: C.red, ph: 'The cost of health', fb: 9},
      {label: 'AMOUNT OF DEBT', v: 32, color: C.gold, ph: 'The amount of debt', fb: 11},
      {label: 'PAYING BILLS', v: 30, color: C.blue, ph: 'Paying bills', fb: 14},
      {label: 'PAYING RENT OR MORTGAGE', v: 22, color: C.green, ph: 'Paying rent', fb: 16},
      {label: 'AFFORDING ENOUGH FOOD', v: 22, color: C.gold, ph: 'Affording enough food', fb: 18},
      {label: 'LOSING YOUR JOB', v: 20, color: C.red, ph: 'Losing your job', fb: 20},
      {label: 'LOSING YOUR HOUSING', v: 15, color: C.blue, ph: 'losing your housing', fb: 22},
    ]} />
);

/* ---------- 22 FEELINGS ---------- */
export const S22: React.FC<P> = ({f}) => (
  <Tiles f={f} id="s22" chip="HOW OFTEN DO YOU FEEL…? (VERY / EXTREMELY OFTEN)" chipColor={C.purple} src="Pew Research, Aug 2026"
    tiles={[
      {v: 37, t: 'HOPEFUL', sub: 'all adults', color: C.green, icon: '1f64f', ph: 'Thirty-seven percent feel hopeful', fb: 6},
      {v: 30, t: 'STUCK', sub: 'lower income: 43% · upper: 12%', color: C.gold, icon: '1f62c', ph: 'Thirty percent feel stuck', fb: 9},
      {v: 18, t: 'ANGRY', sub: 'lower income: 28%', color: C.red, icon: '1f525', ph: 'Eighteen', fb: 12},
      {v: 13, t: 'ASHAMED', sub: 'lower income: 23% · upper-income content: 58%', color: C.blue, icon: '1f622', ph: 'thirteen percent feel ashamed', fb: 14},
    ]} />
);

/* ---------- 23 CONFIDENCE + PERCEPTION ---------- */
export const S23: React.FC<P> = ({f}) => (
  <Tiles f={f} id="s23" chip="THE FUTURE · AND THE PERCEPTION GAP" chipColor={C.blue} src="Pew Research, Aug 2026"
    tiles={[
      {v: 41, t: 'NOT CONFIDENT THEY WILL HAVE ENOUGH FUTURE INCOME', color: C.red, icon: '1f631', ph: 'Forty-one', fb: 4},
      {v: 22, t: 'EXTREMELY OR VERY CONFIDENT', color: C.green, icon: '1f4aa', ph: 'Only twenty-two', fb: 8},
      {v: 58, t: 'THINK THEY BEAT MOST AMERICANS ON BASIC EXPENSES', color: C.gold, icon: '1f914', ph: 'Fifty-eight', fb: 14},
    ]}
    foot={{text: 'THEY CAN’T ALL BE RIGHT', ph: 'They can', fb: 20}} />
);

/* ---------- 24 THREE FORCES ---------- */
export const S24: React.FC<P> = ({f}) => (
  <List f={f} id="s24" head={['THREE', 'FORCES', 'STACK', 'UP']} headPh="So why does" headAcc={[1]} headColor={C.gold}
    items={[
      {t: 'PRICES ROSE FAST — AND STAYED HIGH', c: C.red, ph: 'First, prices', fb: 6},
      {t: 'THIN CUSHIONS: ONE BAD MONTH HITS HARD', c: C.gold, ph: 'Second', fb: 10},
      {t: 'THE COSTS THAT HURT MOST ARE HARDEST TO CUT', c: C.purple, ph: 'And third', fb: 14},
      {t: 'HEALTH CARE · HOUSING · TRANSPORT · FOOD', c: C.blue, ph: 'health care, housing', fb: 17},
    ]}
    sticker={{name: '1f4a5', x: 1640, y: 430, size: 330, ph: 'Put those together', fb: 22}}
    foot={{text: 'THE SQUEEZE SHOWS UP EVEN WHEN INFLATION LOOKS CALM', ph: 'even in a year', fb: 24}} />
);

/* ---------- 25 HELP OPTIONS ---------- */
export const S25: React.FC<P> = ({f}) => (
  <List f={f} id="s25" head={['IF', "YOU'RE", 'IN', 'THE', 'SQUEEZE']} headPh="If you're in" headAcc={[4]} headColor={C.red}
    items={[
      {t: 'CALL PROVIDERS EARLY · ASK FOR PAYMENT PLANS', c: C.blue, ph: 'Call your providers', fb: 5},
      {t: 'ASK HOSPITALS ABOUT FINANCIAL ASSISTANCE', c: C.green, ph: 'Ask hospitals', fb: 10},
      {t: 'CHECK LOCAL HELP · DIAL 2-1-1', c: C.gold, ph: 'Check what local', fb: 13},
      {t: 'NONPROFIT CREDIT COUNSELING FOR DEBT', c: C.purple, ph: 'nonprofit credit', fb: 20},
    ]}
    sticker={{name: '1f64f', x: 1640, y: 430, size: 330, ph: 'dial two', fb: 16}}
    foot={{text: 'GENERAL EDUCATION · NOT PERSONAL FINANCIAL ADVICE', ph: 'Again', fb: 26}} />
);

/* ---------- 26 RECAP ---------- */
export const S26: React.FC<P> = ({f}) => (
  <List f={f} id="s26" head={['THE', 'RECAP']} headPh="Let's recap" headAcc={[1]} headColor={C.gold}
    items={[
      {t: '#1 MONEY PROBLEM: PRICES — 5 YEARS RUNNING', c: C.gold, ph: 'Inflation and prices', fb: 3},
      {t: '55% SAY THEIR FINANCES ARE GETTING WORSE', c: C.red, ph: 'Fifty-five', fb: 8},
      {t: '44% STRUGGLED WITH A BASIC NECESSITY', c: C.purple, ph: 'Forty-four', fb: 12},
      {t: '53% HAVE NO 3-MONTH CUSHION', c: C.blue, ph: 'Fifty-three', fb: 16},
      {t: 'HARDEST ON LOWER INCOMES & YOUNGER ADULTS', c: C.green, ph: 'the pain falls', fb: 20},
    ]}
    sticker={{name: '1f3af', x: 1640, y: 430, size: 330, ph: 'system-wide', fb: 28}} />
);
