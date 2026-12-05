import type { ReactNode } from "react";
import { Footer } from "./components/footer.tsx";
import { Header } from "./components/header.tsx";
import { SITE, org } from "./data/site.ts";
import themeInit from "./client/theme-init.js?raw";

export type Meta = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};
export type Assets = { js: string[]; css: string[]; fonts: string[] };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "scoutbin",
  url: SITE,
  sameAs: [org],
};

const themeColors = { light: "#F5F4F0", dark: "#111214" };

const jsonLd = JSON.stringify(organization).replaceAll("<", "\\u003c");

type DocumentProps = { meta: Meta; assets: Assets; children: ReactNode };

export const themeScript = themeInit.trim();

export function Document({ meta, assets, children }: DocumentProps) {
  const url = SITE + meta.path;
  return (
    <html
      lang="en"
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
          dangerouslySetInnerHTML={{ __html: jsonLd }}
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
