
import React from "react";
import {
  Composition,
  useCurrentFrame,
  staticFile,
} from "remotion";

import { Character } from "./Character";
import { Background } from "./Background";
import { Camera } from "./Camera";
import { AudioEngine } from "./AudioEngine";
import { Transition } from "./Transition";
import { SceneManager } from "./SceneManager";

const OpeningScene = () => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame * 0.12) * 10;

  return (
    <Transition duration={30}>
      <Camera>
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Background />

          <div
            style={{
              position: "absolute",
              width: 650,
              height: 900,
              bottom: -40,
              left: "50%",
              transform: `translateX(-50%) translateY(${bounce}px)`,
              zIndex: 2,
            }}
          >
            <Character
              expression="happy"
              speaking={true}
            />
          </div>

          <div
            style={{
              position: "absolute",
              top: 45,
              width: "100%",
              textAlign: "center",
              color: "#FFD477",
              fontSize: 55,
              fontWeight: "bold",
              zIndex: 3,
            }}
          >
            2D ANIMATION STUDIO
          </div>

          <AudioEngine
            voiceSrc={staticFile(
              "Vta_VID_20261127_023817_640.aac"
            )}
            voiceVolume={1}
            voiceStart={0}
            voiceFadeIn={0}
            voiceFadeOut={0}
          />
        </div>
      </Camera>
    </Transition>
  );
};

const MainAnimation = () => {
  const scenes = [
    {
      id: "opening",
      from: 0,
      durationInFrames: 1560,
      component: <OpeningScene />,
    },
  ];

  return <SceneManager scenes={scenes} />;
};

export const RemotionRoot = () => (
  <Composition
    id="Main"
    component={MainAnimation}
    durationInFrames={1560}
    fps={30}
    width={1920}
    height={1080}
  />
);
