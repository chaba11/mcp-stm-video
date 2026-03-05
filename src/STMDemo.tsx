import React from "react";
import {
  useCurrentFrame,
  AbsoluteFill,
  Sequence,
  interpolate,
} from "remotion";
import { IntroScene } from "./scenes/IntroScene";
import { ChatDemoScene } from "./scenes/ChatDemoScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { OutroScene } from "./scenes/OutroScene";

// 30fps, 1080 frames = 36 seconds total
// Scene timing (in frames):
// Intro:    0-120     (0-4s)
// Chat 1:   120-390   (4-13s)   — 270 frames per conversation
// Chat 2:   390-660   (13-22s)
// Features: 660-870   (22-29s)
// Outro:    870-1080  (29-36s)

const SCENES = {
  intro: { start: 0, duration: 120 },
  chatDemo: { start: 120, duration: 540 },
  features: { start: 660, duration: 210 },
  outro: { start: 870, duration: 210 },
};

const SceneTransition: React.FC<{
  startFrame: number;
  duration: number;
  children: React.ReactNode;
}> = ({ startFrame, duration, children }) => {
  const frame = useCurrentFrame();
  const fadeInEnd = startFrame + 15;
  const fadeOutStart = startFrame + duration - 15;

  const opacity = interpolate(
    frame,
    [startFrame, fadeInEnd, fadeOutStart, startFrame + duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const STMDemo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence
        from={SCENES.intro.start}
        durationInFrames={SCENES.intro.duration}
      >
        <SceneTransition
          startFrame={0}
          duration={SCENES.intro.duration}
        >
          <IntroScene />
        </SceneTransition>
      </Sequence>

      <Sequence
        from={SCENES.chatDemo.start}
        durationInFrames={SCENES.chatDemo.duration}
      >
        <SceneTransition
          startFrame={0}
          duration={SCENES.chatDemo.duration}
        >
          <ChatDemoScene />
        </SceneTransition>
      </Sequence>

      <Sequence
        from={SCENES.features.start}
        durationInFrames={SCENES.features.duration}
      >
        <SceneTransition
          startFrame={0}
          duration={SCENES.features.duration}
        >
          <FeaturesScene />
        </SceneTransition>
      </Sequence>

      <Sequence
        from={SCENES.outro.start}
        durationInFrames={SCENES.outro.duration}
      >
        <SceneTransition
          startFrame={0}
          duration={SCENES.outro.duration}
        >
          <OutroScene />
        </SceneTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
