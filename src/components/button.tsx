import type { ReactNode } from "react";
import { ExternalLink } from "./external-link.tsx";

type ButtonProps = {
  variant: "primary" | "secondary";
  href: string;
  children: ReactNode;
};

export function Button({ variant, href, children }: ButtonProps) {
  const className = `btn btn-${variant}`;
  return href.startsWith("http") ? (
    <ExternalLink href={href} className={className}>
      {children}
    </ExternalLink>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
