import { Img, interpolate, useCurrentFrame } from 'remotion';
import { WIDTH } from '../lib/consts';
import { useMemo } from 'react';
import { borderRadiusVar } from '../lib/helpers';

interface ImageProps {
  img: string;
  radius: number;
  strokeWidth?: number;
  strokeColor?: string;
  direction: 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom';
}

const Image = ({ img, radius, direction }: ImageProps) => {

  const frame = useCurrentFrame();

  const directionStyle = useMemo(() => {
    switch (direction) {
      case 'left-top':
        return {
          Drop1: {
            top: "auto",
            left: '10%',
            bottom: "-6rem"
          },
          Drop2: {
            top: "auto",
            left: '10%',
            bottom: "-6rem"
          },
          smallDrop: {
            top: "20%",
            left: '45%',
          }
        };
      case 'left-bottom':
        return {
          Drop1: {
            top: "-2rem",
            left: '12%',
          },
          Drop2: {
            top: "6rem",
            left: '12%',
          },
          smallDrop: {
            top: "auto",
            left: '45%',
            bottom: "15%",
          }
        };
      case 'right-top':
        return {
          Drop1: {
            top: "auto",
            left: '25%',
            bottom: "-6rem"
          },
          Drop2: {
            top: "auto",
            left: '25%',
            bottom: "-6rem"
          },
          smallDrop: {
            top: "20%",
            left: '3%',
          }
        };
      case 'right-bottom':
        return {
          Drop1: {
            top: "-2rem",
            left: '20%',
          },
          Drop2: {
            top: "0rem",
            left: '20%',
          },
          smallDrop: {
            top: "auto",
            left: '4%',
            bottom: "15%",
          }
        };
      default:
        throw new Error(`Invalid direction: ${direction}`);
    }
  }, [direction])

  const circleClipPath = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const directionTransition = useMemo(() => {
    switch(direction){
      case 'left-top':
        return [5, 5]
      case 'left-bottom':
        return [-63, 0]
      case 'right-bottom':
        return [30, 30]
      case 'right-top':
        return [63, 30]
    }
  }, [direction])

  const directionTranslateY = useMemo(() => {
    switch(direction){
      case 'left-top':
        return [-100, -18]
      case 'left-bottom':
        return [10, 10]
      case 'right-bottom':
        return [100, 10]
      case 'right-top':
        return [-18, -18]
    }
  }, [direction])

  const sceneTransitionX = interpolate(frame, [0, 30], directionTransition, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const sceneTransitionY = interpolate(frame, [0, 30], directionTranslateY, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <div
      style={{
        transform: `translate(${sceneTransitionX}%, ${sceneTransitionY}%)`,
        position: "relative",
        width: "100%",
        height: "100%"
      }}
      >
        <div
          style={{
            position: "absolute",
            width: `${WIDTH/1.73}px`,
            height: `${WIDTH/1.73}px`,
            top: "auto",
            left: '4rem',
            bottom: "-4rem",
            borderRadius: borderRadiusVar(`${radius}%`),
            background: "linear-gradient(132deg, rgba(70 107 188 / 100%), #6aa1ee)",
            opacity: 0.7
          }}
        >
        </div>

        <div
          style={{
            position: "absolute",
            width: `${600}px`,
            height: `${600}px`,
            borderRadius: "100%",
            background: "rgba(255 0 0 / 100%)",
            ...directionStyle.Drop1,
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            width: `${600}px`,
            height: `${600}px`,
            borderRadius: "100%",
            background: "rgba(255 0 0 / 100%)",
            ...directionStyle.Drop2,
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            width: `${300}px`,
            height: `${300}px`,
            borderRadius: "100%",
            background: "rgba(255 0 0 / 100%)",
            ...directionStyle.smallDrop,
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            width: `${WIDTH/1.8}px`,
            height: `${WIDTH/1.8}px`,
            top: "auto",
            left: '5rem',
            bottom: "-2rem",
            borderRadius: "100%",
            border: "1px solid #fff",
            padding: "3rem",
          }}
        >
          <Img 
            src={img} 
            alt='Logo'
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "100%",
              objectFit: 'cover',
              clipPath: `circle(${circleClipPath * 100}%)`
            }}
          />
        </div>
      </div>
  );
};

export default Image;
