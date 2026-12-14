import { Composition } from "remotion";
import { CadacReel, REEL_DURATION, REEL_FPS } from "./CadacReel";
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
      {/* Edited trade-fair reel: Cadac 2 Cook 3 Pro Deluxe */}
      <Composition
        id="CadacReel"
        component={CadacReel}
        durationInFrames={REEL_DURATION}
        fps={REEL_FPS}
        width={1080}
        height={1920}
      />
      {/* Vertical 9:16 template for Reels / TikTok / Shorts */}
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
