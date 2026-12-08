import React from 'react';
import {Sequence, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {C, FONT, MONO} from '../theme';
import {CL} from '../lib';

const Inner = ({eyebrow, lines, sub, accent = C.cyan, hold = false}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const out = hold ? 1 : interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], CL);
  const word = (delay) => {
    const s = spring({frame: Math.max(0, frame - delay), fps, config: {damping: 18, stiffness: 140, mass: 0.8}});
    return {
      display: 'inline-block',
      marginRight: 24,
      opacity: s,
      transform: `translateY(${(1 - s) * 60}px)`,
      filter: `blur(${(1 - s) * 12}px)`,
    };
  };
  const subS = spring({frame: Math.max(0, frame - 16), fps, config: {damping: 20, stiffness: 120}});
  return (
    <div style={{position: 'absolute', left: 80, top: 110, width: 920, opacity: out}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: MONO, fontSize: 30, letterSpacing: 5, color: accent, marginBottom: 22, opacity: subS}}>
        <div style={{width: 56 * subS, height: 4, background: accent, boxShadow: `0 0 16px ${accent}`}} />
        {eyebrow}
      </div>
      {lines.map((line, li) => (
        <div key={li} style={{fontFamily: FONT, fontWeight: 900, fontSize: 100, lineHeight: 1.04, color: li === lines.length - 1 ? accent : C.text, textShadow: li === lines.length - 1 ? `0 0 42px ${accent}88` : 'none', whiteSpace: 'nowrap'}}>
          {line.split(' ').map((w, wi) => (
            <span key={wi} style={word(li * 6 + wi * 3)}>{w}</span>
          ))}
        </div>
      ))}
      <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 40, lineHeight: 1.3, color: C.dim, marginTop: 24, opacity: subS, transform: `translateY(${(1 - subS) * 24}px)`}}>
        {sub}
      </div>
    </div>
  );
};

export const Headline = (p) => (
  <Sequence from={p.from} durationInFrames={p.to - p.from} name={p.name} layout="none">
    <Inner {...p} />
  </Sequence>
);
