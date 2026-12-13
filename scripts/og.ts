// Renders the Open Graph images into public/og. Run it after changing a tool
// name, its one-line fit or the headline, and commit the PNGs. It needs
// Playwright's Chromium: npx playwright@1.66.0 install chromium
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { createServer } from "vite";
import type { Card } from "./og-card.tsx";
import type { Tool } from "../src/data/tools.ts";

const run = promisify(execFile);
const PLAYWRIGHT = "playwright@1.66.0";
const out = "public/og";
const host = "scoutbin.dev";

const font = (name: string) =>
  pathToFileURL(resolve("src/fonts", `${name}.woff2`)).href;
const fonts = {
  display: font("gloock-400"),
  sans: font("ibm-plex-sans-400"),
  mono: font("ibm-plex-mono-400"),
};

const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});

try {
  const { cardHtml } = (await server.ssrLoadModule("/scripts/og-card.tsx")) as {
    cardHtml: (card: Card, f: typeof fonts) => string;
  };
  const { tools } = (await server.ssrLoadModule("/src/data/tools.ts")) as {
    tools: Tool[];
  };
  const { headline } = (await server.ssrLoadModule("/src/data/site.ts")) as {
    headline: string;
  };

  const cards: Card[] = [
    { file: "home", title: headline, url: host, large: false },
    ...tools.map((tool) => ({
      file: tool.name,
      title: tool.name,
      text: tool.fits,
      url: `${host}/${tool.name}`,
      large: true,
    })),
  ];

  const work = await mkdtemp(join(tmpdir(), "scoutbin-og-"));
  await mkdir(out, { recursive: true });
  for (const card of cards) {
    const html = join(work, `${card.file}.html`);
    await writeFile(html, cardHtml(card, fonts));
    await run("npx", [
      "--yes",
      PLAYWRIGHT,
      "screenshot",
      "--browser=chromium",
      "--viewport-size=1200,630",
      "--wait-for-timeout=500",
      pathToFileURL(html).href,
      join(out, `${card.file}.png`),
    ]);
    console.log(`${out}/${card.file}.png`);
  }
} finally {
  await server.close();
}
