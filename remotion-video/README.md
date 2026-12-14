# Remotion video – ProductPromo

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
