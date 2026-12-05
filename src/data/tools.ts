import { fetchRepos } from "./github.ts";
import { org } from "./site.ts";

export type Channels = {
  homebrew?: string;
  script?: { sh: string; ps1: string; source: string };
  npm?: string;
  chocolatey?: string;
};

export type Tool = {
  name: string;
  description: string;
  stage: string;
  fits: string;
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
      source: `${org}/${name}/blob/main`,
    },
    npm: `npm install -g @scoutbin/${name}`,
    chocolatey: `choco install scoutbin-${name}`,
  };
}

const toolSpecs = [
  {
    name: "explore",
    stage: "Develop",
    fits:
      "Find symbols, references and outlines before you change code.",
    description:
      "Maps a codebase and finds symbols, references and outlines, so a person or an agent reads less to find more.",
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
    name: "review",
    stage: "Review",
    fits:
      "See what a change touches and what to look at first.",
    description:
      "Turns a git change into deterministic facts: what changed and what to look at first. It has no model, no scores and no pass or fail.",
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
  {
    name: "pin",
    stage: "Install and CI",
    fits:
      "Record what a command does on the system, and see the change in a pull request when it does something new.",
    description:
      "Records what a command does on the system into a lockfile you commit, so behaviour changes show up in review. It is not a security boundary.",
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
    name: "digest",
    stage: "Debug and run",
    fits:
      "Read a large log as levels, a time span and repeating errors.",
    description:
      "Turns JSON, logfmt or plain-text logs into readable facts: levels, time span and repeating errors with where they occur.",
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
];


const librarySpecs = [
  {
    name: "spine",
    description:
      "The shared core of the tools: a Go module and the workflows that test and release them.",
  },
  {
    name: "syntax",
    description:
      "Symbol extraction with tree-sitter grammars compiled to WebAssembly. No cgo.",
  },
];

const repos = await fetchRepos(
  [...toolSpecs, ...librarySpecs].map((spec) => spec.name),
);

export const tools: Tool[] = toolSpecs.map((spec) => ({
  ...spec,
  repo: `${org}/${spec.name}`,
  ...repos[spec.name],
  channels: channelsFor(spec.name),
}));

export const libraries: Library[] = librarySpecs.map((spec) => ({
  ...spec,
  repo: `${org}/${spec.name}`,
  stars: repos[spec.name].stars,
}));
