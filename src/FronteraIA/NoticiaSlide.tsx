import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface Props {
  titulo: string;
  texto: string;
  index: number;
  total: number;
}

const CircuitBg: React.FC<{ seed: number }> = ({ seed }) => {
  // Generamos posiciones pseudoaleatorias basadas en seed
  const nodes = Array.from({ length: 8 }, (_, i) => ({
    x: ((seed * 137 + i * 233) % 1720) + 100,
    y: ((seed * 97 + i * 173) % 880) + 100,
  }));

  return (
    <svg
      style={{ position: "absolute", inset: 0, opacity: 0.15 }}
      width="1920"
      height="1080"
    >
      {nodes.map((n, i) =>
        i < nodes.length - 1 ? (
          <line
            key={i}
            x1={n.x}
            y1={n.y}
            x2={nodes[i + 1].x}
            y2={nodes[i + 1].y}
            stroke="#00e5ff"
            strokeWidth={1}
            strokeDasharray="8 16"
          />
        ) : null
      )}
      {nodes.map((n, i) => (
        <circle key={`c${i}`} cx={n.x} cy={n.y} r={3} fill="#00e5ff" />
      ))}
    </svg>
  );
};

const ProgressBar: React.FC<{ index: number; total: number }> = ({
  index,
  total,
}) => (
  <div
    style={{
      position: "absolute",
      bottom: 48,
      left: 120,
      right: 120,
      height: 3,
      background: "rgba(255,255,255,0.1)",
      borderRadius: 2,
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${((index + 1) / total) * 100}%`,
        background: "linear-gradient(90deg, #7c3aed, #00e5ff)",
        borderRadius: 2,
        boxShadow: "0 0 8px rgba(0,229,255,0.6)",
      }}
    />
  </div>
);

const NoticiaBadge: React.FC<{ index: number }> = ({ index }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "rgba(0,229,255,0.1)",
      border: "1px solid rgba(0,229,255,0.4)",
      borderRadius: 4,
      padding: "6px 16px",
      marginBottom: 32,
    }}
  >
    <div
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "#00e5ff",
        boxShadow: "0 0 8px #00e5ff",
      }}
    />
    <span
      style={{
        fontFamily: "'Exo 2', 'Arial', sans-serif",
        fontSize: 18,
        fontWeight: 600,
        color: "#00e5ff",
        letterSpacing: 3,
        textTransform: "uppercase",
      }}
    >
      Noticia {String(index + 1).padStart(2, "0")}
    </span>
  </div>
);

export const NoticiaSlide: React.FC<Props> = ({
  titulo,
  texto,
  index,
  total,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Entrada del contenido
  const contentSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
    from: 0,
    to: 1,
  });

  const slideY = interpolate(contentSpring, [0, 1], [60, 0]);
  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Fade out al final
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // Línea de acento animada
  const lineWidth = interpolate(frame, [10, 50], [0, 180], {
    extrapolateRight: "clamp",
  });

  // Glow pulsante
  const pulse = Math.sin(frame / 20) * 0.3 + 0.7;

  // Color de acento alternado por noticia
  const accentColor = index % 2 === 0 ? "#00e5ff" : "#a855f7";
  const accentGlow = index % 2 === 0
    ? "rgba(0,229,255,0.4)"
    : "rgba(168,85,247,0.4)";

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at ${index % 2 === 0 ? "20%" : "80%"} 50%, #1e0d45 0%, #0d0620 60%)`,
        opacity: fadeOut,
      }}
    >
      {/* Fondo circuitos */}
      <CircuitBg seed={index * 7 + 3} />

      {/* Barra lateral izquierda */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 6,
          background: `linear-gradient(180deg, transparent, ${accentColor}, transparent)`,
          boxShadow: `0 0 20px ${accentGlow}`,
          opacity: pulse,
        }}
      />

      {/* Glow de fondo */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: index % 2 === 0 ? "15%" : "85%",
          transform: "translate(-50%, -50%)",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentGlow} 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />

      {/* Contenido principal */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 160px",
          opacity,
          transform: `translateY(${slideY}px)`,
        }}
      >
        {/* Badge */}
        <NoticiaBadge index={index} />

        {/* Título */}
        <div
          style={{
            fontFamily: "'Orbitron', 'Arial Black', sans-serif",
            fontSize: 58,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.15,
            letterSpacing: 1,
            marginBottom: 24,
            maxWidth: 1400,
            textShadow: `0 0 40px ${accentGlow}`,
          }}
        >
          {titulo}
        </div>

        {/* Línea decorativa bajo título */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            background: `linear-gradient(90deg, ${accentColor}, transparent)`,
            boxShadow: `0 0 10px ${accentGlow}`,
            marginBottom: 36,
          }}
        />

        {/* Texto de la noticia */}
        <div
          style={{
            fontFamily: "'Exo 2', 'Arial', sans-serif",
            fontSize: 34,
            fontWeight: 400,
            color: "rgba(255,255,255,0.85)",
            lineHeight: 1.6,
            maxWidth: 1300,
          }}
        >
          {texto}
        </div>
      </AbsoluteFill>

      {/* Número de noticia esquina superior derecha */}
      <div
        style={{
          position: "absolute",
          top: 48,
          right: 80,
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 120,
          fontWeight: 900,
          color: accentColor,
          opacity: 0.06,
          lineHeight: 1,
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Logo pequeño esquina superior izquierda */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 60,
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 18,
          fontWeight: 700,
          color: "#00e5ff",
          letterSpacing: 3,
          opacity: 0.7,
          textTransform: "uppercase",
        }}
      >
        FRONTERA IA
      </div>

      {/* Barra de progreso */}
      <ProgressBar index={index} total={total} />
    </AbsoluteFill>
  );
};
