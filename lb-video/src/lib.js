import {interpolate, Easing} from 'remotion';

export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const easeFlow = Easing.bezier(0.45, 0.05, 0.55, 0.95);

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixHex = (a, b, t) => {
  const A = hex(a);
  const B = hex(b);
  return (
    '#' +
    A.map((v, i) =>
      Math.round(v + (B[i] - v) * clamp01(t)).toString(16).padStart(2, '0')
    ).join('')
  );
};

// Sample a point along an SVG path string (works in the Remotion browser).
let probe = null;
export const pointOnPath = (d, t) => {
  if (typeof document === 'undefined') return {x: 0, y: 0};
  if (!probe) probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  probe.setAttribute('d', d);
  const len = probe.getTotalLength();
  const p = probe.getPointAtLength(len * clamp01(t));
  return {x: p.x, y: p.y};
};

// Scenes 1-2: clients -> single server, rate ramps up, then requests fail (503).
export const buildDirectSchedule = () => {
  const out = [];
  let t = 24;
  let k = 0;
  while (t < 262) {
    const interval = interpolate(t, [0, 120, 150, 262], [20, 16, 5, 2.5]);
    const fail = t >= 175 && (k % 2 === 0 || t >= 225);
    out.push({k, start: t, dur: 40, client: k % 3, fail, label: fail && k % 3 === 0});
    t += interval;
    k++;
  }
  return out;
};

// Scenes 3-5: client -> LB (leg A, 24f) then LB -> server (leg B, 30f), round robin.
export const LEG_A = 24;
export const LEG_B = 30;
export const buildBalancedSchedule = () => {
  const out = [];
  for (let k = 0, s = 372; s < 738; k++, s += 8) {
    const n = s + LEG_A < 640 ? 3 : 4;
    out.push({k, start: s, client: k % 3, target: k % n});
  }
  return out;
};
