// Transcribes public/video.wav (16 kHz mono) to public/captions.json with word timings.
import path from "node:path";
import fs from "node:fs";
import {
  installWhisperCpp,
  downloadWhisperModel,
  transcribe,
  toCaptions,
} from "@remotion/install-whisper-cpp";

const whisperPath = path.join(process.cwd(), "whisper.cpp");
const model = process.env.WHISPER_MODEL ?? "medium";
await installWhisperCpp({ to: whisperPath, version: "1.5.5" });
await downloadWhisperModel({ model, folder: whisperPath });
const output = await transcribe({
  model,
  whisperPath,
  whisperCppVersion: "1.5.5",
  inputPath: path.join(process.cwd(), "public/video.wav"),
  language: "pl",
  tokenLevelTimestamps: true,
});
const { captions } = toCaptions({ whisperCppOutput: output });
fs.writeFileSync("public/captions.json", JSON.stringify(captions, null, 2));
console.log(captions.map((c) => c.text).join(""));
