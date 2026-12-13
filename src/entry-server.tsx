import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ToolPage, toolMeta } from "./components/tool-page.tsx";
import { tools } from "./data/tools.ts";
import { Document, themeScript, type Assets, type Meta } from "./document.tsx";

type PageModule = { meta: Meta; default: ComponentType };
type Route = { meta: Meta; Page: ComponentType };

const pages = Object.values(
  import.meta.glob<PageModule>("./pages/*.tsx", { eager: true }),
);

const routes: Route[] = [
  ...pages.map((page) => ({ meta: page.meta, Page: page.default })),
  ...tools.map((tool) => ({
    meta: toolMeta(tool),
    Page: () => <ToolPage tool={tool} />,
  })),
];

export const paths = routes.map((route) => route.meta.path);
if (new Set(paths).size !== paths.length)
  throw new Error(`duplicate page paths: ${paths.join(", ")}`);
export const indexedPaths = routes
  .filter((route) => !route.meta.noindex)
  .map((route) => route.meta.path);
export { themeScript };

export const markdownPages = pages
  .filter((page) => page.meta.markdown)
  .map(({ meta, default: Page }) => ({
    meta,
    html: renderToStaticMarkup(<Page />),
  }));

export function render(path: string, assets: Assets): string {
  const route = routes.find((r) => r.meta.path === path);
  if (!route) throw new Error(`no page for ${path}`);
  const { Page } = route;
  return (
    "<!doctype html>" +
    renderToStaticMarkup(
      <Document meta={route.meta} assets={assets}>
        <Page />
      </Document>,
    )
  );
}
