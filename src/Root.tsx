import { Composition } from "remotion";
import { STMDemo } from "./STMDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="STMDemo"
        component={STMDemo}
        durationInFrames={1110}
        fps={30}
        width={1080}
        height={1080}
      />
    </>
  );
};
