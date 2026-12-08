import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {C, MONO} from '../theme';
import {pointOnPath, clamp01, easeFlow, CL} from '../lib';

// A single data packet travelling along an SVG path, with a short trail.
// fail: packet dies at ~78% of the path (dropped request), optional "503" label.
export const Packet = ({d, start, dur, color = C.cyan, size = 11, fail = false, label = false}) => {
  const frame = useCurrentFrame();
  const raw = (frame - start) / dur;
  if (raw < 0 || raw > 1) return null;

  const t = easeFlow(clamp01(raw)) * (fail ? 0.78 : 1);
  const head = pointOnPath(d, t);
  const prev = pointOnPath(d, Math.max(0, t - 0.01));
  const angle = (Math.atan2(head.y - prev.y, head.x - prev.x) * 180) / Math.PI;
  const trail = [1, 2, 3, 4].map((k) => ({k, ...pointOnPath(d, Math.max(0, t - k * 0.03))}));

  const fadeIn = interpolate(raw, [0, 0.08], [0, 1], CL);
  const fadeOut = fail ? interpolate(raw, [0.8, 1], [1, 0], CL) : 1;
  const o = fadeIn * fadeOut;

  return (
    <g opacity={o}>
      {trail.map((p) => (
        <circle key={p.k} cx={p.x} cy={p.y} r={size * (1 - p.k * 0.18)} fill={color} opacity={0.34 - p.k * 0.07} />
      ))}
      <circle cx={head.x} cy={head.y} r={size + 10} fill={color} opacity={0.22} />
      <rect x={-size} y={-size * 0.7} width={size * 2} height={size * 1.4} rx={4} fill={color}
        transform={`translate(${head.x} ${head.y}) rotate(${angle})`} />
      {fail && label ? (
        <text x={head.x + 26} y={head.y - 10 - (raw - 0.8) * 90} fill={C.red} fontFamily={MONO}
          fontSize={26} fontWeight={800}
          opacity={interpolate(raw, [0.7, 0.8, 1], [0, 1, 0], CL)}>
          503
        </text>
      ) : null}
    </g>
  );
};
