import type { ComponentProps } from "react";

type ExternalLinkProps = ComponentProps<"a"> & { arrow?: boolean };

export function ExternalLink({
  children,
  arrow = true,
  ...props
}: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      {arrow && (
        <span aria-hidden="true" className="ms-[0.15em] inline-block">
          ↗
        </span>
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
