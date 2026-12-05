type TerminalProps = { command: string; output: string[] };

export function Terminal({ command, output }: TerminalProps) {
  return (
    <figure className="terminal">
      <figcaption>Terminal</figcaption>
      <pre className="code-block" tabIndex={0} aria-label="Terminal sample">
        <code>
          <span className="terminal-command">{command}</span>
          {output.map((line) => (
            <span key={line} className="terminal-output">
              {"\n" + line}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
