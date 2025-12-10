import { useCurrentFrame } from 'remotion'
import { defaultSpring, interpolateSpring } from '../../lib/helpers'



export const TextCharsFromBottomToTop = ({ text, startFrom = 3 }: { text: string, startFrom?: number }) => {
  const frame = useCurrentFrame()
  return (
    <>
      {text.split('').map((char, i) => {
        const spring = defaultSpring({ frame, delay: startFrom + i * 1.1, durationInFrames: 20 })
        if (char === '\n') return <div key={i}></div>
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: `${interpolateSpring(spring, [0, 1])}`,
              transform: `translateY(${interpolateSpring(spring, [30, 0])}px)`,
              fontSize: 90,
              fontWeight: "800"
            }}
          >
            {char === ' ' ? <>&nbsp;</> : char}
          </span>
        )
      })}
    </>
  )
}
