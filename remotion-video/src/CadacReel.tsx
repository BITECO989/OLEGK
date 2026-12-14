import { loadFont } from "@remotion/google-fonts/Poppins";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  interpolateColors,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import pages from "./captions-pages.json";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});

// Brand colours taken from the KapitanHak logo.
const BRAND_BLUE = "#2C08DD";
const BRAND_DARK = "#20201E";

export const REEL_FPS = 25;
export const REEL_DURATION = 935; // 37.4 s of source footage at 25 fps

// Shared tile look: 50% white, soft blur behind, thin brand-blue frame.
const tileStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.5)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  border: `3px solid ${BRAND_BLUE}`,
  borderRadius: 28,
  boxShadow: "0 10px 30px rgba(20, 10, 80, 0.18)",
};

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const s = (sec: number) => Math.round(sec * REEL_FPS);

/** Smooth enter (slide + fade + slight scale) and exit for a tile. */
const useTileMotion = (from: number, to: number, dir: "left" | "up" = "left") => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - from,
    fps,
    config: { damping: 200 },
    durationInFrames: 18,
  });
  const exit = interpolate(frame, [to - 12, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const visible = frame >= from && frame < to;
  const offset = (1 - enter) * 60 + exit * 40;
  const translate =
    dir === "left"
      ? `translateX(${-offset}px)`
      : `translateY(${(1 - enter) * 50 - exit * 30}px)`;
  return {
    visible,
    style: {
      opacity: enter * (1 - exit),
      transform: `${translate} scale(${0.96 + 0.04 * enter})`,
    } as React.CSSProperties,
  };
};

const CheckIcon: React.FC = () => (
  <svg width="46" height="46" viewBox="0 0 46 46" style={{ flexShrink: 0 }}>
    <circle cx="23" cy="23" r="23" fill={BRAND_BLUE} />
    <path
      d="M13 23.5l6.5 6.5L33 16.5"
      fill="none"
      stroke="white"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CommentIcon: React.FC = () => (
  <svg width="50" height="50" viewBox="0 0 50 50" style={{ flexShrink: 0 }}>
    <circle cx="25" cy="25" r="25" fill={BRAND_BLUE} />
    <path
      d="M14 16h22a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H24l-7 5v-5h-3a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3z"
      fill="white"
    />
  </svg>
);

/** One information tile (title or feature). */
const InfoTile: React.FC<{
  from: number;
  to: number;
  children: React.ReactNode;
  icon?: React.ReactNode;
  title?: boolean;
}> = ({ from, to, children, icon, title }) => {
  const { visible, style } = useTileMotion(from, to);
  if (!visible) return null;
  return (
    <div
      style={{
        ...tileStyle,
        ...style,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: title ? "22px 34px" : "18px 30px 18px 20px",
        alignSelf: "flex-start",
        fontSize: title ? 50 : 40,
        fontWeight: title ? 700 : 600,
        color: BRAND_DARK,
        lineHeight: 1.2,
      }}
    >
      {icon}
      <div>{children}</div>
    </div>
  );
};

const Blue: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: BRAND_BLUE }}>{children}</span>
);

/** Logo in its own tile, top centre, for the whole video. */
const LogoTile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame: frame - 3, fps, config: { damping: 200 }, durationInFrames: 22 });
  const exit = interpolate(frame, [durationInFrames - 10, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 110,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: enter * (1 - exit),
        transform: `translateY(${(1 - enter) * -40}px)`,
      }}
    >
      <div style={{ ...tileStyle, padding: "26px 40px" }}>
        <Img src={staticFile("logo.png")} style={{ width: 440, display: "block" }} />
      </div>
    </div>
  );
};

type Word = { text: string; startMs: number; endMs: number };
type Page = { startMs: number; endMs: number; words: Word[] };

