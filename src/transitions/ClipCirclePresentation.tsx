import { TransitionPresentation } from '@remotion/transitions';
import { useMemo, CSSProperties } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { HEIGHT, WIDTH } from '../lib/consts';

type MultiColorProps = {
  direction?: 'from-left' | 'from-right' | 'from-top' | 'from-bottom' | 'center';
  enterStyle?: CSSProperties;
  exitStyle?: CSSProperties;
};

interface MultiColorPresentationProps {
  children: React.ReactNode;
  presentationProgress: number;
  presentationDirection: 'entering' | 'exiting';
  passedProps: MultiColorProps;
}

const ClipCirclePresentation: React.FC<MultiColorPresentationProps> = ({
  children,
  presentationProgress,
  presentationDirection,
  passedProps: { direction = 'from-left', enterStyle, exitStyle },
}) => {

  const frame = useCurrentFrame();

  console.log('frame', frame);

  const directionStyle = useMemo(() => {

    if (presentationDirection === 'exiting') {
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
          return {
            transform: `translate(${0}%)`,
          };
        case 'from-bottom':
          return {
            transform: `translate(${0}%)`,
          };
        case 'center':
            return {
              transform: `translate(${0}%)`,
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
        return {
          transform: `translate(${0}%)`,
        };
      case 'from-bottom':
        return {
          transform: `translate(${0}%)`,
        };
      case 'center':
        return {
            transform: `translate(${0}%)`,
        };
      default:
        throw new Error(`Invalid direction: ${direction}`);
    }
  }, [presentationDirection, presentationProgress, direction]);

  const layer1Percent = (1 - presentationProgress) * 100

  const style: CSSProperties = useMemo(() => {
    return {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      ...directionStyle,
      clipPath: `circle(${layer1Percent}% at 50% 50%)`,
      ...(presentationDirection === 'entering' ? enterStyle : exitStyle),
    };
  }, [directionStyle, enterStyle, exitStyle, presentationDirection]);

  return <AbsoluteFill>
    {
        presentationDirection === "entering" && (
            <AbsoluteFill
                style={{
                // clipPath: clipPathStyle,
                // background: colorVar('primary'),
                }}
            >
                {children}
            </AbsoluteFill>
        )
    }

    {
        presentationDirection === "exiting" && (
            <>
            <AbsoluteFill style={{...style, zIndex: 4}}>
                {children}
            </AbsoluteFill>

            <AbsoluteFill
                style={{
                width: WIDTH,
                height: HEIGHT,
                background: "linear-gradient(-50deg, #e6e001, #3c93ff)",
                zIndex: 3,
                clipPath: `circle(${ (1 - presentationProgress) * 150}% at 50% 50%)`,
                }}
            >
            </AbsoluteFill>
            <AbsoluteFill
                style={{
                width: WIDTH,
                height: HEIGHT,
                background: "linear-gradient(-50deg, #8d8dbc, #8d8dbc)",
                opacity: 0.8,
                zIndex: 2,
                clipPath: `circle(${ (1 - presentationProgress) * 300}% at 50% 50%)`,
                }}
            >
            </AbsoluteFill> 

            <AbsoluteFill
                style={{
                width: WIDTH,
                height: HEIGHT,
                background: "linear-gradient(-50deg, #3c93ff, #3c93ff)",
                opacity: 0.8,
                zIndex: 1,
                clipPath: `circle(${ (1 - presentationProgress) * 450}% at 50% 50%)`,
                }}
            >
            </AbsoluteFill> 
            </>
        )
    }
  </AbsoluteFill>
};

export const WideClipCirclePresentation = (props?: MultiColorProps): TransitionPresentation<MultiColorProps> => {
  return {
    component: ClipCirclePresentation,
    props: props ?? {},
  };
};
