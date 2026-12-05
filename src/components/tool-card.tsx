import { ExternalLink } from "./external-link.tsx";
import type { Tool } from "../data/tools.ts";
import { Stars } from "./stars.tsx";
import { Terminal } from "./terminal.tsx";

export function ToolCard({ tool }: { tool: Tool }) {
  const { sample } = tool;
  return (
    <li className="tool-card" id={`tool-${tool.name}`}>
      <div className="tool-card-head">
        <h3>
          <ExternalLink href={tool.repo} arrow={false}>
            {tool.name}
            <span className="sr-only"> on GitHub</span>
          </ExternalLink>
        </h3>
        <div className="tool-meta">
          {tool.version ? (
            <span className="version">{tool.version}</span>
          ) : (
            <span className="small muted">no release yet</span>
          )}
          <Stars count={tool.stars} />
        </div>
      </div>
      <p>{tool.description}</p>
      {sample.output.length > 0 && (
        <Terminal
          name={tool.name}
          command={sample.command}
          output={sample.output}
        />
      )}
    </li>
  );
}
