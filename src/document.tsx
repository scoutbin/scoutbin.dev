import type { ReactNode } from "react";
import { Footer } from "./components/footer.tsx";
import { Header } from "./components/header.tsx";
import { org } from "./data/tools.ts";
import themeInit from "./client/theme-init.js?raw";

export const SITE = "https://scoutbin.dev";

export type Meta = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
};
export type Assets = { js: string[]; css: string[] };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "scoutbin",
  url: SITE,
  sameAs: [org],
};

const jsonLd = JSON.stringify(organization).replaceAll("<", "\\u003c");

type DocumentProps = { meta: Meta; assets: Assets; children: ReactNode };

export const themeScript = themeInit.trim();

export function Document({ meta, assets, children }: DocumentProps) {
  const url = SITE + meta.path;
  const image = `${SITE}/og.png`;
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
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
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={image} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {["ibm-plex-sans-400", "gloock-400"].map((font) => (
          <link
            key={font}
            rel="preload"
            href={`/fonts/${font}.woff2`}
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
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