/** Karaoke-style captions in a persistent tile near the bottom. */
const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const allPages = pages as Page[];

  const firstStart = s(allPages[0].startMs / 1000);
  const boxIn = spring({ frame: frame - firstStart, fps, config: { damping: 200 }, durationInFrames: 15 });
  const boxOut = interpolate(frame, [durationInFrames - 10, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pageIndex = allPages.findIndex((p) => ms >= p.startMs && ms < p.endMs);
  const page = pageIndex >= 0 ? allPages[pageIndex] : null;

  const pageStartFrame = page ? (page.startMs / 1000) * fps : 0;
  const textIn = interpolate(frame, [pageStartFrame, pageStartFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const chars = page ? page.words.map((w) => w.text).join(" ").length : 0;
  const fontSize = Math.min(54, Math.floor((54 * 27) / Math.max(chars, 1)));

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1430,
        display: "flex",
        justifyContent: "center",
        opacity: boxIn * (1 - boxOut),
        transform: `translateY(${(1 - boxIn) * 40}px)`,
      }}
    >
      <div
        style={{
          ...tileStyle,
          width: "100%",
          height: 124,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {page ? (
          <div
            style={{
              fontSize,
              fontWeight: 700,
              whiteSpace: "nowrap",
              opacity: textIn,
              transform: `translateY(${(1 - textIn) * 22}px)`,
            }}
          >
            {page.words.map((w, i) => {
              // Only the word being spoken is blue; it hands over to the next word with a short fade.
              const next = page.words[i + 1]?.startMs ?? page.endMs;
              const on = w.startMs;
              const off = Math.max(on + 81, next);
              const active = interpolate(
                ms,
                [on - 40, on + 40, off - 40, off + 40],
                [0, 1, 1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              // Not-yet-spoken words are dimmed and brighten smoothly.
              const spoken = interpolate(ms, [on - 80, on + 20], [0.5, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    marginRight: i < page.words.length - 1 ? "0.32em" : 0,
                    color: interpolateColors(active, [0, 1], [BRAND_DARK, BRAND_BLUE]),
                    opacity: spoken,
                    transform: `scale(${1 + 0.035 * active})`,
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const CadacReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black", fontFamily }}>
      <OffthreadVideo src={staticFile("cadac.mp4")} />

      {/* Soft top/bottom shade so the tiles never look lost on bright footage */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.22) 100%)",
        }}
      />

      <LogoTile />

      {/* Information tiles, timed to the voice-over */}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {/* "Zobaczcie, co oferuje ten zestaw Cadac" → features */}
        <InfoTile from={s(3.4)} to={s(11.8)} title>
          Cadac <Blue>2 Cook 3 Pro Deluxe</Blue>
        </InfoTile>
        <InfoTile from={s(5.3)} to={s(11.8)} icon={<CheckIcon />}>
          Podstawki pod garnki i kawiarkę
        </InfoTile>
        <InfoTile from={s(8.0)} to={s(11.8)} icon={<CheckIcon />}>
          2 wymienne płyty
        </InfoTile>
        <InfoTile from={s(9.1)} to={s(11.8)} icon={<CheckIcon />}>
          Gładka – <Blue>smażenie</Blue>
        </InfoTile>
        <InfoTile from={s(10.3)} to={s(11.8)} icon={<CheckIcon />}>
          Żebrowana – <Blue>grillowanie</Blue>
        </InfoTile>

        {/* Cooking on both sides at once */}
        <InfoTile from={s(12.1)} to={s(16.3)} title>
          Garnek <Blue>+</Blue> płyta jednocześnie
        </InfoTile>

        {/* Which version to choose */}
        <InfoTile from={s(16.4)} to={s(31.4)} title>
          Który zestaw <Blue>wybrać?</Blue>
        </InfoTile>
        <InfoTile from={s(22.8)} to={s(31.4)} icon={<CheckIcon />}>
          <div style={{ fontWeight: 700 }}>2 Cook 3 Pro Stove</div>
          <div style={{ fontSize: 34, fontWeight: 500 }}>gotowanie w garnkach</div>
        </InfoTile>
        <InfoTile from={s(26.0)} to={s(31.4)} icon={<CheckIcon />}>
          <div style={{ fontWeight: 700 }}>
            <Blue>2 Cook 3 Pro Deluxe</Blue>
          </div>
          <div style={{ fontSize: 34, fontWeight: 500 }}>+ smażenie i grillowanie</div>
        </InfoTile>

        {/* Call to action */}
        <InfoTile from={s(33.8)} to={REEL_DURATION} icon={<CommentIcon />} title>
          Napisz w <Blue>komentarzu</Blue>
        </InfoTile>
      </div>

      <Captions />
    </AbsoluteFill>
  );
};
