import type { Channels } from "../data/tools.ts";
import { CodeBlock } from "./code-block.tsx";
import { ExternalLink } from "./external-link.tsx";

type Row = { label: string; command: string };
type Tab = { id: string; title: string; rows: Row[]; source?: string };

function tabsFor(channels: Channels): Tab[] {
  const tabs: Tab[] = [];
  if (channels.homebrew)
    tabs.push({
      id: "homebrew",
      title: "Homebrew",
      rows: [{ label: "Homebrew", command: channels.homebrew }],
    });
  if (channels.script)
    tabs.push({
      id: "script",
      title: "Script",
      rows: [
        { label: "macOS and Linux", command: channels.script.sh },
        { label: "Windows PowerShell", command: channels.script.ps1 },
      ],
      source: channels.script.source,
    });
  if (channels.npm)
    tabs.push({
      id: "npm",
      title: "npm",
      rows: [{ label: "npm", command: channels.npm }],
    });
  if (channels.chocolatey)
    tabs.push({
      id: "chocolatey",
      title: "Chocolatey",
      rows: [{ label: "Chocolatey", command: channels.chocolatey }],
    });
  return tabs;
}

export function InstallSnippet({
  name,
  channels,
}: {
  name: string;
  channels: Channels;
}) {
  const tabs = tabsFor(channels);
  return (
    <div className="install" data-tabs>
      <div role="tablist" aria-label={`Install ${name}`}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${name}-${t.id}-tab`}
            aria-controls={`${name}-${t.id}-panel`}
            aria-selected={i === 0}
            tabIndex={i === 0 ? 0 : -1}
            data-channel={t.id}
          >
            {t.title}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${name}-${t.id}-panel`}
          aria-labelledby={`${name}-${t.id}-tab`}
          data-channel={t.id}
          hidden={i !== 0}
        >
          {t.rows.map((row) => (
            <div key={row.label} className="install-row">
              {t.rows.length > 1 && <p className="small">{row.label}</p>}
              <div className="install-command">
                <CodeBlock label={`${row.label} command`} code={row.command} />
                <button
                  type="button"
                  className="btn btn-secondary copy"
                  data-copy
                  aria-label={`Copy ${row.label} command`}
                >
                  <span className="copy-idle">Copy</span>
                  <span className="copy-done" aria-hidden="true">
                    Copied
                  </span>
                </button>
                <span className="sr-only" aria-live="polite" data-copy-status />
              </div>
            </div>
          ))}
          {t.source && (
            <p className="small">
              Read the script first:{" "}
              <ExternalLink href={`${t.source}/install.sh`}>
                install.sh
              </ExternalLink>
              ,{" "}
              <ExternalLink href={`${t.source}/install.ps1`}>
                install.ps1
              </ExternalLink>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
