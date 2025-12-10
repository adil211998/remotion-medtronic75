import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { z } from 'zod';
import { useTextSplitter } from '../lib/useTextSplitter';

import { borderRadiusVar, colorVar, defaultSpring, interpolateSpring } from '../lib/helpers';
import { TextCharsFromBottomToTop } from '../components/animations/TextCharsFromBottomToTop';
import { HEIGHT, WIDTH } from '../lib/consts';
import { BackgroundProps } from '../backgrounds';
import Shape1 from '../components/shapes/shape1';
import Shape2 from '../components/shapes/shape2';
import DotPattern from '../components/shapes/dot';


export const scene1Schema = z.object({
  logo: z.string(),
  audio: z.string(),
  title: z.string(),
  subtitle: z.string(),
  text: z.string(),

});
type Scene1Props = z.infer<typeof scene1Schema> & { background: BackgroundProps };

const Scene1: React.FC<Scene1Props> = (props) => {

// we make the text conform to available width, fontFamily, fontWeight, and fontSize and add \n to the text
  const frame = useCurrentFrame();
  const imgSpring = defaultSpring({
    frame: frame - 16,
    config: {
      damping: 100,
      mass: 1,
      stiffness: 100
    }
  });
  const imgScale = interpolateSpring(imgSpring, [0, 1]);

  const opacitySpring = defaultSpring({
    frame: frame,
    config: {
      damping: 100,
      mass: 10,
      stiffness: 100
    }
  });
  const opacity = interpolateSpring(opacitySpring, [1, 0]);

  const titleSplit = useTextSplitter({
    text: props.title,
    fontSize: 300,
    fontWeight: '600',
    letterSpacing: '6px',
    maxLines: 1,
    maxWidth: 1400,
  });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >

      <AbsoluteFill
        style={{
          top: "-1rem",
          height: "max-content",
          width: "700px",
        }}
      >
        <Shape1 color="accent" />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          width: WIDTH / 2,
          height: HEIGHT,
          background: colorVar('secondary'),
          borderRadius: borderRadiusVar("100%"),
          filter: "blur(200px)",
          left: "auto",
          translate: "-30% 0",
          rotate: "40deg"
        }}
      />

      <DotPattern
        styles={{
          top: "5%",
          left: "60%"
        }}
      />

      <DotPattern styles={{
        top: "50%",
        left: "30%"
      }} />
      
      <div
        style={{
          textAlign:'center',
          width: WIDTH,
          height: HEIGHT,
          display: 'flex',
          flexDirection: "column",
          justifyContent: 'center',
          alignItems: 'center',
          ...titleSplit.style,
          color: colorVar("primaryText"),
        }}
      >
        <div style={{width: "100%", marginBottom: 15}}>
          <Img
            src={props.logo}
            alt='Logo'
            style={{
              transform: `scale(${imgScale})`
            }}
          />
        </div>
        <div
        style={{
          lineHeight: 0.8
        }}
        >
          <TextCharsFromBottomToTop text={titleSplit.text} startFrom={30} />
        </div>
      </div>

      <AbsoluteFill
        style={{
          left: "auto",
          top: "100%",
          translate: "0% -100%",
          bottom: "0px",
          height: "max-content",
          width: "500px",
        }}
      >
        <Shape2 color="accent" />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          width: WIDTH,
          height: HEIGHT,
          background: colorVar('white'),
          opacity: opacity
        }}
      ></AbsoluteFill>
    </AbsoluteFill>
  );
};

export default Scene1;
