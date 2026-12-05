import type { ReactNode } from "react";
import { Actions, Button } from "../components/button.tsx";
import { container } from "../components/container.ts";
import { ExternalLink } from "../components/external-link.tsx";
import { InlineCode } from "../components/inline-code.tsx";
import { InstallSnippet } from "../components/install-snippet.tsx";
import { CodeBlock } from "../components/code-block.tsx";
import { Stars } from "../components/stars.tsx";
import type { Meta } from "../document.tsx";
import { org } from "../data/site.ts";
import { libraries, tools } from "../data/tools.ts";

export const meta: Meta = {
  title: "scoutbin: plain facts from code, logs and system behaviour",
  description:
    "scoutbin makes command-line tools that turn code, logs and system behaviour into plain facts.",
  path: "/",
};

const list = "border-t border-border";
const row =
  "grid items-baseline gap-x-6 gap-y-1 border-b border-border py-4";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={`${container} mt-24`} aria-labelledby={id}>
      <h2 id={id} className="mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Index() {
  return (
    <>
      <section
        className={`${container} pt-16 lg:pt-24`}
        aria-labelledby="hero"
      >
        <h1 id="hero" className="max-w-[18ch] font-display text-display">
          Code, logs and system behaviour, as plain facts.
        </h1>
        <p className="mt-6 max-w-measure text-text-muted">
          scoutbin makes small command-line tools. Each one reads something that
          is already there and prints what it found as text you can read.
        </p>
        <Actions>
          <Button variant="primary" href="#install">
            Install
          </Button>
          <Button variant="secondary" href={org}>
            scoutbin on GitHub
          </Button>
        </Actions>
      </section>

      <Section id="tools" title="Tools">
        <ul className="grid gap-4 md:grid-cols-2">
          {tools.map((tool) => (
            <li
              key={tool.name}
              id={`tool-${tool.name}`}
              className="relative flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-bg p-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 hover:bg-surface-hover sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="font-mono text-h3">
                  <ExternalLink
                    href={tool.repo}
                    arrow={false}
                    className="no-underline outline-none after:absolute after:inset-0"
                  >
                    {tool.name}
                    <span className="sr-only"> on GitHub</span>
                  </ExternalLink>
                </h3>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                  {tool.version ? (
                    <span className="rounded-sm border border-border px-2 font-mono text-small tabular-nums">
                      {tool.version}
                    </span>
                  ) : (
                    <span className="text-small text-text-muted">
                      pre-release
                    </span>
                  )}
                  <Stars count={tool.stars} />
                </div>
              </div>
              <p className="text-text-muted">{tool.description}</p>
              {tool.sample.output.length > 0 && (
                <figure className="relative z-10 flex min-w-0 flex-1 flex-col [&>pre]:flex-1">
                  <figcaption className="mb-1 text-small text-text-muted">
                    Terminal
                  </figcaption>
                  <CodeBlock label={`${tool.name} sample`}>
                    <span className="before:select-none before:content-['$_']">
                      {tool.sample.command}
                    </span>
                    {tool.sample.output.map((line) => (
                      <span key={line} className="text-text-muted">
                        {"\n" + line}
                      </span>
                    ))}
                  </CodeBlock>
                </figure>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lifecycle" title="Where each tool fits">
        <dl className={list}>
          {tools.map((tool) => (
            <div key={tool.name} className={`${row} sm:grid-cols-[1fr_2fr]`}>
              <dt className="font-semibold">{tool.stage}</dt>
              <dd className="grid justify-items-start gap-1">
                <a
                  href={`#tool-${tool.name}`}
                  className="inline-flex min-h-6 items-center font-mono"
                >
                  {tool.name}
                </a>
                <span className="text-text-muted">{tool.fits}</span>
                <InlineCode>{tool.sample.command}</InlineCode>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-measure">
          Every tool prints plain text. People and agents can read it, and it
          works the same on a laptop and in CI.
        </p>
      </Section>

      <Section id="install" title="Install">
        <p className="max-w-measure">
          Pick a tool and a channel; the choice is remembered.
        </p>
        <InstallSnippet tools={tools} />
      </Section>

      <Section id="libraries" title="Libraries">
        <ul className={list}>
          {libraries.map((lib) => (
            <li key={lib.name} className={`${row} sm:grid-cols-[1fr_2fr_auto]`}>
              <ExternalLink
                href={lib.repo}
                className="inline-flex min-h-11 items-center justify-self-start font-mono"
              >
                {lib.name}
              </ExternalLink>
              <span className="text-text-muted">{lib.description}</span>
              <Stars count={lib.stars} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
