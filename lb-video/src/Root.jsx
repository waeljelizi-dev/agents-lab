import React from 'react';
import {Composition} from 'remotion';
import {LoadBalancerVideo} from './LoadBalancerVideo';
import {W, H, FPS, DURATION} from './theme';

export const Root = () => (
  <Composition
    id="LoadBalancer"
    component={LoadBalancerVideo}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={DURATION}
  />
);
