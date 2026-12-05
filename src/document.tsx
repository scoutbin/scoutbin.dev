import type { ReactNode } from "react";
import { Footer } from "./components/footer.tsx";
import { Header } from "./components/header.tsx";
import { SITE, org } from "./data/site.ts";
import { tools } from "./data/tools.ts";
import themeInit from "./client/theme-init.js?raw";

export type Meta = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};
export type Assets = { js: string[]; css: string[]; fonts: string[] };

const orgId = `${SITE}/#org`;
const siteGraph = [
  {
    "@type": "Organization",
    "@id": orgId,
    name: "scoutbin",
    url: SITE,
    logo: `${SITE}/favicon.svg`,
    sameAs: [org],
  },
  {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: "scoutbin",
    url: SITE,
    publisher: { "@id": orgId },
  },
];

const toolList = {
  "@type": "ItemList",
  itemListElement: tools.map((tool, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: tool.name,
      description: tool.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Linux, Windows",
      ...(tool.version && { softwareVersion: tool.version }),
      url: tool.repo,
      codeRepository: tool.repo,
      downloadUrl: `${tool.repo}/releases`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      isAccessibleForFree: true,
      publisher: { "@id": orgId },
    },
  })),
};

const jsonLd = (path: string) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@graph": path === "/" ? [...siteGraph, toolList] : siteGraph,
  }).replaceAll("<", "\\u003c");

const themeColors = { light: "#F5F4F0", dark: "#111214" };

type DocumentProps = { meta: Meta; assets: Assets; children: ReactNode };

export const themeScript = themeInit.trim();

export function Document({ meta, assets, children }: DocumentProps) {
  const url = SITE + meta.path;
  return (
    <html
      lang="en-GB"
      className="bg-bg font-sans text-body text-text lg:scroll-pt-[calc(var(--spacing-header)+var(--spacing)*4)]"
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        {(["light", "dark"] as const).map((scheme) => (
          <meta
            key={scheme}
            name="theme-color"
            content={themeColors[scheme]}
            media={`(prefers-color-scheme: ${scheme})`}
            data-scheme={scheme}
          />
        ))}
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.noindex ? (
          <meta name="robots" content="noindex" />
        ) : (
          <link rel="canonical" href={url} />
        )}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="scoutbin" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {assets.fonts.map((href) => (
          <link
            key={href}
            rel="preload"
            href={href}
            as="font"
            type="font/woff2"
            crossOrigin=""
          />
        ))}
        {assets.css.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        {assets.js.map((src) => (
          <script key={src} type="module" src={src} />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(meta.path) }}
        />
      </head>
      <body className="flex min-h-dvh flex-col wrap-break-word">
        <a
          className="absolute top-2 left-4 z-10 -translate-y-[200%] rounded-sm bg-text px-4 py-2 text-bg focus:translate-y-0"
          href="#main"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1 pb-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
