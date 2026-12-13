const entities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#x27;": "'",
};

const rules: [RegExp, string][] = [
  [/<span[^>]*class="sr-only"[^>]*>.*?<\/span>/g, ""],
  [/<span[^>]*aria-hidden="true"[^>]*>.*?<\/span>/g, ""],
  [/<code[^>]*>(.*?)<\/code>/g, "`$1`"],
  [/<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, "[$2]($1)"],
  [/<\/?time[^>]*>/g, ""],
  [/<h1[^>]*>(.*?)<\/h1>/g, "# $1\n\n"],
  [/<h2[^>]*>(.*?)<\/h2>/g, "## $1\n\n"],
  [/<li[^>]*>(.*?)<\/li>/g, "- $1\n"],
  [/<\/ul>/g, "\n"],
  [/<\/p>/g, "\n\n"],
  [/<(article|div|ul|p)(\s[^>]*)?>|<\/(article|div)>/g, ""],
];

export function htmlToMarkdown(html: string): string {
  const markdown = rules.reduce(
    (text, [pattern, replacement]) => text.replace(pattern, replacement),
    html,
  );
  const leftover = markdown.match(/<[^>]+>/);
  if (leftover) throw new Error(`no markdown rule for ${leftover[0]}`);
  return `${markdown
    .replace(/&[#\w]+;/g, (entity) => {
      const char = entities[entity];
      if (!char) throw new Error(`no markdown rule for ${entity}`);
      return char;
    })
    .trim()}\n`;
}
