import { AbsoluteFill, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { z } from 'zod';

import Scene1, { scene1Schema } from './Scene1';
import Scene2, { scene2Schema } from './Scene2';
import Scene3, { scene3Schema } from './Scene3';
import Scene4, { scene4Schema } from './Scene4';
import Scene5, { scene5Schema } from './Scene5';
import Scene6, { scene6Schema } from './Scene6';

import { LoadFonts } from '../lib/LoadFonts';
import { getCSSVariables } from '../lib/helpers';
import { Colors, Fonts } from '../types';
import { BackgroundProps } from '../backgrounds';
import { WideMultiCirclePresentation } from '../transitions/MultiCirclePresentation';
import { WideClipCirclePresentation } from '../transitions/ClipCirclePresentation';

export const vertexSchema = z.object({
  audioVolume: z.number(),
  colors: Colors,
  fonts: Fonts,
  background:BackgroundProps,
  transitionDuration: z.number(),
  scene1Duration: z.number(),
  scene1Props: scene1Schema,
  scene2Duration: z.number(),
  scene2Props: scene2Schema,
  scene3Duration: z.number(),
  scene3Props: scene3Schema,
  scene4Duration: z.number(),
  scene4Props: scene4Schema,
  scene5Duration: z.number(),
  scene5Props: scene5Schema,
  scene6Duration: z.number(),
  scene6Props: scene6Schema,
});

type VertexProps = z.infer<typeof vertexSchema>;

const Vertex: React.FC<VertexProps> = ({
  audioVolume,
  transitionDuration,
  colors,
  background,
  fonts,
  scene1Duration,
  scene1Props,
  scene2Duration,
  scene2Props,
  scene3Duration,
  scene3Props,
  scene4Duration,
  scene4Props,
  scene5Duration,
  scene5Props,
  scene6Duration,
  scene6Props,
}) => {
  const { id } = useVideoConfig();

  // Idea is that you don't have to change this file.
  // You work with the Scenes files   

  // If you want to use a different component than a <TransitionSeries>
  // then you'll have to talk to me why it's necessary. 

  return (
      <LoadFonts fonts={fonts}>
        <AbsoluteFill id={id} style={{
          background: 'white',
          ...getCSSVariables({ colors: colors, fonts: fonts, roundness: 1 }),
        }}>
          {/* change the name of your music file in the public folder to match music.mp3  */}
          {/* <Audio src={staticFile('music.mp3')} volume={audioVolume} /> */}
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={scene1Duration}>
              <Scene1 {...scene1Props} background={background} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={WideMultiCirclePresentation({
                direction: 'from-left',
                transitionOn: 'entering',
                backgroundColor: "#3c93ff"
              })}
              timing={linearTiming({ durationInFrames: transitionDuration + 5 })}
            />
            <TransitionSeries.Sequence durationInFrames={scene2Duration}>
              <Scene2 {...scene2Props} background={background} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={WideMultiCirclePresentation({
                direction: 'from-right',
                transitionOn: 'entering',
                backgroundColor: "#ebffa5"
              })}
              timing={linearTiming({ durationInFrames: transitionDuration })}
            />
            <TransitionSeries.Sequence durationInFrames={scene3Duration}>
              <Scene3 {...scene3Props} background={background} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={WideMultiCirclePresentation({
                direction: 'from-bottom',
                transitionOn: 'entering',
                backgroundColor: "#ac82ff"
            })}
              timing={linearTiming({ durationInFrames: transitionDuration })}
            />
            <TransitionSeries.Sequence durationInFrames={scene4Duration}>
              <Scene4 {...scene4Props} background={background} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={WideMultiCirclePresentation({
                direction: 'from-top',
                transitionOn: 'entering',
                backgroundColor: "#fcf71a"
              })}
              timing={linearTiming({ durationInFrames: transitionDuration })}
            />
            <TransitionSeries.Sequence durationInFrames={scene5Duration}>
              <Scene5 {...scene5Props} background={background} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={WideClipCirclePresentation({ direction: "center"})}
              timing={linearTiming({ durationInFrames: transitionDuration })}
            />
            <TransitionSeries.Sequence durationInFrames={scene6Duration}>
              <Scene6 {...scene6Props} scene6Duration={scene6Duration} />
            </TransitionSeries.Sequence>
          </TransitionSeries>
        </AbsoluteFill>
      </LoadFonts>
  );
};

export default Vertex;
