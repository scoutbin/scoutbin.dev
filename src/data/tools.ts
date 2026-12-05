import { repos } from "./github.ts";

const ORG = "https://github.com/scoutbin";

export type Channels = {
  homebrew?: string;
  script?: { sh: string; ps1: string; source: string };
  npm?: string;
  chocolatey?: string;
};

export type Tool = {
  name: string;
  description: string;
  repo: string;
  version: string | null;
  stars: number;
  channels: Channels;
  sample: { command: string; output: string[] };
};

export type Library = {
  name: string;
  description: string;
  repo: string;
  stars: number;
};

function channelsFor(name: string): Channels {
  return {
    homebrew: `brew install scoutbin/tap/${name}`,
    script: {
      sh: `curl -fsSL https://sct.sh/${name} | sh`,
      ps1: `irm https://sct.sh/${name} | iex`,
      source: `${ORG}/${name}/blob/main`,
    },
    npm: `npm install -g @scoutbin/${name}`,
    chocolatey: `choco install scoutbin-${name}`,
  };
}

function releaseOf(name: string) {
  const { stars, version } = repos[name];
  return { version, stars, channels: channelsFor(name) };
}

export const org = ORG;

export const tools: Tool[] = [
  {
    name: "explore",
    description:
      "Maps a codebase and finds symbols, references and outlines, so a person or an agent reads less to find more.",
    repo: `${ORG}/explore`,
    ...releaseOf("explore"),
    sample: {
      command: "explore find resolve",
      output: [
        "src/index.ts:6 function resolve(path: string, userAgent: string): string | null",
        'src/index.ts:23 const target = resolve(pathname, request.headers.get("User-Agent") ?? "");',
        "-- scanned 16 files; not searched: ignored, dependency paths (name a path to include one)",
      ],
    },
  },
  {
    name: "digest",
    description:
      "Turns JSON, logfmt or plain-text logs into readable facts: levels, time span and repeating errors with where they occur.",
    repo: `${ORG}/digest`,
    ...releaseOf("digest"),
    sample: {
      command: "digest app.log",
      output: [
        "ERROR  2 records, 1 group",
        "  2  db timeout after <num>",
        "     10:00:05.000 → 10:00:09.000  app.log:2 → 3",
        "     e.g. db timeout after 30s",
      ],
    },
  },
  {
    name: "pin",
    description:
      "Records what a command does on the system into a lockfile you commit, so behaviour changes show up in review. It is not a security boundary.",
    repo: `${ORG}/pin`,
    ...releaseOf("pin"),
    sample: {
      command: "pin record echo hi",
      output: [
        "hi",
        "reason: network not observed on macOS",
        "reason: lock not written",
        "pin record: incomplete (exit 0, lock pin.lock)",
      ],
    },
  },
  {
    name: "review",
    description:
      "Turns a git change into deterministic facts: what changed and what to look at first. It has no model, no scores and no pass or fail.",
    repo: `${ORG}/review`,
    ...releaseOf("review"),
    sample: {
      command: "review HEAD~3..HEAD",
      output: [
        "review c8450dd..9477c90",
        "11 files, 2 symbols changed (1 added, 0 removed, 1 modified), skipped: 1 lockfile",
        "look at:",
        "  go.mod                         dependency file, modified: 1 changed",
        "  scripts/pin-run.sh             executable, added",
      ],
    },
  },
];

export const libraries: Library[] = [
  {
    name: "spine",
    description:
      "The shared core of the tools: a Go module and the workflows that test and release them.",
    repo: `${ORG}/spine`,
    stars: repos["spine"].stars,
  },
  {
    name: "syntax",
    description:
      "Symbol extraction with tree-sitter grammars compiled to WebAssembly. No cgo.",
    repo: `${ORG}/syntax`,
    stars: repos["syntax"].stars,
  },
];
