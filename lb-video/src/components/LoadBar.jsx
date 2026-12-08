import React from 'react';
import {C} from '../theme';
import {clamp01} from '../lib';

export const LoadBar = ({x = 0, y = 0, width = 140, value, color}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-width / 2} y={0} width={width} height={12} rx={6} fill="#13213F" />
    <rect x={-width / 2} y={0} width={Math.max(0.01, width * clamp01(value))} height={12} rx={6} fill={color} />
  </g>
);
