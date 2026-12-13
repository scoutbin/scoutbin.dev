import { createHash } from "node:crypto";
import { appendFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createServer } from "vite";
import { SITE, org, summary } from "../src/data/site.ts";
import { htmlToMarkdown } from "./html-to-markdown.ts";

import type { Meta } from "../src/document.tsx";
import type { Tool } from "../src/data/tools.ts";

type MarkdownPage = { meta: Meta & { markdown: string }; html: string };

const dist = "dist";

type ManifestEntry = { file: string; css?: string[] };
const preloadedFonts = ["ibm-plex-sans-400", "gloock-400"];
const manifest: Record<string, ManifestEntry> = JSON.parse(
  await readFile(join(dist, ".vite/manifest.json"), "utf8"),
);
const main = manifest["src/client/main.ts"];
const styles = manifest["src/styles/global.css"];
const assets = {
  js: [`/${main.file}`],
  css: [...(main.css ?? []), styles.file].map((file) => `/${file}`),
  fonts: preloadedFonts.map((font) => {
    const entry = manifest[`src/fonts/${font}.woff2`];
    if (!entry) throw new Error(`font ${font} missing from the manifest`);
    return `/${entry.file}`;
  }),
};

const server = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});

try {
  const { paths, indexedPaths, markdownPages, render, themeScript } =
    await server.ssrLoadModule("/src/entry-server.tsx");
  const canonicals: Record<string, string> = {};

  for (const path of paths as string[]) {
    const file = join(dist, path === "/" ? "index.html" : `${path}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, render(path, assets));
  }

  for (const { meta, html } of markdownPages as MarkdownPage[]) {
    await writeFile(join(dist, meta.markdown), htmlToMarkdown(html));
    canonicals[meta.markdown] = meta.path;
  }

  const hash = createHash("sha256").update(themeScript).digest("base64");
  const headersFile = join(dist, "_headers");
  const headers = await readFile(headersFile, "utf8");
  const placeholder = "{{THEME_SCRIPT_HASH}}";
  if (!headers.includes(placeholder))
    throw new Error(`${placeholder} missing from _headers`);
  await writeFile(headersFile, headers.replace(placeholder, `sha256-${hash}`));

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
  const securityPolicy =
    "https://github.com/scoutbin/.github/blob/main/SECURITY.md";
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
  await mkdir(join(dist, ".well-known"), { recursive: true });
  await writeFile(
    join(dist, ".well-known/security.txt"),
    [
      `Contact: ${securityPolicy}`,
      `Policy: ${securityPolicy}`,
      `Expires: ${expires.toISOString()}`,
      "Preferred-Languages: en",
      `Canonical: ${SITE}/.well-known/security.txt`,
      "",
    ].join("\n"),
  );

  const { tools } = (await server.ssrLoadModule("/src/data/tools.ts")) as {
    tools: Tool[];
  };
  const { fetchReadme } = (await server.ssrLoadModule(
    "/src/data/github.ts",
  )) as { fetchReadme: (name: string) => Promise<string> };
  const header = `# scoutbin\n\n> ${summary}\n\n`;
  const markdownUrl = (tool: Tool) => `${SITE}/${tool.name}.md`;
  const toolLinks = tools
    .map((tool) => `- [${tool.name}](${markdownUrl(tool)}): ${tool.fits}`)
    .join("\n");
  await writeFile(
    join(dist, "llms.txt"),
    `${header}Install commands for every tool are in the Install section of ${SITE}/#install. Every tool page and README in one file: ${SITE}/llms-full.txt.\n\n## Tools\n\n${toolLinks}\n\n## Optional\n\n- [Privacy](${SITE}/privacy.md)\n- [Terms](${SITE}/terms.md)\n- [scoutbin on GitHub](${org})\n- [Sitemap](${SITE}/sitemap.xml)\n`,
  );
  const pages = await Promise.all(
    tools.map(async (tool) => {
      const readme = (await fetchReadme(tool.name))
        .trim()
        .replace(new RegExp(`^# ${tool.name}\\n+`), "")
        .replace(
          /\]\((?![a-z][a-z0-9+.-]*:|#|\/)([^)\s]+)\)/gi,
          `](${tool.repo}/blob/main/$1)`,
        );
      const install = [
        tool.channels.homebrew,
        tool.channels.script?.sh,
        tool.channels.script?.ps1,
        tool.channels.npm,
        tool.channels.chocolatey,
      ]
        .filter(Boolean)
        .join("\n");
      const body = `${tool.fits}\n\nInstall:\n\n\`\`\`sh\n${install}\n\`\`\`\n\nRepository: ${tool.repo}\n\n${readme}\n`;
      canonicals[`/${tool.name}.md`] = `/${tool.name}`;
      await writeFile(
        join(dist, `${tool.name}.md`),
        `# ${tool.name}\n\n> ${tool.description}\n\n${body}`,
      );
      return `## ${tool.name}\n\nMarkdown: ${markdownUrl(tool)}\n\n${body}`;
    }),
  );
  await writeFile(join(dist, "llms-full.txt"), `${header}${pages.join("\n")}`);
  await appendFile(
    headersFile,
    Object.entries(canonicals)
      .map(
        ([file, path]) =>
          `\n${file}\n  Link: <${SITE}${path}>; rel="canonical"\n`,
      )
      .join(""),
  );
  await rm(join(dist, ".vite"), { recursive: true });
} finally {
  await server.close();
}
