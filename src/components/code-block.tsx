import type { ReactNode } from "react";

export function CodeBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <pre
      className="min-w-0 overflow-x-auto rounded-md border border-border bg-surface px-3 py-4 whitespace-pre text-text [tab-size:4] sm:px-5"
      role="region"
      tabIndex={0}
      aria-label={label}
    >
      <code>{children}</code>
    </pre>
  );
}
