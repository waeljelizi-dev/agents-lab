import React from 'react';
import {Sequence, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {C, FONT, MONO} from '../theme';
import {CL} from '../lib';

const Inner = ({items}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const o = interpolate(frame, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], CL);
  return (
    <div style={{position: 'absolute', left: 0, top: 1690, width: 1080, display: 'flex', justifyContent: 'center', gap: 22, opacity: o, transform: `translateY(${(1 - o) * 16}px)`}}>
      {items.map((it, i) => (
        <div key={i} style={{padding: '16px 28px', minWidth: 230, borderRadius: 20, background: C.panel, border: `2px solid ${it.color || C.blue}66`, boxShadow: `0 0 28px ${(it.color || C.blue)}33`}}>
          <div style={{fontFamily: MONO, fontSize: 20, letterSpacing: 3, color: C.dim}}>{it.label}</div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: it.color || C.text}}>{it.value}</div>
        </div>
      ))}
    </div>
  );
};

export const StatRow = ({from, to, items, name}) => (
  <Sequence from={from} durationInFrames={to - from} name={name} layout="none">
    <Inner items={items} />
  </Sequence>
);
