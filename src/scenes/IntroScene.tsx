import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const glowOpacity = interpolate(
    frame,
    [0, 30, 60, 90],
    [0, 0.6, 0.3, 0.6],
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: theme.colors.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow background */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.primary}40, transparent 70%)`,
          opacity: glowOpacity,
          filter: "blur(80px)",
        }}
      />

      {/* Bus icon */}
      <div
        style={{
          fontSize: 80,
          marginBottom: 30,
          transform: `scale(${titleScale})`,
        }}
      >
        🚌
      </div>

      {/* Title */}
      <div
        style={{
          fontSize: 64,
          fontWeight: 800,
          fontFamily: theme.fonts.heading,
          color: theme.colors.text,
          textAlign: "center",
          transform: `scale(${titleScale})`,
          lineHeight: 1.2,
        }}
      >
        <span style={{ color: theme.colors.primary }}>MCP</span> STM
        <br />
        Montevideo
      </div>

      {/* Subtitle */}
      <FadeIn startFrame={20} direction="up">
        <div
          style={{
            fontSize: 28,
            color: theme.colors.textMuted,
            fontFamily: theme.fonts.body,
            marginTop: 24,
            textAlign: "center",
            maxWidth: 700,
            lineHeight: 1.5,
          }}
        >
          Transporte de Montevideo en tu chat con IA
        </div>
      </FadeIn>

      {/* Tech badge */}
      <FadeIn startFrame={40} direction="up">
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 32,
          }}
        >
          {["Model Context Protocol", "TypeScript", "Open Source"].map(
            (label) => (
              <div
                key={label}
                style={{
                  background: `${theme.colors.primary}20`,
                  border: `1px solid ${theme.colors.primary}40`,
                  borderRadius: 20,
                  padding: "8px 18px",
                  color: theme.colors.primaryLight,
                  fontSize: 18,
                  fontFamily: theme.fonts.mono,
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </FadeIn>
    </div>
  );
};
