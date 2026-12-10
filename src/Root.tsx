import React from 'react';
import {Composition} from 'remotion';
import tl from './timeline.json';
import {Video} from './Cinema';
export const Root: React.FC = () => (
  <Composition id="Main" component={Video} durationInFrames={tl.total} fps={60} width={1920} height={1080} />
);
