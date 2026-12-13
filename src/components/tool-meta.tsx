import type { Tool } from "../data/tools.ts";
import { CodeBlock } from "./code-block.tsx";
import { Stars } from "./stars.tsx";

export function ToolStatus({ tool }: { tool: Tool }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
      {tool.version ? (
        <span className="rounded-sm border border-border px-2 font-mono text-small tabular-nums">
          {tool.version}
        </span>
      ) : (
        <span className="text-small text-text-muted">pre-release</span>
      )}
      <Stars count={tool.stars} />
    </div>
  );
}

export function ToolSample({ tool }: { tool: Tool }) {
  if (tool.sample.output.length === 0) return null;
  return (
    <figure className="relative z-1 flex min-w-0 flex-1 flex-col [&>pre]:flex-1">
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
  );
}
