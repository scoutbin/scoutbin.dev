export function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <pre className="code-block" tabIndex={0} aria-label={label}>
      <code>{code}</code>
    </pre>
  );
}
