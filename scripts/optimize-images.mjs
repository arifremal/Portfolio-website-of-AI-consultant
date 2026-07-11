import fs from "fs";
import path from "path";
import sharp from "sharp";

const IMAGES_DIR = path.resolve("public/images");
const WEBP_QUALITY = 82;

/** @type {Record<string, string>} old relative path (from images/) -> new filename */
const RENAME_MAP = {
  "hero-image-tnnFlI9K.png": "alishahroz-global-ai-hero.webp",
  "hero-bg-5AyKMjqt.jpg": "alishahroz-hero-background.webp",
  "ali-shahroz-founder-home-qPjhvZ8C.png": "alishahroz-founder-home-portrait.webp",
  "ali-shahroz-founder-about-CZfS5TVm.png": "alishahroz-founder-about-portrait.webp",
  "ali-shahroz-founder-about-alt-MSXhOjy_.png": "alishahroz-founder-about-alt.webp",
  "ali-shahroz-profile-team-DSC-0132.png": "alishahroz-profile-team-photo.webp",
  "freepik__confident-south-asian-ai-entrepreneur-in-a-modern-__44830-DhHikgFo.png":
    "alishahroz-ai-entrepreneur-concept.webp",
  "freepik__futuristic-ai-world-map-featuring-radiant-neural-n__44831-CgRDnP4k.png":
    "alishahroz-global-ai-world-map.webp",
  "freepik__large-corporate-boardroom-with-executives-analyzin__44841-DVxat0ZW.png":
    "alishahroz-private-ai-boardroom.webp",
  "freepik__large-corporate-boardroom-with-executives-reviewin__44840-BvG9aou8.png":
    "alishahroz-corporate-boardroom-review.webp",
  "sales-meeting-enterprise-ai-team-ol9eiGcx.webp": "alishahroz-enterprise-ai-sales-meeting.webp",
  "business-ai-analytics-presentation-Cn5j4W2S.webp": "alishahroz-business-ai-analytics.webp",
  "ai-execution-human-oversight.png": "alishahroz-ai-human-oversight.webp",
  "construction-industry-ai-case-study-DfZ6dwvv.png": "alishahroz-construction-ai-case-study.webp",
  "enterprise-ai-secure-architecture-v981s89v.png": "alishahroz-enterprise-ai-architecture.webp",
  "ability-enabled-partner-logo-C9ZY1aqM.jpg": "alishahroz-ability-enabled-partner-logo.webp",
  "ability-heroes-logo.png": "alishahroz-ability-heroes-logo.webp",
  "adam_image-CPIVTdJj.webp": "alishahroz-ability-enabled-adam-portrait.webp",
  "9f1b3cc7a89f92825b2850ba1f57b33f-B26E66X2.jpg": "alishahroz-partner-logo-global-ai.webp",
  "b9b60eb215193ce939ca6721601a846b-BSwt2tKy.jpg": "alishahroz-partner-logo-perfect-web.webp",
  "gallery-partnership-formal-group.png": "alishahroz-gallery-partnership-formal-group.webp",
  "sales-ai-agents.png": "alishahroz-sales-ai-agents.webp",
  "operations-ai-agents.png": "alishahroz-operations-ai-agents.webp",
  "finance-ai-agents.png": "alishahroz-finance-ai-agents.webp",
  "outcomes-hero.png": "alishahroz-outcomes-hero.webp",
  "favicon.png": "alishahroz-favicon.png",
  "og-image.png": "alishahroz-og-image.jpg",
  "gallery-1.jpeg": "alishahroz-gallery-event-01.webp",
  "gallery-2.jpeg": "alishahroz-gallery-event-02.webp",
  "gallery-3.jpeg": "alishahroz-gallery-event-03.webp",
  "gallery-4.jpeg": "alishahroz-gallery-event-04.webp",
  "gallery-5.jpeg": "alishahroz-gallery-event-05.webp",
  "gallery-6.jpeg": "alishahroz-gallery-event-06.webp",
  "gallery-7.jpeg": "alishahroz-gallery-event-07.webp",
  "gallery-8.jpeg": "alishahroz-gallery-event-08.webp",
  "gallery-9.jpeg": "alishahroz-gallery-event-09.webp",
  "gallery-10.jpeg": "alishahroz-gallery-event-10.webp",
  "gallery-11.jpeg": "alishahroz-gallery-event-11.webp",
  "gallery-12.jpeg": "alishahroz-gallery-event-12.webp",
  "gallery-13.jpeg": "alishahroz-gallery-event-13.webp",
  "gallery-14.jpeg": "alishahroz-gallery-event-14.webp",
  "gallery-15.jpeg": "alishahroz-gallery-event-15.webp",
  "process/process-step-01.png": "process/alishahroz-ai-process-discovery.webp",
  "process/process-step-02.png": "process/alishahroz-ai-process-design.webp",
  "process/process-step-03.png": "process/alishahroz-ai-process-deploy.webp",
  "process/process-step-04.png": "process/alishahroz-ai-process-scale.webp",
  "sectors/sector-construction.png": "sectors/alishahroz-ai-sector-construction.webp",
  "sectors/sector-finance.png": "sectors/alishahroz-ai-sector-finance.webp",
  "sectors/sector-healthcare.png": "sectors/alishahroz-ai-sector-healthcare.webp",
  "sectors/sector-education.png": "sectors/alishahroz-ai-sector-education.webp",
  "sectors/sector-government.png": "sectors/alishahroz-ai-sector-government.webp",
  "sectors/sector-professional-services.png": "sectors/alishahroz-ai-sector-professional-services.webp",
  "vision/vision-leadership-team.jpg": "vision/alishahroz-vision-leadership-team.webp",
  "vision/vision-celebration-event.webp": "vision/alishahroz-vision-celebration-event.webp",
  "vision/vision-team-gathering.webp": "vision/alishahroz-vision-team-gathering.webp",
  "vision/vision-team-event.webp": "vision/alishahroz-vision-team-event.webp",
  "vision/vision-advisory-team.webp": "vision/alishahroz-vision-advisory-team.webp",
};

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function convertFile(oldRel, newRel) {
  const inputPath = path.join(IMAGES_DIR, oldRel);
  const outputPath = path.join(IMAGES_DIR, newRel);

  if (!fs.existsSync(inputPath)) {
    console.warn(`SKIP (missing): ${oldRel}`);
    return null;
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const inputStat = fs.statSync(inputPath);
  const ext = path.extname(newRel).toLowerCase();

  if (ext === ".webp") {
    await sharp(inputPath)
      .webp({ quality: WEBP_QUALITY, effort: 6 })
      .toFile(outputPath);
  } else if (ext === ".jpg" || ext === ".jpeg") {
    await sharp(inputPath)
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(outputPath);
  } else if (ext === ".png") {
    if (newRel.includes("favicon")) {
      await sharp(inputPath).resize(192, 192, { fit: "cover" }).png({ compressionLevel: 9 }).toFile(outputPath);
    } else {
      await sharp(inputPath).png({ compressionLevel: 9 }).toFile(outputPath);
    }
  }

  const outputStat = fs.statSync(outputPath);
  const saved = inputStat.size - outputStat.size;
  const pct = ((saved / inputStat.size) * 100).toFixed(1);

  return {
    oldRel,
    newRel,
    before: inputStat.size,
    after: outputStat.size,
    saved,
    pct,
  };
}

async function main() {
  const results = [];
  let totalBefore = 0;
  let totalAfter = 0;

  for (const [oldRel, newRel] of Object.entries(RENAME_MAP)) {
    if (oldRel === newRel) continue;
    const result = await convertFile(oldRel, newRel);
    if (result) {
      results.push(result);
      totalBefore += result.before;
      totalAfter += result.after;
      console.log(
        `✓ ${oldRel}\n  → ${newRel}  (${formatBytes(result.before)} → ${formatBytes(result.after)}, -${result.pct}%)`,
      );
    }
  }

  // OG image from founder portrait if og-image.png missing
  const ogSource = path.join(IMAGES_DIR, "ali-shahroz-founder-about-CZfS5TVm.png");
  const ogDest = path.join(IMAGES_DIR, "alishahroz-og-image.jpg");
  if (!fs.existsSync(ogDest) && fs.existsSync(ogSource)) {
    await sharp(ogSource)
      .resize(1200, 630, { fit: "cover", position: "centre" })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(ogDest);
    console.log("✓ Generated alishahroz-og-image.jpg from founder portrait");
  }

  // Favicon from founder portrait if needed
  const favDest = path.join(IMAGES_DIR, "alishahroz-favicon.png");
  const favSource = path.join(IMAGES_DIR, "ali-shahroz-founder-about-CZfS5TVm.png");
  if (!fs.existsSync(favDest) && fs.existsSync(favSource)) {
    await sharp(favSource).resize(192, 192, { fit: "cover" }).png({ compressionLevel: 9 }).toFile(favDest);
    console.log("✓ Generated alishahroz-favicon.png");
  }

  console.log("\n--- Summary ---");
  console.log(`Converted: ${results.length} images`);
  console.log(`Total: ${formatBytes(totalBefore)} → ${formatBytes(totalAfter)}`);
  console.log(`Saved: ${formatBytes(totalBefore - totalAfter)} (${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)}%)`);

  // Remove old files (only those that were renamed)
  console.log("\nRemoving old files...");
  for (const oldRel of Object.keys(RENAME_MAP)) {
    const oldPath = path.join(IMAGES_DIR, oldRel);
    const newRel = RENAME_MAP[oldRel];
    if (oldRel !== newRel && fs.existsSync(oldPath)) {
      fs.unlinkSync(oldPath);
      console.log(`  deleted ${oldRel}`);
    }
  }

  // Write mapping for reference
  const mappingPath = path.resolve("scripts/image-mapping.json");
  fs.writeFileSync(
    mappingPath,
    JSON.stringify(
      Object.fromEntries(Object.entries(RENAME_MAP).map(([k, v]) => [`/images/${k}`, `/images/${v}`])),
      null,
      2,
    ),
  );
  console.log(`\nMapping saved to ${mappingPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
