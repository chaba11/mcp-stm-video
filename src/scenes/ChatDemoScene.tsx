import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { theme } from "../theme";
import { ChatBubble } from "../components/ChatBubble";
import { FadeIn } from "../components/FadeIn";

const conversations = [
  {
    user: "¿Cuándo pasa el próximo 181 por Bv España y Libertad?",
    assistant: [
      "🚌 Línea 181 — Parada 1234",
      "📍 Bv España y Libertad",
      "",
      "⏰ Próximos buses (tiempo real):",
      "   • 14:25 → llega en 8 min",
      "   • 14:45 → llega en 28 min",
      "   • 15:10 → llega en 53 min",
      "",
      "📡 Datos actualizados en tiempo real vía STM",
    ].join("\n"),
    startFrame: 0,
  },
  {
    user: "¿Cómo llego de Ciudad Vieja a Tres Cruces?",
    assistant: [
      "🗺️ Te recomiendo 2 opciones:",
      "",
      "1️⃣ Línea 21 → directo, ~25 min",
      "   📍 Parada: Plaza Matriz",
      "   ⏰ Próximo: 14:32 (en 15 min)",
      "",
      "2️⃣ Línea 64 → 1 trasbordo, ~30 min",
      "   📍 Parada: Sarandí y Misiones",
      "   ⏰ Próximo: 14:28 (en 11 min)",
    ].join("\n"),
    startFrame: 270,
  },
];

export const ChatDemoScene: React.FC = () => {
  const frame = useCurrentFrame();

  const currentConvIndex =
    conversations.findIndex((c) => frame < c.startFrame + 270) === -1
      ? conversations.length - 1
      : conversations.findIndex((c) => frame < c.startFrame + 270);

  const conv = conversations[Math.min(currentConvIndex, conversations.length - 1)];
  const localFrame = frame - conv.startFrame;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: theme.colors.bg,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "24px 40px",
          borderBottom: `1px solid ${theme.colors.border}`,
          gap: 14,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.accent})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
          }}
        >
          🚌
        </div>
        <div>
          <div
            style={{
              color: theme.colors.text,
              fontSize: 24,
              fontWeight: 700,
              fontFamily: theme.fonts.heading,
            }}
          >
            STM Montevideo
          </div>
          <div
            style={{
              color: theme.colors.accent,
              fontSize: 16,
              fontFamily: theme.fonts.body,
            }}
          >
            MCP Server conectado
          </div>
        </div>

        {/* Pulsing dot */}
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            background: theme.colors.accent,
            marginLeft: 8,
            opacity: interpolate(
              frame % 60,
              [0, 30, 60],
              [1, 0.3, 1],
            ),
          }}
        />
      </div>

      {/* Chat area */}
      <div
        style={{
          flex: 1,
          padding: "40px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <ChatBubble
          role="user"
          text={conv.user}
          startFrame={conv.startFrame + 10}
          typewriter={true}
        />

        <ChatBubble
          role="assistant"
          text={conv.assistant}
          startFrame={conv.startFrame + 60}
          typewriter={true}
        />
      </div>

      {/* Typing indicator for assistant */}
      {localFrame > 30 && localFrame < 60 && (
        <FadeIn startFrame={conv.startFrame + 30} direction="up" distance={10}>
          <div
            style={{
              padding: "0 40px 20px",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.accent})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                marginRight: 8,
              }}
            >
              🚌
            </div>
            {[0, 8, 16].map((delay) => (
              <div
                key={delay}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  background: theme.colors.textMuted,
                  opacity: interpolate(
                    (frame + delay) % 30,
                    [0, 15, 30],
                    [0.3, 1, 0.3],
                  ),
                }}
              />
            ))}
          </div>
        </FadeIn>
      )}
    </div>
  );
};
