
import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

export const Camera = ({
  children,
  zoomEnabled = true,
  panEnabled = true,
  zoomStrength = 0.12,
  panStrength = 1,
  zoomDirection = "in",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const zoom = zoomEnabled
    ? interpolate(
        frame,
        [0, durationInFrames],
        zoomDirection === "out"
          ? [1 + zoomStrength, 1]
          : [1, 1 + zoomStrength],
        {
          easing: Easing.inOut(Easing.ease),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      )
    : 1;

  const panX = panEnabled
    ? Math.sin(frame * 0.025) * 25 * panStrength
    : 0;

  const panY = panEnabled
    ? Math.cos(frame * 0.02) * 12 * panStrength
    : 0;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>
    </div>
  );
};
