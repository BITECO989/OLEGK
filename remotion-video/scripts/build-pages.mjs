// Merges Whisper tokens into words, fixes brand spelling and groups words into caption pages.
import fs from "node:fs";

const tokens = JSON.parse(fs.readFileSync("public/captions.json", "utf8"));
const FIXES = [[/KADAK/g, "Cadac"]];
const MAX_CHARS = 26;

const words = [];
for (const t of tokens) {
  const startsWord = t.text.startsWith(" ") || words.length === 0;
  const isPunct = /^[.,?!]$/.test(t.text.trim());
  if (startsWord && !isPunct) {
    words.push({ text: t.text.trim(), startMs: t.startMs, endMs: t.endMs });
  } else {
    const w = words[words.length - 1];
    w.text += t.text.trim();
    w.endMs = Math.max(w.endMs, t.endMs);
  }
}
for (const w of words) for (const [re, rep] of FIXES) w.text = w.text.replace(re, rep);

// Keep product names on one caption page.
const KEEP_TOGETHER = ["Cadac 2 Cook 3 Pro Stove"];
for (const name of KEEP_TOGETHER) {
  const parts = name.split(" ");
  for (let i = 0; i + parts.length <= words.length; i++) {
    if (parts.every((p, j) => words[i + j].text === p)) {
      const group = words.splice(i, parts.length);
      words.splice(i, 0, { text: name, startMs: group[0].startMs, endMs: group[group.length - 1].endMs });
    }
  }
}

// Split into phrases at punctuation, then cut each phrase into evenly sized chunks.
const phrases = [];
let ph = [];
for (const w of words) {
  ph.push(w);
  if (/[.?!,]$/.test(w.text)) { phrases.push(ph); ph = []; }
}
if (ph.length) phrases.push(ph);

const textLen = (ws) => ws.map((w) => w.text).join(" ").length;
const pages = [];
for (const phrase of phrases) {
  const n = Math.ceil(textLen(phrase) / MAX_CHARS);
  const target = textLen(phrase) / n;
  let cur = [];
  for (const w of phrase) {
    if (cur.length && textLen([...cur, w]) > target + 4 && pages.length < 1e9) {
      pages.push(cur); cur = [];
    }
    cur.push(w);
  }
  // Glue a short tail onto the previous chunk when it still fits.
  const last = pages[pages.length - 1];
  if (last && last[0] && phrase.includes(last[0]) && textLen([...last, ...cur]) <= MAX_CHARS + 4 && cur.length === 1) {
    last.push(...cur);
  } else pages.push(cur);
}
const out = pages.map((ws) => ({ startMs: ws[0].startMs, endMs: ws[ws.length - 1].endMs, words: ws }));
// Each page stays on screen until the next one starts (no flicker between pages).
for (let i = 0; i < out.length - 1; i++) out[i].endMs = out[i + 1].startMs;
out[out.length - 1].endMs += 600;

fs.writeFileSync("src/captions-pages.json", JSON.stringify(out, null, 1));
for (const p of out) console.log((p.startMs / 1000).toFixed(2), (p.endMs / 1000).toFixed(2), p.words.map((w) => w.text).join(" "));
