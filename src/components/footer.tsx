import { Logo } from "./logo.tsx";
import { ExternalLink } from "./external-link.tsx";
import { org } from "../data/site.ts";
import { tools } from "../data/tools.ts";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="site-footer-brand">
          <Logo variant="mark" height={24} />
          <p>© {year} scoutbin</p>
        </div>
        <ul>
          {tools.map((t) => (
            <li key={t.name}>
              <ExternalLink href={t.repo}>
                <span className="mono">{t.name}</span>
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
