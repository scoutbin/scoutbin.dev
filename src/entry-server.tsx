import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Document, themeScript, type Assets, type Meta } from "./document.tsx";

type PageModule = { meta: Meta; default: ComponentType };

const pages = Object.values(
  import.meta.glob<PageModule>("./pages/*.tsx", { eager: true }),
);

export const paths = pages.map((page) => page.meta.path);
export const indexedPaths = pages
  .filter((page) => !page.meta.noindex)
  .map((page) => page.meta.path);
export { themeScript };

export function render(path: string, assets: Assets): string {
  const page = pages.find((p) => p.meta.path === path);
  if (!page) throw new Error(`no page for ${path}`);
  const Page = page.default;
  return (
    "<!doctype html>" +
    renderToStaticMarkup(
      <Document meta={page.meta} assets={assets}>
        <Page />
      </Document>,
    )
  );
}
