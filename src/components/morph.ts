// Names are literal so Tailwind generates them, and must match on the home
// page and the tool page for the card to morph into the page.
const names: Record<string, { card: string; title: string }> = {
  explore: {
    card: "motion-safe:[view-transition-name:card-explore]",
    title: "motion-safe:[view-transition-name:title-explore]",
  },
  review: {
    card: "motion-safe:[view-transition-name:card-review]",
    title: "motion-safe:[view-transition-name:title-review]",
  },
  pin: {
    card: "motion-safe:[view-transition-name:card-pin]",
    title: "motion-safe:[view-transition-name:title-pin]",
  },
  digest: {
    card: "motion-safe:[view-transition-name:card-digest]",
    title: "motion-safe:[view-transition-name:title-digest]",
  },
};

export function morph(tool: string) {
  const entry = names[tool];
  if (!entry) throw new Error(`no morph names for ${tool}`);
  return {
    card: `${entry.card} [view-transition-class:card]`,
    title: `inline-block ${entry.title} [view-transition-class:title]`,
  };
}
