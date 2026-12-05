import { Composition } from 'remotion';

import { BondPromo, type MusicStyle } from './BondPromo';
import './fonts';

// 12 scenes (1680 frames) minus overlaps: 3 circle reveals × 26, 6 slides × 22, 2 zooms × 20 = 1430 frames (47.7 s).
export const RemotionRoot = () => (
  <Composition id="BondPromo" component={BondPromo} defaultProps={{ music: 'spy' as MusicStyle }} durationInFrames={1430} fps={30} width={1920} height={1080} />
);
