import { container } from "./container.ts";
import { ExternalLink } from "./external-link.tsx";
import { Logo } from "./logo.tsx";
import { org } from "../data/site.ts";

const navLink =
  "inline-flex min-h-11 cursor-pointer items-center px-2 text-small text-text-muted no-underline hover:text-text hover:underline sm:px-3";

export function Header() {
  return (
    <header className="min-h-header border-b border-border bg-bg lg:sticky lg:top-0 lg:z-10">
      <div
        className={`${container} flex min-h-header items-center justify-between gap-2`}
      >
        <a
          href="/"
          className="inline-flex min-h-11 min-w-11 items-center no-underline"
          aria-label="scoutbin"
        >
          <Logo variant="mark" height={24} className="sm:hidden" />
          <Logo variant="full" height={24} className="hidden sm:block" />
        </a>
        <nav aria-label="Main">
          <ul className="flex flex-wrap items-center">
            <li>
              <a className={navLink} href="/#tools">
                Tools
              </a>
            </li>
            <li>
              <a className={navLink} href="/#install">
                Install
              </a>
            </li>
            <li>
              <ExternalLink className={navLink} href={org}>
                GitHub
              </ExternalLink>
            </li>
            <li>
              <button
                type="button"
                className={navLink}
                data-theme-toggle
                hidden
              >
                <span className="max-sm:sr-only">Theme:&nbsp;</span>
                <span className="hidden in-[:root:not([data-theme])]:inline">
                  System
                </span>
                <span className="hidden in-data-[theme=light]:inline">
                  Light
                </span>
                <span className="hidden in-data-[theme=dark]:inline">Dark</span>
              </button>
            </li>
          </ul>
        </nav>
        <p className="sr-only" aria-live="polite" data-theme-status />
      </div>
    </header>
  );
}
