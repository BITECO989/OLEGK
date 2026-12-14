import { zColor } from "@remotion/zod-types";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";

// Everything in this schema can be edited live in Remotion Studio (right panel).
export const productPromoSchema = z.object({
  brand: z.string(),
  headline: z.string(),
  subheadline: z.string(),
  benefits: z.array(z.string()).max(4),
  price: z.string(),
  cta: z.string(),
  accentColor: zColor(),
  backgroundColor: zColor(),
});

export type ProductPromoProps = z.infer<typeof productPromoSchema>;

export const productPromoDefaults: ProductPromoProps = {
  brand: "kapitanhak.pl",
  headline: "Hak holowniczy\ndo Twojego auta",
  subheadline: "Dobierz model w kilka minut",
  benefits: [
    "Szybka wysyłka",
    "Gwarancja producenta",
    "Pomoc w doborze",
  ],
  price: "od 499 zł",
  cta: "Zamów na kapitanhak.pl",
  accentColor: "#F5B700",
  backgroundColor: "#0E1A2B",
};

// Scene timing (30 fps): 0–3 s hook, 3–7 s benefits, 7–10 s price + CTA.
export const FPS = 30;
const HOOK = { from: 0, duration: 3 * FPS };
const BENEFITS = { from: 3 * FPS, duration: 4 * FPS };
const OFFER = { from: 7 * FPS, duration: 3 * FPS };
export const PROMO_DURATION = OFFER.from + OFFER.duration;

const FONT =
  "Inter, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

// Fades a scene out over its last 8 frames.
const useSceneExit = (duration: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [duration - 8, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

const Hook: React.FC<{
  headline: string;
  subheadline: string;
  accent: string;
}> = ({ headline, subheadline, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useSceneExit(HOOK.duration);

  const lines = headline.split("\n");
  const barWidth = interpolate(frame, [10, 30], [0, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", padding: 90, opacity: exit }}
    >
      {lines.map((line, i) => {
        const s = spring({ frame: frame - i * 6, fps, config: { damping: 200 } });
        return (
          <div
            key={i}
            style={{
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 1.05,
              color: "white",
              transform: `translateY(${(1 - s) * 80}px)`,
              opacity: s,
            }}
          >
            {line}
          </div>
        );
      })}
      <div
        style={{
          height: 14,
          width: barWidth,
          background: accent,
          borderRadius: 7,
          margin: "48px 0",
        }}
      />
      <div style={{ fontSize: 56, color: "#C9D3E0", opacity: subOpacity }}>
        {subheadline}
      </div>
    </AbsoluteFill>
  );
};

const Benefits: React.FC<{ benefits: string[]; accent: string }> = ({
  benefits,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useSceneExit(BENEFITS.duration);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: 90,
        gap: 56,
        opacity: exit,
      }}
    >
      {benefits.map((benefit, i) => {
        const s = spring({
          frame: frame - i * 15,
          fps,
          config: { damping: 14, stiffness: 120 },
        });
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 40,
              transform: `translateX(${(1 - s) * -600}px)`,
              opacity: Math.min(1, s * 1.5),
            }}
          >
            <div
              style={{
                width: 110,
                height: 110,
                flexShrink: 0,
                borderRadius: 55,
                background: accent,
                color: "#0E1A2B",
                fontSize: 70,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✓
            </div>
            <div style={{ fontSize: 76, fontWeight: 800, color: "white" }}>
              {benefit}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Offer: React.FC<{
  price: string;
  cta: string;
  accent: string;
}> = ({ price, cta, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 10, stiffness: 140 } });
  const ctaIn = spring({ frame: frame - 15, fps, config: { damping: 200 } });
  // Gentle pulse on the CTA button once it is in.
  const pulse = 1 + 0.04 * Math.sin(Math.max(0, frame - 30) / 5);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 90,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 60, color: "#C9D3E0", marginBottom: 20 }}>
        Cena
      </div>
      <div
        style={{
          fontSize: 160,
          fontWeight: 900,
          color: accent,
          transform: `scale(${pop})`,
          lineHeight: 1,
        }}
      >
        {price}
      </div>
      <div
        style={{
          marginTop: 110,
          padding: "44px 70px",
          borderRadius: 999,
          background: accent,
          color: "#0E1A2B",
          fontSize: 50,
          fontWeight: 900,
          whiteSpace: "nowrap",
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 60}px) scale(${pulse})`,
        }}
      >
        {cta}
      </div>
    </AbsoluteFill>
  );
};

export const ProductPromo: React.FC<ProductPromoProps> = (props) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Slow background drift for the whole video so it never looks static.
  const drift = interpolate(frame, [0, durationInFrames], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        background: `radial-gradient(circle at ${30 + drift * 40}% ${
          20 + drift * 30
        }%, ${props.accentColor}33 0%, ${props.backgroundColor} 55%)`,
        backgroundColor: props.backgroundColor,
      }}
    >
      {/* Brand tag, visible the whole time */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 90,
          fontSize: 40,
          fontWeight: 700,
          color: props.accentColor,
          letterSpacing: 3,
        }}
      >
        {props.brand}
      </div>

      <Sequence from={HOOK.from} durationInFrames={HOOK.duration}>
        <Hook
          headline={props.headline}
          subheadline={props.subheadline}
          accent={props.accentColor}
        />
      </Sequence>
      <Sequence from={BENEFITS.from} durationInFrames={BENEFITS.duration}>
        <Benefits benefits={props.benefits} accent={props.accentColor} />
      </Sequence>
      <Sequence from={OFFER.from} durationInFrames={OFFER.duration}>
        <Offer
          price={props.price}
          cta={props.cta}
          accent={props.accentColor}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
