export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const DURATION = 750; // 25 s

export const C = {
  bg: '#03050A',
  panel: '#0A1222',
  blue: '#2F7BFF',
  cyan: '#29D3FF',
  ice: '#BFE3FF',
  violet: '#8AA2FF',
  lilac: '#B5A8FF',
  text: '#F4F8FF',
  dim: '#7C8BA8',
  red: '#FF3B5C',
};

export const FONT = "Inter, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
export const MONO = "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace";

// Frame ranges (30 fps)
export const SCENES = {
  one: {from: 0, to: 120},
  overload: {from: 120, to: 270},
  balancer: {from: 270, to: 405},
  distribute: {from: 405, to: 600},
  scale: {from: 600, to: 750},
};

export const LAYOUT = {
  clientXs: [230, 540, 850],
  clientY: 720,
  clientBottom: 772,
  lbY: 1090,
  lbTop: 1010,
  lbBottom: 1170,
  serverY: 1500,
  serverTop: 1375,
};

export const SERVER_TINTS = [C.blue, C.cyan, C.violet, C.lilac];

const L3 = [190, 540, 890];
const L4 = [165, 415, 665, 915];
// p4: 0 = three-server layout, 1 = four-server layout
export const serverX = (i, p4) => (i === 3 ? L4[3] : L3[i] + (L4[i] - L3[i]) * p4);

export const directPath = (cx) =>
  `M ${cx} ${LAYOUT.clientBottom} C ${cx} 1060, 540 1100, 540 ${LAYOUT.serverTop}`;
export const clientToLb = (cx) =>
  `M ${cx} ${LAYOUT.clientBottom} C ${cx} 900, 540 880, 540 ${LAYOUT.lbTop}`;
export const lbToServer = (sx) =>
  `M 540 ${LAYOUT.lbBottom} C 540 1290, ${sx} 1270, ${sx} ${LAYOUT.serverTop}`;
