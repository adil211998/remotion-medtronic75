import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';
import { z } from 'zod';
import { HEIGHT, WIDTH } from '../lib/consts';
import { borderRadiusVar, colorVar, defaultSpring, interpolateSpring } from '../lib/helpers';
import Shape2 from '../components/shapes/shape2';
import { TextCharsFromBottomToTop } from '../components/animations/TextCharsFromBottomToTop';
import Shape1 from '../components/shapes/shape1';
import { useTextSplitter } from '../lib/useTextSplitter';
import DotPattern from '../components/shapes/dot';

export const scene6Schema = z.object({
  title: z.string(),
  logo: z.string(),
  audio: z.string(),
});

type Scene6Props = z.infer<typeof scene6Schema> & { scene6Duration: number };

const Scene6: React.FC<Scene6Props> = (props) => {

  const frame = useCurrentFrame();
  const imgSpring = defaultSpring({
    frame: frame - 60,
    config: {
      damping: 100,
      mass: 1,
      stiffness: 100
    }
  });
  const imgScale = interpolateSpring(imgSpring, [0, 1]);

  const titleSplit = useTextSplitter({
    text: props.title,
    fontSize: 300,
    fontWeight: '600',
    letterSpacing: '6px',
    maxLines: 1,
    maxWidth: 1400,
  });
  
  const opacityHide = interpolate(frame, [props.scene6Duration - 15, props.scene6Duration], [0, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: colorVar('primary'),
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
          marginBottom: 100
        }}
      >
        <div style={{width: "100%", marginBottom: 100}}>
          <Img
            src={props.logo}
            alt='Logo'
            style={{
              transform: `scale(${imgScale})`,
              width: "350px"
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
          height: HEIGHT,
          width: WIDTH,
          background: colorVar('white'),
          opacity: opacityHide
        }}
      >
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export default Scene6;
