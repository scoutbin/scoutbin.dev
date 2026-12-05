import { Button } from "../components/button.tsx";
import { ExternalLink } from "../components/external-link.tsx";
import { InstallSnippet } from "../components/install-snippet.tsx";
import { Stars } from "../components/stars.tsx";
import { ToolCard } from "../components/tool-card.tsx";
import type { Meta } from "../document.tsx";
import { org } from "../data/site.ts";
import { libraries, tools } from "../data/tools.ts";

export const meta: Meta = {
  title: "scoutbin: plain facts from code, logs and system behaviour",
  description:
    "scoutbin makes command-line tools that turn code, logs and system behaviour into plain facts.",
  path: "/",
};

export default function Index() {
  return (
    <>
      <section className="container hero" aria-labelledby="hero">
        <h1 id="hero" className="display">
          Code, logs and system behaviour, as plain facts.
        </h1>
        <p className="lede">
          scoutbin makes small command-line tools. Each one reads something that
          is already there and prints what it found as text you can read.
        </p>
        <div className="actions">
          <Button variant="primary" href="#install">
            Install
          </Button>
          <Button variant="secondary" href={org}>
            scoutbin on GitHub
          </Button>
        </div>
      </section>

      <section className="container section" aria-labelledby="tools">
        <h2 id="tools">Tools</h2>
        <ul className="tool-grid">
          {tools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="lifecycle">
        <h2 id="lifecycle">Where each tool fits</h2>
        <dl className="stage-list">
          {tools.map((tool) => (
            <div key={tool.name}>
              <dt>{tool.stage}</dt>
              <dd>
                <a href={`#tool-${tool.name}`} className="mono">
                  {tool.name}
                </a>
                <span>{tool.fits}</span>
                <code className="inline-code">{tool.sample.command}</code>
              </dd>
            </div>
          ))}
        </dl>
        <p className="prose">
          Every tool prints plain text. People and agents can read it, and it
          works the same on a laptop and in CI.
        </p>
      </section>

      <section className="container section" aria-labelledby="install">
        <h2 id="install">Install</h2>
        <p className="prose">
          Pick a tool and a channel; the choice is remembered.
        </p>
        <InstallSnippet tools={tools} />
      </section>

      <section className="container section" aria-labelledby="libraries">
        <h2 id="libraries">Libraries</h2>
        <ul className="library-list">
          {libraries.map((lib) => (
            <li key={lib.name}>
              <ExternalLink href={lib.repo} className="mono">
                {lib.name}
              </ExternalLink>
              <span>{lib.description}</span>
              <Stars count={lib.stars} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
