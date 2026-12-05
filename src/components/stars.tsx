export function Stars({ count }: { count: number }) {
  return (
    <span className="stars">
      {count} {count === 1 ? "star" : "stars"}
    </span>
  );
}
