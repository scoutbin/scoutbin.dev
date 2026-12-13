import type { Meta } from "../document.tsx";
import { softwareApplication } from "../data/structured-data.ts";
import type { Tool } from "../data/tools.ts";
import { Actions, Button } from "./button.tsx";
import { container } from "./container.ts";
import { InstallSnippet } from "./install-snippet.tsx";
import { morph } from "./morph.ts";
import { ToolSample, ToolStatus } from "./tool-meta.tsx";

export const toolMeta = (tool: Tool): Meta => ({
  title: `${tool.name} - scoutbin`,
  description: tool.description,
  path: `/${tool.name}`,
  markdown: `/${tool.name}.md`,
  graph: [softwareApplication(tool)],
  image: { path: `/og/${tool.name}.png`, alt: `${tool.name}: ${tool.fits}` },
});

export function ToolPage({ tool }: { tool: Tool }) {
  const names = morph(tool.name);
  return (
    <>
      <section
        className={`${container} pt-16 lg:pt-24`}
        aria-labelledby="title"
      >
        <div className={`flex max-w-measure flex-col gap-3 ${names.card}`}>
          <h1 id="title" className="font-display text-h1">
            <span className={names.title}>{tool.name}</span>
          </h1>
          <ToolStatus tool={tool} />
          <p className="text-text-muted">{tool.description}</p>
          <ToolSample tool={tool} />
        </div>
        <Actions>
          <Button variant="primary" href="#install">
            Install
          </Button>
          <Button variant="secondary" href={tool.repo}>
            {tool.name} on GitHub
          </Button>
        </Actions>
      </section>

      <section className={`${container} mt-24`} aria-labelledby="fit">
        <h2 id="fit" className="mb-6">
          Where it fits
        </h2>
        <p className="max-w-measure">
          <span className="font-semibold">{tool.stage}.</span> {tool.fits}
        </p>
      </section>

      <section className={`${container} mt-24`} aria-labelledby="install">
        <h2 id="install" className="mb-6">
          Install
        </h2>
        <InstallSnippet tools={[tool]} />
      </section>
    </>
  );
}
