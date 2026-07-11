import fs from "fs";
import path from "path";
import sharp from "sharp";

const SOURCE_DIR = path.resolve("public/images/support-source");
const OUTPUT_DIR = path.resolve("public/images/support");
const WEBP_QUALITY = 82;

/** @type {Array<{ input: string; output: string; extract: { left: number; top: number; width: number; height: number }; resize?: { width: number; height: number } }>} */
const IMAGES = [
  {
    input: "01-dog-wheelchair.png",
    output: "alishahroz-support-community-dog.webp",
    // Remove distracting left foreground figure; centre on wheelchair + dog interaction
    extract: { left: 200, top: 20, width: 780, height: 520 },
    resize: { width: 800, height: 533 },
  },
  {
    input: "02-venue-wide.png",
    output: "alishahroz-support-presentation-venue.webp",
    // Tighten on screen, audience and service dog; trim floor/ceiling
    extract: { left: 60, top: 50, width: 900, height: 470 },
    resize: { width: 900, height: 470 },
  },
  {
    input: "03-presenter.png",
    output: "alishahroz-support-presenter-demo.webp",
    // Focus presenter, screen and demo table; trim left crowd
    extract: { left: 140, top: 0, width: 860, height: 576 },
    resize: { width: 860, height: 576 },
  },
  {
    input: "04-crowd.png",
    output: "alishahroz-support-audience-event.webp",
    // Crop bar left and empty wall right; centre on audience + screen
    extract: { left: 110, top: 35, width: 800, height: 500 },
    resize: { width: 800, height: 500 },
  },
];

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function processImage({ input, output, extract, resize }) {
  const inputPath = path.join(SOURCE_DIR, input);
  const outputPath = path.join(OUTPUT_DIR, output);

  if (!fs.existsSync(inputPath)) {
    console.warn(`SKIP (missing): ${input}`);
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const inputStat = fs.statSync(inputPath);

  let pipeline = sharp(inputPath)
    .extract(extract)
    .resize(resize.width, resize.height, { fit: "cover", position: "centre" })
    .sharpen({ sigma: 1.1, m1: 0.8, m2: 0.4 })
    .normalize()
    .webp({ quality: WEBP_QUALITY, effort: 6 });

  await pipeline.toFile(outputPath);

  const outputStat = fs.statSync(outputPath);
  const saved = inputStat.size - outputStat.size;
  const pct = ((saved / inputStat.size) * 100).toFixed(1);

  console.log(
    `✓ ${input} → support/${output} (${formatBytes(inputStat.size)} → ${formatBytes(outputStat.size)}, -${pct}%)`,
  );
}

async function main() {
  for (const image of IMAGES) {
    await processImage(image);
  }
  console.log("\nDone. Support gallery images written to public/images/support/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
