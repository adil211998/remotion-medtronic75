import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';
import { z } from 'zod';
import { BackgroundProps } from '../backgrounds';
import { borderRadiusVar, colorVar, defaultSpring, interpolateSpring } from '../lib/helpers';
import Shape2 from '../components/shapes/shape2';
import Shape1 from '../components/shapes/shape1';
import { HEIGHT, WIDTH } from '../lib/consts';
import { useTextSplitter } from '../lib/useTextSplitter';
import { TextCharsFromBottomToTop } from '../components/animations/TextCharsFromBottomToTop';
import Image from '../components/Image';
import DotPattern from '../components/shapes/dot';


export const scene3Schema = z.object({
  title: z.string(),
  logo: z.string(),
  img: z.string(),
  audio: z.string(),
});
type Scene3Props = z.infer<typeof scene3Schema> & {background: BackgroundProps};

const Scene3: React.FC<Scene3Props> = (props) => {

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
    <AbsoluteFill>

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
          left: "10%"
        }}
      />
      <DotPattern styles={{
        top: "40%",
        left: "25%"
      }} />

      <AbsoluteFill
        style={{
          left: "auto",
          top: "auto",
          bottom: "-1rem",
          width: "700px",
          height: "max-content",
          transform: "rotate(180deg)"
        }}
      >
        <Shape1 color="secondary" />
      </AbsoluteFill>
      
      {/* Circles with Image Section  */}
      <Image img={props.img} radius={100} direction="right-top" />

      {/* Text Section */}
      <div
        style={{
          position: "absolute",
          width: WIDTH,
          height: HEIGHT,
          display: 'flex',
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "start",
          ...titleSplit.style,
          color: colorVar("primaryText"),
          padding: 60,
        }}
      >
        <div>
        <div 
          style={{
            width: "100%",
            marginBottom: 15,
            textAlign: "center"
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
        <div
          style={{
            lineHeight: 0.9
          }}
        >
          <TextCharsFromBottomToTop text={titleSplit.text} startFrom={30} />
        </div>
        </div>
      </div>


      <AbsoluteFill
        style={{
          left: "0",
          top: "0",
          bottom: "auto",
          height: "max-content",
          width: "500px",
          transform: "rotate(180deg)"
        }}
      >
        <Shape2 color="secondary" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default Scene3;
