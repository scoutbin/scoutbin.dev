import { ExternalLink } from "./external-link.tsx";
import { Logo } from "./logo.tsx";
import { ThemeToggle } from "./theme-toggle.tsx";
import { org } from "../data/tools.ts";

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a href="/" className="home-link" aria-label="scoutbin">
          <Logo variant="mark" height={24} className="logo-mark" />
          <Logo variant="full" height={24} className="logo-full" />
        </a>
        <nav aria-label="Main">
          <ul>
            <li>
              <a className="nav-link" href="/#tools">
                Tools
              </a>
            </li>
            <li>
              <a className="nav-link" href="/#install">
                Install
              </a>
            </li>
            <li>
              <ExternalLink className="nav-link" href={org}>
                GitHub
              </ExternalLink>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
