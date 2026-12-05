import type { ReactNode } from "react";

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-surface px-[0.3em] py-[0.1em] text-[0.875em]">
      {children}
    </code>
  );
}
