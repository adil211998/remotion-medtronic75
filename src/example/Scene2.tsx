import { AbsoluteFill, Img, interpolate, useCurrentFrame} from 'remotion';
import { z } from 'zod';
import Image from '../components/Image';
import { BackgroundProps } from '../backgrounds';
import { borderRadiusVar, colorVar, defaultSpring, interpolateSpring } from '../lib/helpers';
import { HEIGHT, WIDTH } from '../lib/consts';
import { useTextSplitter } from '../lib/useTextSplitter';
import { TextCharsFromBottomToTop } from '../components/animations/TextCharsFromBottomToTop';
import Shape1 from '../components/shapes/shape1';
import Shape2 from '../components/shapes/shape2';
import DotPattern from '../components/shapes/dot';

export const scene2Schema = z.object({
  title: z.string(),
  logo: z.string(),
  img: z.string(),
  audio: z.string(),
});

type Scene2Props = z.infer<typeof scene2Schema> & { background: BackgroundProps };

const Scene2: React.FC<Scene2Props> = (props) => {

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
          left: "30%"
        }}
      />
      <DotPattern styles={{
        top: "50%",
        left: "50%"
      }} />

      <AbsoluteFill
        style={{
          top: "-1rem",
          height: "max-content",
          width: "700px",
        }}
      >
        <Shape1 color="secondary" />
      </AbsoluteFill>
      
      <div
        style={{
          position: "absolute",
          textAlign: "right",
          width: WIDTH,
          height: HEIGHT,
          display: 'flex',
          flexDirection: "column",
          justifyContent: "start",
          alignItems: "end",
          ...titleSplit.style,
          color: colorVar("primaryText"),
        }}
      >
        <div 
          style={{
            margin: 60,
            lineHeight: 0.9
          }}
        >
          <TextCharsFromBottomToTop text={titleSplit.text} startFrom={30} />
        </div>

        <div 
          style={{
            width: "100%",
            marginBottom: 15
          }}
        >
          <Img
            src={props.logo}
            alt='Logo'
            style={{
              transform: `scale(${imgScale})`,
              marginRight: 120,
            }}
          />
        </div>
      </div>

      <Image img={props.img} direction="left-bottom" radius={100} />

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
        <Shape2 color="secondary" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default Scene2;
