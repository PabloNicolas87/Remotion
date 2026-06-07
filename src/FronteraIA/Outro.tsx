import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
    from: 0.5,
    to: 1,
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textoOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const pulse = Math.sin(frame / 15) * 0.3 + 0.7;

  const lineWidth = interpolate(frame, [30, 70], [0, 500], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at center, #2d1b69 0%, #0d0620 70%)",
        opacity,
      }}
    >
      {/* Circuitos de fondo */}
      <svg
        style={{ position: "absolute", inset: 0, opacity: 0.15 }}
        width="1920"
        height="1080"
      >
        {[200, 540, 880].map((y, i) => (
          <line
            key={i}
            x1={0} y1={y} x2={1920} y2={y}
            stroke="#00e5ff" strokeWidth={0.8} strokeDasharray="20 40"
          />
        ))}
        {[320, 960, 1600].map((x, i) => (
          <line
            key={`v${i}`}
            x1={x} y1={0} x2={x} y2={1080}
            stroke="#7c3aed" strokeWidth={0.8} strokeDasharray="15 30"
          />
        ))}
      </svg>

      {/* Glow central */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0,229,255,${0.06 * pulse}) 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        {/* Logo */}
        <div
          style={{
            transform: `scale(${logoScale})`,
            filter: `drop-shadow(0 0 ${20 * pulse}px rgba(0,229,255,0.7))`,
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{ width: 200, height: 200, objectFit: "contain" }}
          />
        </div>

        {/* Nombre canal */}
        <div
          style={{
            opacity: textoOpacity,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Orbitron', 'Arial Black', sans-serif",
              fontSize: 64,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: 6,
              textTransform: "uppercase",
              textShadow: `0 0 30px rgba(0,229,255,${0.5 * pulse})`,
            }}
          >
            FRONTERA IA
          </div>

          {/* Línea */}
          <div
            style={{
              width: lineWidth,
              height: 2,
              background: "linear-gradient(90deg, transparent, #00e5ff, transparent)",
              boxShadow: "0 0 10px rgba(0,229,255,0.8)",
              margin: "16px auto",
            }}
          />

          {/* CTA */}
          <div
            style={{
              fontFamily: "'Exo 2', 'Arial', sans-serif",
              fontSize: 26,
              fontWeight: 400,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Suscribite para no perderte nada
          </div>
        </div>

        {/* Íconos decorativos */}
        <div
          style={{
            opacity: textoOpacity,
            display: "flex",
            gap: 16,
            marginTop: 8,
          }}
        >
          {["▶", "◆", "▶"].map((s, i) => (
            <span
              key={i}
              style={{
                color: i === 1 ? "#00e5ff" : "rgba(255,255,255,0.3)",
                fontSize: i === 1 ? 20 : 12,
                filter: i === 1 ? "drop-shadow(0 0 6px #00e5ff)" : "none",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
