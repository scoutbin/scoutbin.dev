import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createServer } from "vite";

const SITE = "https://scoutbin.dev";
const dist = "dist";

type ManifestEntry = { file: string; css?: string[] };
const manifest: Record<string, ManifestEntry> = JSON.parse(
  await readFile(join(dist, ".vite/manifest.json"), "utf8"),
);
const main = manifest["src/client/main.ts"];
const styles = manifest["src/styles/global.css"];
const assets = {
  js: [`/${main.file}`],
  css: [...(main.css ?? []), styles.file].map((file) => `/${file}`),
};

const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});

try {
  const { paths, indexedPaths, render, themeScript } =
    await server.ssrLoadModule("/src/entry-server.tsx");

  for (const path of paths as string[]) {
    const file = join(dist, path === "/" ? "index.html" : `${path}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, render(path, assets));
  }

  const hash = createHash("sha256").update(themeScript).digest("base64");
  const headersFile = join(dist, "_headers");
  const headers = await readFile(headersFile, "utf8");
  await writeFile(
    headersFile,
    headers.replace("{{THEME_SCRIPT_HASH}}", `sha256-${hash}`),
  );

  const urls = (indexedPaths as string[])
    .map((path) => `  <url><loc>${SITE}${path}</loc></url>`)
    .join("\n");
  await writeFile(
    join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  await writeFile(
    join(dist, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
  );
  await rm(join(dist, ".vite"), { recursive: true });
} finally {
  await server.close();
}
