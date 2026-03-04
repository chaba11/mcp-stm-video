import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";
import { FadeIn } from "../components/FadeIn";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const glowOpacity = interpolate(
    frame % 90,
    [0, 45, 90],
    [0.3, 0.7, 0.3],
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
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.primary}30, transparent 70%)`,
          opacity: glowOpacity,
          filter: "blur(60px)",
        }}
      />

      <div style={{ transform: `scale(${scale})`, textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 24 }}>🚌</div>

        <div
          style={{
            fontSize: 40,
            fontWeight: 800,
            fontFamily: theme.fonts.heading,
            color: theme.colors.text,
            marginBottom: 16,
          }}
        >
          Open Source y Gratis
        </div>
      </div>

      <FadeIn startFrame={15} direction="up">
        <div
          style={{
            background: `${theme.colors.primary}15`,
            border: `1px solid ${theme.colors.primary}40`,
            borderRadius: 16,
            padding: "20px 36px",
            marginTop: 24,
          }}
        >
          <div
            style={{
              color: theme.colors.primaryLight,
              fontSize: 26,
              fontFamily: theme.fonts.mono,
              textAlign: "center",
            }}
          >
            npx mcp-stm-montevideo
          </div>
        </div>
      </FadeIn>

      <FadeIn startFrame={30} direction="up">
        <div
          style={{
            color: theme.colors.textMuted,
            fontSize: 22,
            fontFamily: theme.fonts.body,
            marginTop: 32,
            textAlign: "center",
          }}
        >
          github.com/chaba-ai/mcp-stm-montevideo
        </div>
      </FadeIn>

      <FadeIn startFrame={45} direction="up">
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 40,
          }}
        >
          {["Claude", "Cursor", "Cualquier LLM"].map((label) => (
            <div
              key={label}
              style={{
                background: theme.colors.chatAssistant,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: 12,
                padding: "10px 20px",
                color: theme.colors.text,
                fontSize: 18,
                fontFamily: theme.fonts.body,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn startFrame={60} direction="up">
        <div
          style={{
            marginTop: 32,
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: `${theme.colors.accent}15`,
            border: `1px solid ${theme.colors.accent}40`,
            borderRadius: 16,
            padding: "16px 28px",
          }}
        >
          <div style={{ fontSize: 28 }}>🔍</div>
          <div
            style={{
              color: theme.colors.accent,
              fontSize: 22,
              fontFamily: theme.fonts.body,
              fontWeight: 600,
            }}
          >
            Buscá "STM Montevideo" en GPTs de ChatGPT
          </div>
        </div>
      </FadeIn>
    </div>
  );
};
