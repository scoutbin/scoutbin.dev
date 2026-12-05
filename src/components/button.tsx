import type { ReactNode } from "react";
import { ExternalLink } from "./external-link.tsx";

type Variant = "primary" | "secondary";

const base =
  "relative items-center justify-center rounded-md border px-4 text-small font-semibold no-underline cursor-pointer transition-transform duration-press ease-standard before:absolute before:inset-x-0 before:-inset-y-0.5 active:scale-97 motion-reduce:active:scale-100";
const variants: Record<Variant, string> = {
  primary: "border-transparent bg-text text-bg hover:bg-text-muted",
  secondary:
    "border-border-strong bg-transparent text-text hover:border-text hover:bg-surface-hover",
};

export const buttonClass = (variant: Variant) =>
  `${base} ${variants[variant]}`;

export function Actions({ children }: { children: ReactNode }) {
  return <div className="mt-8 flex flex-wrap gap-3">{children}</div>;
}

type ButtonProps = { variant: Variant; href: string; children: ReactNode };

export function Button({ variant, href, children }: ButtonProps) {
  const className = `${buttonClass(variant)} inline-flex h-10`;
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
