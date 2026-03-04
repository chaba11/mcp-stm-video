import React from "react";
import { theme } from "../theme";
import { FadeIn } from "./FadeIn";

interface ToolCardProps {
  icon: string;
  name: string;
  description: string;
  startFrame: number;
  index: number;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  icon,
  name,
  description,
  startFrame,
  index,
}) => {
  return (
    <FadeIn
      startFrame={startFrame + index * 8}
      direction="left"
      distance={30}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: theme.colors.bgCard,
          borderRadius: 16,
          padding: "18px 24px",
          border: `1px solid ${theme.colors.border}`,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            fontSize: 32,
            width: 52,
            height: 52,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${theme.colors.primary}22, ${theme.colors.accent}22)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <div>
          <div
            style={{
              color: theme.colors.primaryLight,
              fontSize: 22,
              fontWeight: 700,
              fontFamily: theme.fonts.mono,
              marginBottom: 4,
            }}
          >
            {name}
          </div>
          <div
            style={{
              color: theme.colors.textMuted,
              fontSize: 18,
              fontFamily: theme.fonts.body,
            }}
          >
            {description}
          </div>
        </div>
      </div>
    </FadeIn>
  );
};
