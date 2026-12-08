import React from 'react';
import {C, FONT, MONO} from '../theme';
import {clamp01} from '../lib';

// n output ports; `active` highlights the port currently selected by the algorithm.
export const LoadBalancer = ({x, y, enter = 1, n = 3, active = -1, activeColor = C.cyan}) => {
  const outs = Array.from({length: n}, (_, i) => ({x: (i - (n - 1) / 2) * 58, y: -2}));
  return (
    <g transform={`translate(${x} ${y}) scale(${enter})`} opacity={clamp01(enter)}>
      <rect x={-150} y={-80} width={300} height={160} rx={30} fill={C.panel} stroke={C.cyan} strokeWidth={3.5} filter="url(#glow)" />
      <circle cx={0} cy={-54} r={7} fill={C.ice} />
      {outs.map((o, i) => (
        <g key={i}>
          <line x1={0} y1={-54} x2={o.x} y2={o.y} stroke={i === active ? activeColor : C.blue} strokeWidth={i === active ? 4 : 2} opacity={i === active ? 1 : 0.55} />
          <circle cx={o.x} cy={o.y} r={i === active ? 9 : 6} fill={i === active ? activeColor : C.blue} />
        </g>
      ))}
      <text x={0} y={42} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={28} fontWeight={800} letterSpacing={2}>
        LOAD BALANCER
      </text>
      <text x={0} y={66} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={19}>
        reverse proxy
      </text>
    </g>
  );
};
