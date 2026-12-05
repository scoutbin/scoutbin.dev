import { Button } from "../components/button.tsx";
import { ExternalLink } from "../components/external-link.tsx";
import { InstallSnippet } from "../components/install-snippet.tsx";
import { Stars } from "../components/stars.tsx";
import { ToolCard } from "../components/tool-card.tsx";
import type { Meta } from "../document.tsx";
import { libraries, org, tools } from "../data/tools.ts";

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

      <section className="container section" aria-labelledby="install">
        <h2 id="install">Install</h2>
        <p className="prose">Pick a channel; the choice is remembered.</p>
        <div className="install-list">
          {tools.map((tool) => (
            <div key={tool.name}>
              <h3 className="mono">{tool.name}</h3>
              <InstallSnippet name={tool.name} channels={tool.channels} />
              <p className="small">
                <ExternalLink href={`${tool.repo}/releases`}>
                  {tool.name} on GitHub Releases
                </ExternalLink>
              </p>
            </div>
          ))}
        </div>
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
