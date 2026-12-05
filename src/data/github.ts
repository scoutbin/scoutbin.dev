const API = "https://api.github.com/repos/scoutbin";
const REPOS = ["explore", "digest", "pin", "review", "spine", "syntax"];

export type RepoInfo = {
  stars: number;
  version: string | null;
};

const headers: Record<string, string> = {
  Accept: "application/vnd.github+json",
  "User-Agent": "scoutbin.dev-build",
};
if (process.env.GITHUB_TOKEN)
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function get<T>(path: string): Promise<T> {
  const url = `${API}/${path}`;
  let res: Response;
  try {
    res = await fetch(url, { headers });
  } catch (error) {
    throw new Error(`GitHub request failed: ${url}`, { cause: error });
  }
  if (!res.ok)
    throw new Error(`GitHub request failed: ${url} returned ${res.status}`);
  return (await res.json()) as T;
}

async function load(name: string): Promise<[string, RepoInfo]> {
  const [repo, releases] = await Promise.all([
    get<{ stargazers_count: number }>(name),
    get<{ tag_name: string }[]>(`${name}/releases?per_page=1`),
  ]);
  const [latest] = releases;
  return [
    name,
    {
      stars: repo.stargazers_count,
      version: latest?.tag_name ?? null,
    },
  ];
}

export const repos: Record<string, RepoInfo> = Object.fromEntries(
  await Promise.all(REPOS.map(load)),
);
