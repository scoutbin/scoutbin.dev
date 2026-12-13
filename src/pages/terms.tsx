import { ExternalLink } from "../components/external-link.tsx";
import { ProsePage } from "../components/prose-page.tsx";
import type { Meta } from "../document.tsx";

export const meta: Meta = {
  title: "Terms of use - scoutbin",
  description: "Terms for scoutbin.dev and the open source tools it describes.",
  path: "/terms",
  markdown: "/terms.md",
};

export default function Terms() {
  return (
    <ProsePage title="Terms of use" updated="2026-12-05">
      <h2>The site</h2>
      <p>
        The site and its content are provided as is, without warranty of any
        kind.
      </p>

      <h2>The tools and libraries</h2>
      <p>
        The tools and libraries are open source under the{" "}
        <ExternalLink href="https://www.apache.org/licenses/LICENSE-2.0">
          Apache License 2.0
        </ExternalLink>
        . The licence in each repository governs their use.
      </p>

      <h2>Install commands</h2>
      <p>
        Install commands download and run scripts on your machine. Read the
        script before you run it. Its source is in{" "}
        <ExternalLink href="https://github.com/scoutbin/sct.sh">
          sct.sh on GitHub
        </ExternalLink>
        .
      </p>

      <h2>Other sites</h2>
      <p>Links to third-party sites are not under scoutbin's control.</p>

      <h2>Changes</h2>
      <p>These terms may change. The date at the top shows the last update.</p>

      <h2>Contact</h2>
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
