
import React from "react";
import { Audio, Sequence, interpolate, useVideoConfig } from "remotion";

const AudioTrack = ({
  src,
  volume,
  startFrame = 0,
  durationInFrames,
  fadeInFrames = 0,
  fadeOutFrames = 0,
}) => {
  const { durationInFrames: totalFrames } = useVideoConfig();

  if (!src) return null;

  const trackDuration = durationInFrames ?? totalFrames - startFrame;

  return (
    <Sequence
      from={startFrame}
      durationInFrames={trackDuration}
    >
      <Audio
        src={src}
        volume={(frame) => {
          const fadeIn = fadeInFrames > 0
            ? interpolate(frame, [0, fadeInFrames], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 1;

          const fadeOut = fadeOutFrames > 0
            ? interpolate(
                frame,
                [
                  Math.max(0, trackDuration - fadeOutFrames),
                  trackDuration,
                ],
                [1, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }
              )
            : 1;

          return volume * Math.min(fadeIn, fadeOut);
        }}
      />
    </Sequence>
  );
};

export const AudioEngine = ({
  voiceSrc,
  musicSrc,
  soundSrc,

  voiceVolume = 1,
  musicVolume = 0.25,
  soundVolume = 0.6,

  voiceStart = 0,
  musicStart = 0,
  soundStart = 0,

  voiceFadeIn = 0,
  voiceFadeOut = 0,
  musicFadeIn = 30,
  musicFadeOut = 30,
  soundFadeIn = 0,
  soundFadeOut = 0,
}) => {
  return (
    <>
      <AudioTrack
        src={voiceSrc}
        volume={voiceVolume}
        startFrame={voiceStart}
        fadeInFrames={voiceFadeIn}
        fadeOutFrames={voiceFadeOut}
      />

      <AudioTrack
        src={musicSrc}
        volume={musicVolume}
        startFrame={musicStart}
        fadeInFrames={musicFadeIn}
        fadeOutFrames={musicFadeOut}
      />

      <AudioTrack
        src={soundSrc}
        volume={soundVolume}
        startFrame={soundStart}
        fadeInFrames={soundFadeIn}
        fadeOutFrames={soundFadeOut}
      />
    </>
  );
};
