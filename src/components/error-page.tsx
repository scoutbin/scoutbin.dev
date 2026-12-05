import { org } from "../data/site.ts";
import { Button } from "./button.tsx";

type Action = { label: string; href: string };
type ErrorPageProps = { status: number; title: string; message: string };

const home = { label: "Go to the home page", href: "/" };
const retry = { label: "Try again", href: "" };
const actions: Record<number, { primary: Action; secondary?: Action }> = {
  404: { primary: home },
  500: { primary: retry, secondary: home },
  503: {
    primary: retry,
    secondary: { label: "scoutbin on GitHub", href: org },
  },
};

export function ErrorPage({ status, title, message }: ErrorPageProps) {
  const { primary, secondary } = actions[status];
  return (
    <article className="container prose-page">
      <p className="small mono error-status">{status}</p>
      <h1 className="page-title">{title}</h1>
      <p className="prose">{message}</p>
      <div className="actions">
        <Button variant="primary" href={primary.href}>
          {primary.label}
        </Button>
        {secondary && (
          <Button variant="secondary" href={secondary.href}>
            {secondary.label}
          </Button>
        )}
      </div>
    </article>
  );
}
