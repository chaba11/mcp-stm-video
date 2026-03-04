import React from "react";
import { theme } from "../theme";
import { ToolCard } from "../components/ToolCard";
import { FadeIn } from "../components/FadeIn";

const tools = [
  {
    icon: "🔍",
    name: "buscar_parada",
    description: "Encontrá paradas por nombre, intersección o coordenadas",
  },
  {
    icon: "⏰",
    name: "proximos_buses",
    description: "Horarios en tiempo real del próximo ómnibus",
  },
  {
    icon: "🗺️",
    name: "recorrido_linea",
    description: "Recorrido completo de cualquier línea",
  },
  {
    icon: "📍",
    name: "ubicacion_bus",
    description: "Ubicación GPS del ómnibus en tiempo real",
  },
  {
    icon: "🧭",
    name: "como_llegar",
    description: "Ruta óptima entre dos puntos de la ciudad",
  },
];

export const FeaturesScene: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: theme.colors.bg,
        display: "flex",
        flexDirection: "column",
        padding: "60px 50px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Section title */}
      <FadeIn startFrame={0} direction="up">
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            fontFamily: theme.fonts.heading,
            color: theme.colors.text,
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          5 herramientas{" "}
          <span style={{ color: theme.colors.primary }}>MCP</span>
        </div>
        <div
          style={{
            fontSize: 22,
            color: theme.colors.textMuted,
            fontFamily: theme.fonts.body,
            marginBottom: 40,
            textAlign: "center",
          }}
        >
          Todo el transporte de Montevideo, accesible desde cualquier LLM
        </div>
      </FadeIn>

      {/* Tool cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {tools.map((tool, i) => (
          <ToolCard
            key={tool.name}
            icon={tool.icon}
            name={tool.name}
            description={tool.description}
            startFrame={15}
            index={i}
          />
        ))}
      </div>
    </div>
  );
};
