import {
  AbsoluteFill,
  Audio,
  Series,
  useVideoConfig,
  staticFile,
} from "remotion";
import { z } from "zod";
import { Intro } from "./Intro";
import { NoticiaSlide } from "./NoticiaSlide";
import { Outro } from "./Outro";

export const GuionBlockSchema = z.object({
  titulo: z.string(),
  texto: z.string(),
  keywords: z.string(),
  duracionSegundos: z.number(),
});

export const FronteraIAVideoSchema = z.object({
  audioUrl: z.string(),
  guionBlocks: z.array(GuionBlockSchema),
  duracionTotalSegundos: z.number(),
});

type Props = z.infer<typeof FronteraIAVideoSchema>;

const INTRO_DURACION = 3; // segundos
const OUTRO_DURACION = 4; // segundos

export const FronteraIAVideo: React.FC<Props> = ({
  audioUrl,
  guionBlocks,
  duracionTotalSegundos,
}) => {
  const { fps } = useVideoConfig();

  const introFrames = INTRO_DURACION * fps;
  const outroFrames = OUTRO_DURACION * fps;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0620" }}>
      {/* Audio principal */}
      {audioUrl && (
        <Audio src={audioUrl} startFrom={0} />
      )}

      <Series>
        {/* INTRO */}
        <Series.Sequence durationInFrames={introFrames}>
          <Intro />
        </Series.Sequence>

        {/* NOTICIAS */}
        {guionBlocks.map((block, i) => {
          const frames = Math.round(block.duracionSegundos * fps);
          return (
            <Series.Sequence key={i} durationInFrames={frames}>
              <NoticiaSlide
                titulo={block.titulo}
                texto={block.texto}
                index={i}
                total={guionBlocks.length}
              />
            </Series.Sequence>
          );
        })}

        {/* OUTRO */}
        <Series.Sequence durationInFrames={outroFrames}>
          <Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
