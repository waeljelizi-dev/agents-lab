# How a Load Balancer Works — Remotion explainer (1080x1920, 30 fps, 25 s)

    npm install
    npm run dev       # Remotion Studio: scrub the timeline, each scene is a named Sequence
    npm run stills    # 5 PNGs (one per scene) in out/ to inspect layout
    npm run build     # out/load-balancer.mp4 (H.264)

Structure: src/theme.js (colors, layout, paths, scene frames) · src/lib.js (path sampling,
packet schedules) · src/components/* (Server, Client, LoadBalancer, Link, Packet, LoadBar,
Headline, StatRow, Grid) · src/LoadBalancerVideo.jsx (timeline).
Tweak timings in SCENES / the Headline `from`/`to` props; packet rate in lib.js schedules.
