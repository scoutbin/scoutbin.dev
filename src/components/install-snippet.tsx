import type { Channels, Tool } from "../data/tools.ts";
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

const panelId = (tool: string, channel: string) =>
  `install-${tool}-${channel}-panel`;

export function InstallSnippet({ tools }: { tools: Tool[] }) {
  return (
    <div className="install">
      <div role="tablist" aria-label="Tool" data-field="tool">
        {tools.map((t, i) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            className="mono"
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
      <div role="tablist" aria-label="Channel" data-field="channel">
        {channels.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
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
                <div className="install-command">
                  <CodeBlock label={`${t.name} ${c.title} command`}>
                    {command}
                  </CodeBlock>
                  <button
                    type="button"
                    className="btn btn-secondary copy"
                    data-copy
                    aria-label={`Copy ${t.name} ${c.title} command`}
                  >
                    <span className="copy-idle">Copy</span>
                    <span className="copy-done" aria-hidden="true">
                      Copied
                    </span>
                  </button>
                  <span
                    className="sr-only"
                    aria-live="polite"
                    data-copy-status
                  />
                </div>
              ) : (
                <p className="muted">not on {c.title}</p>
              )}
              {command && c.script && t.channels.script && (
                <p className="small">
                  Read the script first:{" "}
                  <ExternalLink
                    href={`${t.channels.script.source}/${c.script}`}
                  >
                    {c.script}
                  </ExternalLink>
                </p>
              )}
              <p className="small">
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
    </div>
  );
}
