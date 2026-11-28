
import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

export const Transition = ({
  children,
  duration = 30,
  type = "fade",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeDuration = Math.min(
    duration,
    Math.floor(durationInFrames / 2)
  );

  const progress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 1],
    {
      easing: Easing.inOut(Easing.ease),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity =
    type === "none"
      ? 1
      : interpolate(
          frame,
          [0, fadeDuration, durationInFrames - fadeDuration, durationInFrames],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

  const scale =
    type === "zoom"
      ? interpolate(progress, [0, 1], [1.15, 1])
      : 1;

  const translateX =
    type === "slide"
      ? interpolate(progress, [0, 1], [150, 0])
      : 0;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        opacity,
        transform: `translateX(${translateX}px) scale(${scale})`,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
};
