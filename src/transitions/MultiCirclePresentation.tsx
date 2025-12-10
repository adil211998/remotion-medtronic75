import { TransitionPresentation } from '@remotion/transitions';
import { useMemo, CSSProperties } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { HEIGHT } from '../lib/consts';
import { borderRadiusVar, colorVar, defaultSpring, interpolateSpring } from '../lib/helpers';

const epsilon = 0.01;

type MultiColorProps = {
  direction?: 'from-left' | 'from-right' | 'from-top' | 'from-bottom' | 'center'
  backgroundColor?: string
  transitionOn?: 'entering' | 'exiting'
  enterStyle?: CSSProperties;
  exitStyle?: CSSProperties;
};

interface MultiColorPresentationProps {
  children: React.ReactNode;
  presentationProgress: number;
  presentationDirection: 'entering' | 'exiting';
  passedProps: MultiColorProps;
}

const MultiCirclePresentation: React.FC<MultiColorPresentationProps> = ({
  children,
  presentationProgress,
  presentationDirection,
  passedProps: { direction = 'from-left', transitionOn, enterStyle, exitStyle, backgroundColor },
}) => {

  const frame = useCurrentFrame();

  const directionStyle = useMemo(() => {
    // Overlay the two slides barely to avoid a white line between them
    // Remove the correction once the presentation progress is 1
    const presentationProgressWithEpsilonCorrection =
      presentationProgress === 1
        ? presentationProgress * 100
        : presentationProgress * 100 - epsilon;

    if (presentationDirection === 'exiting') {
      switch (direction) {
        case 'from-left':
          return {
            transform: `translate(${0}%)`,
          };
        case 'from-right':
          return {
            transform: `translateX(${0}%)`,
          };
        case 'from-top':
        case 'center':
          return {
            transform: `translateY(${presentationProgressWithEpsilonCorrection}%) translateX(${presentationProgressWithEpsilonCorrection}%)`,
          };
        case 'from-bottom':
          return {
            transform: `translateY(${-presentationProgress * 100}%) translateX(${-presentationProgress * 100}%)`,
          };
        default:
          throw new Error(`Invalid direction: ${direction}`);
      }
    }

    switch (direction) {
      case 'from-left':
        return {
          transform: `translate(${0}%)`,
        };
      case 'from-right':
        return {
          transform: `translate(${0}%)`,
        };
      case 'from-top':
      case 'center':
        return {
          transform: `translate(${0}%)`,
        };
      case 'from-bottom':
        return {
          transform: `translate(${0}%)`,
        };
      default:
        throw new Error(`Invalid direction: ${direction}`);
    }
  }, [presentationDirection, presentationProgress, direction]);

  const style: CSSProperties = useMemo(() => {
    return {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      ...directionStyle,
      ...(presentationDirection === 'entering' ? enterStyle : exitStyle),
    };
  }, [directionStyle, enterStyle, exitStyle, presentationDirection]);

  const interSpring = defaultSpring({
    frame: frame,
    config: {
      damping: 100,
      mass: 1,
      stiffness: 100
    }
  })

  const circleScale = interpolateSpring(interSpring, [0, 1]);
  const circle2Scale = interpolate(frame, [3, 23], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const circle3Scale = interpolate(frame, [6, 26], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const circle4Scale = interpolate(frame, [9, 29], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

  const circleDirectionStyle = useMemo(() => {
    switch(direction){
      case 'from-left':
        return {
          right: "auto",
          top: "50%",
          translate: "-50% -50%",
        }
      case 'from-right':
        return {
          left: "auto",
          top: "50%",
          translate: "50% -50%",
        }
      case 'from-top':
        return {
          left: "50%",
          top: "0%",
          translate: "-50% -50%",
        }
      case 'center':
        return {
          left: "50%",
          top: "50%",
          translate: "-50% -50%",
        }
      case 'from-bottom':
        return {
          left: "50%",
          top: "50%",
          translate: "-50% 50%",
        }
      default:
        throw new Error(`Invalid direction: ${direction}`);
    }
  }, [direction])

  const clipPathStyle = useMemo(() => {
    switch(direction){
      case 'from-left':
        return `circle(${ (circle4Scale) * 150}% at 0% 50%)`
      case 'from-right':
        return `circle(${ (circle4Scale) * 150}% at 100% 50%)`
      case 'from-top':
        return `circle(${ (circle4Scale) * 150}% at 50% 0%)`
      case 'center':
        return `circle(${ (1 - circle4Scale) * 100}% at 50% 50%)`
      case 'from-bottom':
        return `circle(${ (circle4Scale) * 150}% at 50% 100%)`
      default:
        throw new Error(`Invalid direction: ${direction}`);
    }
  }, [circle4Scale, direction])

  return <AbsoluteFill
    style={{
      background: colorVar('primary')
    }}
  >
    {
      presentationDirection === transitionOn ? (
        <>
          <AbsoluteFill style={{...style}}>
            {children}

              <AbsoluteFill
              style={{
                width: `${HEIGHT / 2}px`,
                height: `${HEIGHT / 2}px`,
                borderRadius: borderRadiusVar("100%"),
                backgroundColor: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(30px)",
                ...circleDirectionStyle,
                scale: `${circleScale * 7.3}`,
                opacity: 1
              }}
            >
            </AbsoluteFill>
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              width: `${HEIGHT / 2}px`,
              height: `${HEIGHT / 2}px`,
              borderRadius: borderRadiusVar("100%"),
              background: `linear-gradient(-50deg, #1cdbff, ${backgroundColor}, ${backgroundColor}, ${backgroundColor})`,
              ...circleDirectionStyle,
              scale: `${circleScale * 7.3}`,
              opacity: 0.9,
              mixBlendMode: "hard-light"
            }}
          >
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              width: `${HEIGHT/2}px`,
              height: `${HEIGHT/2}px`,
              borderRadius: borderRadiusVar("100%"),
              background: `linear-gradient(-50deg, #1cdbff, #1cdbff, ${backgroundColor}, ${backgroundColor})`,
              ...circleDirectionStyle,
              scale: `${circle2Scale * 10}`,
              opacity: 0.8,
              mixBlendMode: "hard-light",
            }}
          />
          <AbsoluteFill
            style={{
              width: `${HEIGHT/2}px`,
              height: `${HEIGHT/2}px`,
              borderRadius: borderRadiusVar("100%"),
              background: "linear-gradient(-50deg, #1cdbff, #1cdbff, #3c93ff, #3c93ff)",
              ...circleDirectionStyle,
              transform: `scale(${circle3Scale * 10})`,
              opacity: 0.5,
              mixBlendMode: "color-dodge",
              zIndex: 1
              // boxShadow: "rgb(28, 219, 255) 10px 6px 10px 4px"
            }}
          />

          <AbsoluteFill
            style={{
              clipPath: clipPathStyle,
              background: colorVar('primary'),
              zIndex: 2
            }}
          >
            {children}
          </AbsoluteFill>
        </>
      ) : (
        <AbsoluteFill style={{...style}}>
          {children}
        </AbsoluteFill>
      )
    }
  </AbsoluteFill>
};

export const WideMultiCirclePresentation = (props?: MultiColorProps): TransitionPresentation<MultiColorProps> => {
  return {
    component: MultiCirclePresentation,
    props: props ?? {},
  };
};
