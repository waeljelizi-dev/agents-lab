import React from 'react';
import {C, MONO} from '../theme';
import {clamp01} from '../lib';

export const Client = ({x, y, enter = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${enter})`} opacity={clamp01(enter)}>
    <rect x={-70} y={-48} width={140} height={96} rx={18} fill={C.panel} stroke={C.blue} strokeWidth={2.5} filter="url(#glow)" />
    <rect x={-40} y={-24} width={80} height={8} rx={4} fill={C.blue} opacity={0.6} />
    <rect x={-40} y={-6} width={56} height={8} rx={4} fill={C.blue} opacity={0.4} />
    <rect x={-40} y={12} width={68} height={8} rx={4} fill={C.blue} opacity={0.3} />
    <text x={0} y={80} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>CLIENT</text>
  </g>
);
