
import React from "react";
import { Sequence } from "remotion";

export const SceneManager = ({ scenes = [] }) => {
  return (
    <>
      {scenes.map((scene, index) => (
        <Sequence
          key={scene.id || index}
          from={scene.from ?? 0}
          durationInFrames={scene.durationInFrames ?? 150}
        >
          {scene.component}
        </Sequence>
      ))}
    </>
  );
};
