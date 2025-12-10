import { Composition, staticFile } from 'remotion';
import Vertex, { vertexSchema } from './example/Composition';
import { HEIGHT, WIDTH } from './lib/consts';
import { Compare } from './example/Compare';

export const RemotionRoot: React.FC = () => {
  const fps = 30;
  const secene1Duration = fps * 5;
  return (
    <>
      <Composition
        id="Template"
        component={Vertex}
        schema={vertexSchema}
        fps={fps}
        width={WIDTH}
        height={HEIGHT}
        durationInFrames={900}
        defaultProps={{
          audioVolume: 0.1,
          colors: {
            background: '#0165ba',
            backgroundText: '#1e1e1e',
            black: '#000000',
            white: '#FFFFFF',
            primary: '#0165ba',
            primaryText: '#fff',
            secondary: '#349ef1',
            secondaryText: '#fff',
            accent: '#EA2F24',
            accentText: '#fff',
          },
          background: {
            type: "static",
            background: "background",
          },
          fonts: {
            primary: 'Montserrat',
            secondary: "Abel"
          },
          transitionDuration: 30,
          scene1Duration: secene1Duration,
          scene1Props: {
            title: "Heart Valve Surgery is here for you!",
            logo: staticFile('Logo-white.png'),
            audio: staticFile('VO_1.mp3'),
            subtitle: "Financial Services",
            text: "Where Accuracy Meets Expertise"
          },
          scene2Duration: 180,
          scene2Props: {
            title: "Heart Valve Surgery is here for you!",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_1.jpg'),
            audio: staticFile('VO_2.mp3'),
          },
          scene3Duration: 180,
          scene3Props: {
            title: "Heart Disease is the #1 Killer of Women",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_2.jpg'),
            audio: staticFile('VO_3.mp3'),
          },
          scene4Duration: 180,
          scene4Props: {
            title: "Medtronic TAVR procedure is safe effective and best for women",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_3.jpg'),
            audio: staticFile('VO_4.mp3'),
          },
          scene5Duration: 180,
          scene5Props: {
            title: "Heart Value Surgery has educated over 10 million people about heart value disease",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_4.jpg'),
            audio: staticFile('VO_5.mp3'),
          },
          scene6Duration: 180,
          scene6Props: {
            title: "Learn more at TreatAorticStenosis.com",
            logo: staticFile('Logo-white.png'),
            audio: staticFile('VO_6.mp3'),
          },
        }}
      />

      <Composition
        id="Compare"
        component={Compare}
        schema={vertexSchema}
        fps={fps}
        width={WIDTH * 2}
        height={HEIGHT}
        durationInFrames={900}
        defaultProps={{
          audioVolume: 0.1,
          colors: {
            background: '#0165ba',
            backgroundText: '#1e1e1e',
            black: '#000000',
            white: '#FFFFFF',
            primary: '#0165ba',
            primaryText: '#fff',
            secondary: '#349ef1',
            secondaryText: '#fff',
            accent: '#EA2F24',
            accentText: '#fff',
          },
          background: {
            type: "static",
            background: "background",
          },
          fonts: {
            primary: 'Montserrat',
            secondary: "Abel"
          },
          transitionDuration: 30,
          scene1Duration: secene1Duration,
          scene1Props: {
            logo: staticFile('Logo-white.png'),
            audio: staticFile('VO_1.mp3'),
            title: "Heart Valve Surgery is here for you!",
            subtitle: "Financial Services",
            text: "Where Accuracy Meets Expertise"
          },
          scene2Duration: 180,
          scene2Props: {
            title: "From heart value disease diagnosis to recovery",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_1.jpg'),
            audio: staticFile('VO_2.mp3'),
          },
          scene3Duration: 180,
          scene3Props: {
            title: "Heart Disease is the #1 Killer of Women",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_2.jpg'),
            audio: staticFile('VO_3.mp3'),
          },
          scene4Duration: 180,
          scene4Props: {
            title: "Medtronic TAVR procedure is safe effective and best for women",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_3.jpg'),
            audio: staticFile('VO_4.mp3'),
          },
          scene5Duration: 180,
          scene5Props: {
            title: "Heart Value Surgery has educated over 10 million people about heart value disease",
            logo: staticFile('Logo-white.png'),
            img: staticFile('images/Media_4.jpg'),
            audio: staticFile('VO_5.mp3'),
          },
          scene6Duration: 180,
          scene6Props: {
            title: "Learn more at TreatAorticStenosis.com",
            logo: staticFile('Logo-white.png'),
            audio: staticFile('VO_6.mp3'),
          },
        }}
      />
    </>
  );
};
