import { AbsoluteFill, Img, interpolate, useCurrentFrame, } from 'remotion';
import { z } from 'zod';
import Image from '../components/Image';
import { BackgroundProps } from '../backgrounds';
import { HEIGHT, WIDTH } from '../lib/consts';
import Shape2 from '../components/shapes/shape2';
import Shape1 from '../components/shapes/shape1';
import { borderRadiusVar, colorVar, defaultSpring, interpolateSpring } from '../lib/helpers';
import { useTextSplitter } from '../lib/useTextSplitter';
import { TextCharsFromBottomToTop } from '../components/animations/TextCharsFromBottomToTop';
import DotPattern from '../components/shapes/dot';

export const scene5Schema = z.object({
  title: z.string(),
  logo: z.string(),
  img: z.string(),
  audio: z.string(),
});

type Scene5Props = z.infer<typeof scene5Schema> & { background: BackgroundProps };

const Scene5: React.FC<Scene5Props> = (props) => {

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
        left: "60%"
      }}
    />
    <DotPattern styles={{
      top: "45%",
      left: "45%"
    }} />

      {/* Curve layer  */}
      <AbsoluteFill
        style={{
          left: "0",
          top: "auto",
          bottom: "-1rem",
          width: "700px",
          height: "max-content",
          transform: "rotateX(180deg)"
        }}
      >
        <Shape1 color="secondary" />
      </AbsoluteFill>

      {/* Circles with Image Section  */}
      <Image img={props.img} radius={100} direction="left-top" />

      <AbsoluteFill
        style={{
          left: "auto",
          top: "0",
          right: "0",
          width: "500px",
          height: "max-content",
          transform: "rotateX(180deg)"
        }}
      >
        <Shape2 color="secondary" />
      </AbsoluteFill>

      {/* Text Section */}
      <div
        style={{
          position: "absolute",
          width: WIDTH,
          height: HEIGHT,
          display: 'flex',
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "end",
          ...titleSplit.style,
          color: colorVar("primaryText"),
          padding: 60,
          textAlign: "right"
        }}
      >
        <div
          style={{
            lineHeight: 1
          }}
        >
          <div 
            style={{
              width: "100%",
              marginBottom: 15,
              textAlign: "right"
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
          <TextCharsFromBottomToTop text={titleSplit.text} startFrom={30} />
        </div>
      </div>

    </AbsoluteFill>
  );
};

export default Scene5;
