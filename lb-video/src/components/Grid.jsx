import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, W, H} from '../theme';

export const Grid = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.2) % 60;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${drift})`}>
            <path d="M60 0H0V60" fill="none" stroke="rgba(47,123,255,0.10)" strokeWidth="1" />
          </pattern>
          <radialGradient id="halo" cx="50%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#0B2A66" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#03050A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
            <stop offset="55%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.85" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#grid)" />
        <rect width={W} height={H} fill="url(#halo)" />
        <rect width={W} height={H} fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
