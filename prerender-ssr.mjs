/**
 * SSR prerender script.
 * Uses Vite's SSR loader and ReactDOMServer to generate static HTML for each route,
 * avoiding any browser dependency on the build machine.
 */
import fs from "fs";
import path from "path";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";
import { Router as WouterRouter } from "wouter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist/public");
const TEMPLATE_FILE = path.join(DIST_DIR, "index.html");

const META = JSON.parse(fs.readFileSync(path.join(__dirname, "src/metadata.json"), "utf8"));

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function injectPageMeta(html, route, title, description) {
  const canonicalUrl = `https://oendigitals.co.uk${route === "/" ? "/" : route}`;
  let output = html.replace(
    /<title>.*?<\/title>/s,
    `<title>${escapeHtml(title)}</title>`,
  );

  if (output.includes('name="description"')) {
    output = output.replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    );
  } else {
    output = output.replace(
      /<meta charset="UTF-8"\s*\/>/,
      `$&\n    <meta name="description" content="${escapeHtml(description)}" />`,
    );
  }

  output = output
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeHtml(title)}">`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeHtml(description)}">`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}">`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    );

  return output;
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error(`[prerender] ${DIST_DIR} does not exist. Run the Vite build first.`);
    process.exit(1);
  }

  const template = fs.readFileSync(TEMPLATE_FILE, "utf8");

  const manifest = JSON.parse(fs.readFileSync(path.join(DIST_DIR, ".vite/manifest.json"), "utf8"));
  const vite = await createViteServer({
    root: __dirname,
    appType: "custom",
    server: {
      middlewareMode: true,
      ws: false,
    },
  });

  try {
    const appModule = await vite.ssrLoadModule("/src/App.tsx");
    const App = appModule.default;

    for (const [route, meta] of Object.entries(META)) {
      const appHtml = renderToString(
        React.createElement(
          WouterRouter,
          { ssrPath: route, ssrSearch: "" },
          React.createElement(App, { ssrPath: route, ssrSearch: "" }),
        ),
      );

      // The SSR loader uses source paths. Resolve them to the client build's hashed files.
      const publishedHtml = appHtml.replace(/src="\/(attached_assets\/[^"]+)"/g, (_, source) => {
        const asset = manifest[source];
        if (!asset) throw new Error("Missing production asset " + source);
        return 'src="' + vite.config.base + asset.file + '"';
      });
      const pageHtml = template.replace(
        /<div id="root"><\/div>/,
        `<div id="root">${publishedHtml}</div>`,
      );

      const finalHtml = injectPageMeta(
        pageHtml,
        route,
        meta.title,
        meta.description,
      );

      const outDir = route === "/" ? DIST_DIR : path.join(DIST_DIR, route);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, "index.html"), finalHtml, "utf8");
      console.log(`[prerender] Rendered ${route} (${finalHtml.length} bytes)`);
    }

    console.log("[prerender] All routes rendered successfully!");
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error("[prerender] Fatal error:", err);
  process.exit(1);
});
