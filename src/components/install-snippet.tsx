import type { Channels, Tool } from "../data/tools.ts";
import { buttonClass } from "./button.tsx";
import { CodeBlock } from "./code-block.tsx";
import { ExternalLink } from "./external-link.tsx";

type Channel = {
  id: string;
  title: string;
  command: (channels: Channels) => string | undefined;
  script?: "install.sh" | "install.ps1";
};

const channels: Channel[] = [
  { id: "homebrew", title: "Homebrew", command: (c) => c.homebrew },
  {
    id: "script",
    title: "Script",
    command: (c) => c.script?.sh,
    script: "install.sh",
  },
  {
    id: "powershell",
    title: "PowerShell",
    command: (c) => c.script?.ps1,
    script: "install.ps1",
  },
  { id: "npm", title: "npm", command: (c) => c.npm },
  { id: "chocolatey", title: "Chocolatey", command: (c) => c.chocolatey },
];

const tab =
  "inline-flex min-h-11 cursor-pointer items-center rounded-sm px-3 text-small text-text-muted first:ps-0 before:mr-2 before:h-[1em] before:w-0.5 before:bg-transparent hover:bg-surface-hover hover:text-text aria-selected:text-text aria-selected:before:bg-text";
const copyLabel =
  "col-start-1 row-start-1 transition-opacity duration-state-change ease-standard";

const panelId = (tool: string, channel: string) =>
  `install-${tool}-${channel}-panel`;

export function InstallSnippet({ tools }: { tools: Tool[] }) {
  return (
    <div className="max-w-measure">
      <div
        role="tablist"
        aria-label="Tool"
        data-field="tool"
        className="flex flex-wrap"
        hidden={tools.length === 1}
      >
        {tools.map((t, i) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            className={`${tab} font-mono`}
            id={`install-tool-${t.name}-tab`}
            aria-controls={channels.map((c) => panelId(t.name, c.id)).join(" ")}
            aria-selected={i === 0}
            tabIndex={i === 0 ? 0 : -1}
            data-value={t.name}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div
        role="tablist"
        aria-label="Channel"
        data-field="channel"
        className="mb-3 flex flex-wrap"
      >
        {channels.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            className={tab}
            id={`install-channel-${c.id}-tab`}
            aria-controls={tools.map((t) => panelId(t.name, c.id)).join(" ")}
            aria-selected={i === 0}
            tabIndex={i === 0 ? 0 : -1}
            data-value={c.id}
          >
            {c.title}
          </button>
        ))}
      </div>
      {tools.flatMap((t, ti) =>
        channels.map((c, ci) => {
          const command = c.command(t.channels);
          return (
            <div
              key={`${t.name}-${c.id}`}
              role="tabpanel"
              id={panelId(t.name, c.id)}
              aria-labelledby={`install-tool-${t.name}-tab install-channel-${c.id}-tab`}
              data-tool={t.name}
              data-channel={c.id}
              hidden={ti !== 0 || ci !== 0}
            >
              {command ? (
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-stretch gap-2">
                  <CodeBlock label={`${t.name} ${c.title} command`}>
                    {command}
                  </CodeBlock>
                  <button
                    type="button"
                    className={`${buttonClass("secondary")} group inline-grid min-w-20`}
                    data-copy
                    aria-label={`Copy ${t.name} ${c.title} command`}
                  >
                    <span
                      className={`${copyLabel} group-data-copied:opacity-0 group-data-copy-failed:opacity-0`}
                    >
                      Copy
                    </span>
                    <span
                      className={`${copyLabel} opacity-0 group-data-copied:opacity-100`}
                      aria-hidden="true"
                    >
                      Copied
                    </span>
                    <span
                      className={`${copyLabel} opacity-0 group-data-copy-failed:opacity-100`}
                      aria-hidden="true"
                    >
                      Selected
                    </span>
                  </button>
                </div>
              ) : (
                <p className="text-text-muted">not on {c.title}</p>
              )}
              {command && c.script && t.channels.script && (
                <p className="mt-3 text-small">
                  Read the script first:{" "}
                  <ExternalLink
                    href={`${t.channels.script.source}/${c.script}`}
                  >
                    {c.script}
                  </ExternalLink>
                </p>
              )}
              <p className="mt-3 text-small">
                Binaries are on{" "}
                <ExternalLink href={`${t.repo}/releases`}>
                  GitHub Releases
                  <span className="sr-only"> for {t.name}</span>
                </ExternalLink>
              </p>
            </div>
          );
        }),
      )}
      <p className="sr-only" aria-live="polite" data-copy-status />
    </div>
  );
}
