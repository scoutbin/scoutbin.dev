import { ExternalLink } from "../components/external-link.tsx";
import { InlineCode } from "../components/inline-code.tsx";
import { ProsePage } from "../components/prose-page.tsx";
import type { Meta } from "../document.tsx";

export const meta: Meta = {
  title: "Privacy and cookies - scoutbin",
  description:
    "scoutbin.dev sets no cookies and uses no analytics. It stores three settings in your browser.",
  path: "/privacy",
  markdown: "/privacy.md",
};

export default function Privacy() {
  return (
    <ProsePage title="Privacy and cookies" updated="2026-12-11">
      <h2>Cookies and tracking</h2>
      <p>
        This site sets no cookies. It has no analytics and no tracking. It makes
        no requests to third parties: fonts and scripts are served from
        scoutbin.dev, and the content security policy blocks anything else.
      </p>

      <h2>What the browser stores</h2>
      <p>The site saves three settings in your browser's local storage:</p>
      <ul>
        <li>
          <InlineCode>theme</InlineCode>: your theme choice, when you pick light
          or dark.
        </li>
        <li>
          <InlineCode>install-tool</InlineCode>: the tool you last picked in the
          install instructions.
        </li>
        <li>
          <InlineCode>install-channel</InlineCode>: the install channel you last
          picked.
        </li>
      </ul>
      <p>
        These values never leave your device. Clear them in your browser
        settings.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted on Cloudflare. Cloudflare processes request data such
        as your IP address and user agent to deliver and protect the site. Read
        the{" "}
        <ExternalLink href="https://www.cloudflare.com/privacypolicy/">
          Cloudflare privacy policy
        </ExternalLink>
        .
      </p>

      <h2>Scope</h2>
      <p>
        This page covers the website only. The repository of each tool documents
        what the tool does.
      </p>

      <h2>Questions</h2>
      <p>
        Open an issue on{" "}
        <ExternalLink href="https://github.com/scoutbin/scoutbin.dev/issues">
          scoutbin.dev on GitHub
        </ExternalLink>
        .
      </p>
    </ProsePage>
  );
}
