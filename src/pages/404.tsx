import { Actions, Button } from "../components/button.tsx";
import { container } from "../components/container.ts";
import { ExternalLink } from "../components/external-link.tsx";
import { list, row } from "../components/list.ts";
import type { Meta } from "../document.tsx";
import { tools } from "../data/tools.ts";

export const meta: Meta = {
  title: "Page not found - scoutbin",
  description: "This page does not exist on scoutbin.dev.",
  path: "/404",
  noindex: true,
};

export default function NotFound() {
  return (
    <>
      <article className={`${container} pt-16`}>
        <p className="mb-2 font-mono text-small">HTTP 404 Not Found</p>
        <h1 className="font-display text-h1">Page not found</h1>
        <p className="max-w-measure">There is no page at this address.</p>
        <Actions>
          <Button variant="primary" href="/">
            Go to the home page
          </Button>
        </Actions>
      </article>
      <section className={`${container} mt-24`} aria-labelledby="tools">
        <h2 id="tools" className="mb-6">
          Tools
        </h2>
        <ul className={list}>
          {tools.map((tool) => (
            <li key={tool.name} className={`${row} sm:grid-cols-[1fr_2fr]`}>
              <ExternalLink
                href={tool.repo}
                className="inline-flex min-h-11 items-center justify-self-start font-mono"
              >
                {tool.name}
              </ExternalLink>
              <span className="text-text-muted">{tool.fits}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
