import type { ReactNode } from "react";

export function CodeBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <pre className="code-block" role="region" tabIndex={0} aria-label={label}>
      <code>{children}</code>
    </pre>
  );
}
