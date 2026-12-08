import React from 'react';
import {C} from '../theme';

// A glowing connection line that can "draw itself" (draw: 0 -> 1).
export const Link = ({d, draw = 1, color = C.blue, opacity = 1, width = 3}) => (
  <g opacity={opacity}>
    <path d={d} fill="none" stroke={color} strokeOpacity={0.16} strokeWidth={width + 8}
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    <path d={d} fill="none" stroke={color} strokeOpacity={0.65} strokeWidth={width}
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
  </g>
);
