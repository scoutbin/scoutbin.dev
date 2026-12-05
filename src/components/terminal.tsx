import { CodeBlock } from "./code-block.tsx";

type TerminalProps = { name: string; command: string; output: string[] };

export function Terminal({ name, command, output }: TerminalProps) {
  return (
    <figure className="terminal">
      <figcaption>Terminal</figcaption>
      <CodeBlock label={`${name} sample`}>
        <span className="terminal-command">{command}</span>
        {output.map((line) => (
          <span key={line} className="terminal-output">
            {"\n" + line}
          </span>
        ))}
      </CodeBlock>
    </figure>
  );
}
