export function Stars({ count }: { count: number }) {
  return (
    <span className="text-right font-mono text-small text-text-muted tabular-nums">
      {count} {count === 1 ? "star" : "stars"}
    </span>
  );
}
