# Remotion videos

## CadacReel – edited trade-fair reel (Cadac 2 Cook 3 Pro Deluxe)

Source footage + KapitanHak logo, karaoke captions and info tiles
(50% white, thin brand-blue #2C08DD frame).

The source video is not in Git (too large). To rebuild:

```bash
# 1. Put a 1080x1920 copy of the footage at public/cadac.mp4
ffmpeg -i Cloude.mp4 -vf scale=1080:1920:flags=lanczos -c:v libx264 -crf 14 -c:a aac -b:a 192k public/cadac.mp4
# 2. (Only if the voice-over changes) transcribe and rebuild caption pages
ffmpeg -i public/cadac.mp4 -ar 16000 -ac 1 -c:a pcm_s16le public/video.wav
node scripts/transcribe.mjs && node scripts/build-pages.mjs
# 3. Render
npx remotion render CadacReel out/CadacReel.mp4 --crf=18
```

Caption text lives in `src/captions-pages.json` – fix typos there directly.
Tile texts and timings are in `src/CadacReel.tsx`.

## ProductPromo – template

10-second vertical (1080×1920, 30 fps) product promo for Reels / TikTok / Shorts.

## Run locally

```bash
npm install
npm run dev          # opens Remotion Studio at http://localhost:3000
```

In Studio, pick **ProductPromo** and edit brand, headline, benefits, price, CTA
and colors in the right-hand **Props** panel – the preview updates live.

## Render

```bash
npx remotion render ProductPromo out/ProductPromo.mp4
```

Render with different text without touching code:

```bash
npx remotion render ProductPromo out/promo.mp4 --props='{"price":"od 399 zł"}'
```

## Files

- `src/ProductPromo.tsx` – the video (3 scenes: hook 0–3 s, benefits 3–7 s, price + CTA 7–10 s)
- `src/Root.tsx` – registers the composition (size, fps, duration, default props)

Note: Remotion is free for teams of up to 3 people; larger companies need a license.
