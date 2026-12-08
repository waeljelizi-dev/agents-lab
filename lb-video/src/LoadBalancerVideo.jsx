import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {
  C, W, H, LAYOUT, SCENES, SERVER_TINTS, serverX, directPath, clientToLb, lbToServer,
} from './theme';
import {
  CL, mixHex, buildDirectSchedule, buildBalancedSchedule, LEG_A, LEG_B,
} from './lib';
import {Grid} from './components/Grid';
import {Link} from './components/Link';
import {Packet} from './components/Packet';
import {Server} from './components/Server';
import {Client} from './components/Client';
import {LoadBalancer} from './components/LoadBalancer';
import {Headline} from './components/Headline';
import {StatRow} from './components/StatRow';

const pop = (frame, fps, delay, config) =>
  spring({frame: Math.max(0, frame - delay), fps, config: config || {damping: 15, stiffness: 120, mass: 0.9}});

const fmtLatency = (ms) => (ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`);

export const LoadBalancerVideo = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const direct = useMemo(buildDirectSchedule, []);
  const balanced = useMemo(buildBalancedSchedule, []);

  // ---- global state driven by the timeline -------------------------------
  const p4 = spring({frame: Math.max(0, frame - 604), fps, config: {damping: 18, stiffness: 80, mass: 1}});
  const hot = interpolate(frame, [130, 200, 275, 330], [0, 1, 1, 0], CL);
  const directOpacity = interpolate(frame, [270, 300], [1, 0], CL);
  const shake = Math.sin(frame * 2.3) * 4 * interpolate(frame, [190, 215, 270, 290], [0, 1, 1, 0], CL);
  const zoom = interpolate(frame, [0, 750], [1, 1.035], CL);
  const nPorts = p4 > 0.5 ? 4 : 3;

  const loadFor = (i) => {
    if (i === 3) return interpolate(frame, [640, 700], [0, 0.42], CL);
    const before =
      i === 1
        ? interpolate(frame, [0, 90, 140, 200, 300, 420], [0.28, 0.32, 0.75, 1, 1, 0.58], CL)
        : interpolate(frame, [365, 430], [0, 0.58], CL);
    const after = interpolate(frame, [610, 700], [0, 1], CL);
    const jitter = frame > 430 ? 0.025 * Math.sin(frame / 7 + i * 2) : 0;
    return before * (1 - after) + 0.42 * after + jitter;
  };

  // ---- routing visuals: which port is active, which server just got a hit ---
  let active = -1;
  const flash = [0, 0, 0, 0];
  balanced.forEach((p) => {
    const atLb = p.start + LEG_A;
    if (frame >= atLb - 3 && frame < atLb + 10) active = p.target;
    const arrive = atLb + LEG_B;
    if (frame >= arrive && frame <= arrive + 10) {
      flash[p.target] = Math.max(flash[p.target], interpolate(frame, [arrive, arrive + 10], [1, 0], CL));
    }
  });

  const linkStart = [335, 325, 335, 614];
  const servers = [0, 1, 2, 3].map((i) => {
    const enter = i === 1 ? pop(frame, fps, 10) : i === 0 ? pop(frame, fps, 318) : i === 2 ? pop(frame, fps, 330) : pop(frame, fps, 610);
    return {i, enter, x: serverX(i, p4) + (i === 1 ? shake : 0), load: loadFor(i), tint: SERVER_TINTS[i]};
  });

  // ---- stat readouts -------------------------------------------------------
  const single = loadFor(1);
  const req = Math.round(interpolate(frame, [0, 24, 120, 150, 262], [80, 120, 420, 1800, 4800], CL));
  const latency = interpolate(frame, [0, 120, 175, 262], [40, 60, 900, 3800], CL);
  const hotColor = mixHex(C.cyan, C.red, hot);
  const rowA = [
    {label: 'REQ / S', value: req.toLocaleString('en-US'), color: C.blue},
    {label: 'CPU', value: `${Math.round(single * 100)}%`, color: hotColor},
    {label: 'LATENCY', value: fmtLatency(latency), color: hotColor},
  ];

  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Grid />

      {/* ---------------- diagram ---------------- */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 60%'}}>
        <defs>
          <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glowSoft" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="30" />
          </filter>
        </defs>

        {/* overload halo */}
        <circle cx={serverX(1, 0)} cy={LAYOUT.serverY} r={230} fill={C.red} opacity={0.35 * hot} filter="url(#glowSoft)" />

        {/* links */}
        {LAYOUT.clientXs.map((cx, i) => (
          <React.Fragment key={`l${i}`}>
            <Link d={directPath(cx)} draw={interpolate(frame, [8 + i * 4, 32 + i * 4], [0, 1], CL)} color={mixHex(C.blue, C.red, hot)} opacity={directOpacity} />
            <Link d={clientToLb(cx)} draw={interpolate(frame, [300 + i * 4, 330 + i * 4], [0, 1], CL)} color={C.blue} />
          </React.Fragment>
        ))}
        {servers.map((s) => (
          <Link key={`s${s.i}`} d={lbToServer(s.x)} draw={interpolate(frame, [linkStart[s.i], linkStart[s.i] + 30], [0, 1], CL)} color={s.tint} />
        ))}

        {/* packets: single-server phase */}
        {direct
          .filter((p) => frame >= p.start && frame <= p.start + p.dur)
          .map((p) => (
            <Packet key={`d${p.k}`} d={directPath(LAYOUT.clientXs[p.client])} start={p.start} dur={p.dur}
              color={p.fail ? C.red : C.cyan} fail={p.fail} label={p.label} />
          ))}

        {/* packets: load-balanced phase */}
        {balanced
          .filter((p) => frame >= p.start && frame <= p.start + LEG_A + LEG_B)
          .map((p) => (
            <React.Fragment key={`b${p.k}`}>
              <Packet d={clientToLb(LAYOUT.clientXs[p.client])} start={p.start} dur={LEG_A} color={C.ice} />
              <Packet d={lbToServer(serverX(p.target, p4))} start={p.start + LEG_A} dur={LEG_B} color={SERVER_TINTS[p.target]} />
            </React.Fragment>
          ))}

        {/* health-check pulses (small, dim) during scenes 4-5 */}
        {frame >= 440 && servers.filter((s) => s.i < nPorts).map((s) => {
          const cycle = (frame + s.i * 12) % 60;
          return <Packet key={`h${s.i}`} d={lbToServer(s.x)} start={frame - cycle} dur={40} color={C.ice} size={4} />;
        })}

        {/* nodes */}
        {LAYOUT.clientXs.map((cx, i) => (
          <Client key={`c${i}`} x={cx} y={LAYOUT.clientY} enter={pop(frame, fps, 4 + i * 4)} />
        ))}
        <LoadBalancer x={540} y={LAYOUT.lbY} enter={pop(frame, fps, 285, {damping: 12, stiffness: 140, mass: 0.9})} n={nPorts} active={active} activeColor={active >= 0 ? SERVER_TINTS[active] : C.cyan} />
        {servers.map((s) => (
          <Server key={`sv${s.i}`} x={s.x} y={LAYOUT.serverY} label={`SERVER ${s.i + 1}`} tint={s.tint} load={s.load} hot={s.i === 1 ? hot : 0} enter={s.enter} flash={flash[s.i]} />
        ))}
      </svg>

      {/* ---------------- typography ---------------- */}
      <Headline name="S1 One server" from={0} to={120} eyebrow="01 · BASELINE" lines={['ONE', 'SERVER']} sub="Every request lands on a single machine." />
      <Headline name="S2a Traffic spikes" from={120} to={200} eyebrow="02 · THE PROBLEM" lines={['TRAFFIC', 'SPIKES']} sub="Requests arrive faster than the server can handle." accent={C.red} />
      <Headline name="S2b SPOF" from={200} to={270} eyebrow="02 · THE PROBLEM" lines={['SINGLE POINT', 'OF FAILURE']} sub="CPU saturated. Queue full. Requests dropped with 503." accent={C.red} />
      <Headline name="S3 Load balancer" from={270} to={405} eyebrow="03 · THE FIX" lines={['LOAD', 'BALANCER']} sub="One entry point for clients. Many servers behind it." />
      <Headline name="S4 Routing" from={405} to={600} eyebrow="04 · ROUTING" lines={['ROUND', 'ROBIN']} sub="Each request goes to the next healthy server in turn." />
      <Headline name="S5 Scaling" from={600} to={750} hold eyebrow="05 · SCALING" lines={['SCALE OUT,', 'NOT UP']} sub="Add servers, not bigger servers. Capacity grows horizontally." />

      <StatRow name="Stats overload" from={0} to={270} items={rowA} />
      <StatRow name="Stats routing" from={405} to={600} items={[
        {label: 'ALGORITHM', value: 'ROUND ROBIN', color: C.cyan},
        {label: 'HEALTHY', value: '3 / 3', color: C.blue},
      ]} />
      <StatRow name="Stats scale" from={600} to={750} items={[
        {label: 'HEALTHY', value: '4 / 4', color: C.blue},
        {label: 'CAPACITY', value: '+33%', color: C.cyan},
      ]} />
    </AbsoluteFill>
  );
};
