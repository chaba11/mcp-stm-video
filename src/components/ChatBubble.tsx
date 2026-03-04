import React from "react";
import { useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { TypewriterText } from "./TypewriterText";
import { FadeIn } from "./FadeIn";

interface ChatBubbleProps {
  role: "user" | "assistant";
  text: string;
  startFrame: number;
  typewriter?: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  role,
  text,
  startFrame,
  typewriter = true,
}) => {
  const frame = useCurrentFrame();

  if (frame < startFrame) return null;

  const isUser = role === "user";

  return (
    <FadeIn startFrame={startFrame} direction="up" distance={20}>
      <div
        style={{
          display: "flex",
          justifyContent: isUser ? "flex-end" : "flex-start",
          marginBottom: 16,
          paddingLeft: isUser ? 80 : 0,
          paddingRight: isUser ? 0 : 80,
        }}
      >
        {!isUser && (
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.accent})`,
              marginRight: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontSize: 18,
            }}
          >
            🚌
          </div>
        )}
        <div
          style={{
            background: isUser ? theme.colors.chatUser : theme.colors.chatAssistant,
            borderRadius: isUser ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
            padding: "16px 20px",
            maxWidth: 700,
            border: isUser ? "none" : `1px solid ${theme.colors.border}`,
          }}
        >
          {typewriter ? (
            <TypewriterText
              text={text}
              startFrame={startFrame + 5}
              charsPerFrame={2}
              style={{
                color: theme.colors.text,
                fontSize: 28,
                fontFamily: theme.fonts.body,
                lineHeight: 1.5,
              }}
            />
          ) : (
            <span
              style={{
                color: theme.colors.text,
                fontSize: 28,
                fontFamily: theme.fonts.body,
                lineHeight: 1.5,
                whiteSpace: "pre-wrap",
              }}
            >
              {text}
            </span>
          )}
        </div>
      </div>
    </FadeIn>
  );
};
