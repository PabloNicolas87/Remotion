import { Composition } from "remotion";
import { FronteraIAVideo, FronteraIAVideoSchema } from "./FronteraIA/Video";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FronteraIA"
        component={FronteraIAVideo}
        durationInFrames={30 * 60 * 7} // 7 minutos máximo, se ajusta dinámicamente
        fps={30}
        width={1920}
        height={1080}
        schema={FronteraIAVideoSchema}
        defaultProps={{
          audioUrl: "",
          guionBlocks: [
            {
              titulo: "OpenAI lanza GPT-5.5 Instant",
              texto: "OpenAI lanzó GPT-5.5 Instant. Es más rápido y ahora es el modelo por defecto en ChatGPT.",
              keywords: "OpenAI ChatGPT",
              duracionSegundos: 30,
            },
          ],
          duracionTotalSegundos: 30,
        }}
      />
    </>
  );
};
