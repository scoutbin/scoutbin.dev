import { container } from "./container.ts";
import { Logo } from "./logo.tsx";
import { ExternalLink } from "./external-link.tsx";
import { org } from "../data/site.ts";
import { tools } from "../data/tools.ts";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-border text-small text-text-muted">
      <div
        className={`${container} flex flex-col gap-4 py-8 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div className="flex min-h-11 shrink-0 items-center gap-3 whitespace-nowrap">
          <Logo variant="mark" height={24} className="text-text" />
          <p>© {year} scoutbin</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {tools.map((t) => (
            <li key={t.name}>
              <ExternalLink href={t.repo}>
                <span className="font-mono">{t.name}</span>
              </ExternalLink>
            </li>
          ))}
          <li>
            <ExternalLink href={org}>scoutbin on GitHub</ExternalLink>
          </li>
          <li>
            <a href="/privacy">Privacy</a>
          </li>
          <li>
            <a href="/terms">Terms</a>
          </li>
          <li>
            <ExternalLink href="https://github.com/scoutbin/scoutbin.dev/blob/main/LICENSE">
              Licence
            </ExternalLink>
          </li>
        </ul>
      </div>
    </footer>
  );
}
