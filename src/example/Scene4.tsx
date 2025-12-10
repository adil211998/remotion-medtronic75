import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';

import { z } from 'zod';
import Image from '../components/Image';
import { HEIGHT, WIDTH } from '../lib/consts';
import { BackgroundProps } from '../backgrounds';
import { borderRadiusVar, colorVar, defaultSpring, interpolateSpring } from '../lib/helpers';
import Shape1 from '../components/shapes/shape1';
import { TextCharsFromBottomToTop } from '../components/animations/TextCharsFromBottomToTop';
import Shape2 from '../components/shapes/shape2';
import { useTextSplitter } from '../lib/useTextSplitter';
import DotPattern from '../components/shapes/dot';


export const scene4Schema = z.object({
  title: z.string(),
  logo: z.string(),
  img: z.string(),
  audio: z.string(),
});

type Scene4Props = z.infer<typeof scene4Schema> & {
  background: BackgroundProps
};

const Scene4: React.FC<Scene4Props> = (props) => {

  const frame = useCurrentFrame();
  const imgSpring = defaultSpring({
    frame: frame - 32,
    config: {
      damping: 100,
      mass: 1,
      stiffness: 100
    }
  });

  const titleSplit = useTextSplitter({
    text: props.title,
    fontSize: 280,
    fontWeight: '600',
    letterSpacing: '6px',
    maxLines: 1,
    maxWidth: 1000,
  });

  const imgScale = interpolateSpring(imgSpring, [0, 1]);

  const overlayTransition = interpolate(frame, [0, 30], [-100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        background: colorVar('primary')
      }}
    >

    <AbsoluteFill
      style={{
        width: WIDTH / 2,
        height: HEIGHT,
        background: colorVar('secondary'),
        borderRadius: borderRadiusVar("100%"),
        filter: "blur(200px)",
        left: "auto",
        translate: "-30% 0",
        rotate: "40deg",
        transform: `translate(${overlayTransition}%, 10%)`,
      }}
    ></AbsoluteFill>

      <DotPattern
        styles={{
          top: "0%",
          left: "30%"
        }}
      />
      <DotPattern styles={{
        top: "45%",
        left: "10%"
      }} />

      {/* Curve layer  */}
      <AbsoluteFill
        style={{
          left: "auto",
          right: "0",
          top: "-1rem",
          width: "700px",
          height: "max-content",
          transform: "rotateY(180deg)"
        }}
      >
        <Shape1 color="secondary" />
      </AbsoluteFill>

      {/* Circles with Image Section  */}
      <Image img={props.img} radius={100} direction="right-bottom" />

      {/* Text Section */}
      <div
        style={{
          position: "absolute",
          width: WIDTH,
          height: HEIGHT,
          display: 'flex',
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "start",
          ...titleSplit.style,
          color: colorVar("primaryText"),
          padding: 80,
        }}
      >
        <div
          style={{
            lineHeight: 0.9
          }}
        >
          <TextCharsFromBottomToTop text={titleSplit.text} startFrom={30} />
          <div 
            style={{
              width: "100%",
              margin: 50,
              textAlign: "left"
            }}
          >
            <Img
              src={props.logo}
              alt='Logo'
              style={{
                transform: `scale(${imgScale})`,
                marginRight: 120,
                width: "300px"
              }}
            />
          </div>
        </div>
      </div>

      <AbsoluteFill
        style={{
          left: "0",
          top: "auto",
          width: "500px",
          height: "max-content",
          transform: "rotateY(180deg)"
        }}
      >
        <Shape2 color="secondary" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default Scene4;
