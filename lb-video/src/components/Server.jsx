import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT, MONO} from '../theme';
import {mixHex, clamp01} from '../lib';
import {LoadBar} from './LoadBar';

export const Server = ({x, y, label, tint, load, hot = 0, enter = 1, flash = 0}) => {
  const frame = useCurrentFrame();
  const stroke = mixHex(tint, C.red, hot);
  const racks = [-56, -12, 32];
  const led = (i) => 0.55 + 0.45 * Math.sin(frame / (hot > 0.5 ? 2 : 7) + i * 1.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${enter})`} opacity={clamp01(enter)}>
      <rect x={-100} y={-125} width={200} height={250} rx={26} fill={C.panel} stroke={stroke}
        strokeWidth={3 + flash * 4} filter="url(#glow)" />
      <text x={0} y={-90} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>
        {label}
      </text>
      {racks.map((ry, i) => (
        <g key={i}>
          <rect x={-72} y={ry} width={144} height={34} rx={8} fill="#0E1A33" stroke={stroke} strokeOpacity={0.55} />
          <circle cx={-52} cy={ry + 17} r={5} fill={stroke} opacity={led(i)} />
          <rect x={-30} y={ry + 14} width={80} height={6} rx={3} fill={stroke} opacity={0.35} />
        </g>
      ))}
      <LoadBar x={0} y={76} width={144} value={load} color={stroke} />
      <text x={0} y={113} textAnchor="middle" fill={mixHex(C.dim, C.red, hot)} fontFamily={MONO} fontSize={22}>
        {`CPU ${Math.round(clamp01(load) * 100)}%`}
      </text>
    </g>
  );
};
