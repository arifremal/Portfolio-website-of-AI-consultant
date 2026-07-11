import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");

const staticRoutes = ["/", "/vision", "/johanna", "/global-reach", "/insights", "/contact"];

async function prerender() {
  const templatePath = path.join(distDir, "index.html");

  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }

  const template = fs.readFileSync(templatePath, "utf-8");

  const vite = await createServer({
    root,
    appType: "custom",
    server: { middlewareMode: true },
    logLevel: "error",
  });

  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");

  const { insights } = await vite.ssrLoadModule("/src/data/insights.ts");
  const routes = [...staticRoutes, ...insights.map((insight) => `/insights/${insight.slug}`)];

  for (const url of routes) {
    const { appHtml, head } = render(url);

    let html = template.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${appHtml}</div>`);

    if (head) {
      html = html.replace("</head>", `${head}\n  </head>`);
    }

    const outFile = url === "/" ? templatePath : path.join(distDir, url.slice(1), "index.html");

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    console.log(`Prerendered ${url} → ${path.relative(root, outFile)}`);
  }

  await vite.close();
}

prerender().catch((error) => {
  console.error(error);
  process.exit(1);
});
