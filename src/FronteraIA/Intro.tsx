import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Partículas de circuito animadas en SVG
const CircuitLines: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg
    style={{ position: "absolute", inset: 0, opacity }}
    width="1920"
    height="1080"
    viewBox="0 0 1920 1080"
  >
    {/* Líneas horizontales */}
    {[120, 240, 380, 520, 680, 800, 920, 1040].map((y, i) => (
      <line
        key={`h${i}`}
        x1={0}
        y1={y}
        x2={1920}
        y2={y}
        stroke="#7c3aed"
        strokeWidth={0.5}
        strokeOpacity={0.3}
        strokeDasharray="20 40"
      />
    ))}
    {/* Líneas verticales */}
    {[160, 380, 600, 820, 1040, 1260, 1480, 1700].map((x, i) => (
      <line
        key={`v${i}`}
        x1={x}
        y1={0}
        x2={x}
        y2={1080}
        stroke="#7c3aed"
        strokeWidth={0.5}
        strokeOpacity={0.3}
        strokeDasharray="15 30"
      />
    ))}
    {/* Nodos */}
    {[
      [160, 240], [380, 520], [600, 380], [820, 680],
      [1040, 240], [1260, 520], [1480, 800], [1700, 380],
      [380, 800], [1040, 920], [1480, 120],
    ].map(([cx, cy], i) => (
      <circle
        key={`n${i}`}
        cx={cx}
        cy={cy}
        r={4}
        fill="#00e5ff"
        fillOpacity={0.4}
      />
    ))}
  </svg>
);

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Logo scale spring
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
    from: 0.3,
    to: 1,
  });

  // Logo opacity
  const logoOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Texto opacity
  const textoOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Texto Y slide up
  const textoY = interpolate(frame, [20, 40], [30, 0], {
    extrapolateRight: "clamp",
  });

  // Glow pulse
  const glow = interpolate(
    frame,
    [0, 30, 60, 90],
    [0, 1, 0.6, 1],
    { extrapolateRight: "clamp" }
  );

  // Fade out al final
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    { extrapolateRight: "clamp" }
  );

  // Circuit opacity
  const circuitOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at center, #2d1b69 0%, #0d0620 70%)",
        opacity: fadeOut,
      }}
    >
      {/* Fondo de circuitos */}
      <CircuitLines opacity={circuitOpacity * 0.6} />

      {/* Glow de fondo central */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0,229,255,${0.08 * glow}) 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Contenedor central */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
        }}
      >
        {/* Logo */}
        <div
          style={{
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
            filter: `drop-shadow(0 0 ${30 * glow}px rgba(0,229,255,0.8))`,
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{ width: 280, height: 280, objectFit: "contain" }}
          />
        </div>

        {/* Texto */}
        <div
          style={{
            opacity: textoOpacity,
            transform: `translateY(${textoY}px)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Orbitron', 'Arial Black', sans-serif",
              fontSize: 72,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: 6,
              textTransform: "uppercase",
              textShadow: `0 0 30px rgba(0,229,255,${0.6 * glow})`,
            }}
          >
            FRONTERA IA
          </div>
          <div
            style={{
              fontFamily: "'Exo 2', 'Arial', sans-serif",
              fontSize: 28,
              fontWeight: 400,
              color: "#00e5ff",
              letterSpacing: 10,
              textTransform: "uppercase",
              marginTop: 8,
              opacity: 0.9,
            }}
          >
            NOTICIAS DE IA
          </div>
        </div>

        {/* Línea decorativa */}
        <div
          style={{
            opacity: textoOpacity,
            width: interpolate(frame, [20, 60], [0, 400], {
              extrapolateRight: "clamp",
            }),
            height: 2,
            background: "linear-gradient(90deg, transparent, #00e5ff, transparent)",
            boxShadow: "0 0 10px rgba(0,229,255,0.8)",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
