
import React from "react";
import { Audio, Sequence } from "remotion";

export const AudioEngine = ({
  voiceSrc,
  musicSrc,
  soundSrc,
  voiceVolume = 1,
  musicVolume = 0.25,
  soundVolume = 0.6,
}) => {
  return (
    <>
      {voiceSrc && (
        <Sequence from={0}>
          <Audio
            src={voiceSrc}
            volume={voiceVolume}
          />
        </Sequence>
      )}

      {musicSrc && (
        <Sequence from={0}>
          <Audio
            src={musicSrc}
            volume={musicVolume}
          />
        </Sequence>
      )}

      {soundSrc && (
        <Sequence from={0}>
          <Audio
            src={soundSrc}
            volume={soundVolume}
          />
        </Sequence>
      )}
    </>
  );
};
