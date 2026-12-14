import { Composition } from "remotion";
import {
  FPS,
  PROMO_DURATION,
  ProductPromo,
  productPromoDefaults,
  productPromoSchema,
} from "./ProductPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Vertical 9:16 for Reels / TikTok / Shorts */}
      <Composition
        id="ProductPromo"
        component={ProductPromo}
        durationInFrames={PROMO_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        schema={productPromoSchema}
        defaultProps={productPromoDefaults}
      />
    </>
  );
};
