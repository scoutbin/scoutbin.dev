import { Button } from "./button.tsx";

type ErrorPageProps = { status: number; title: string; message: string };

export function ErrorPage({ status, title, message }: ErrorPageProps) {
  return (
    <article className="container prose-page">
      <p className="small mono">{status}</p>
      <h1 className="page-title">{title}</h1>
      <p className="prose">{message}</p>
      <div className="actions">
        <Button variant="primary" href="/">
          Go to the home page
        </Button>
      </div>
    </article>
  );
}
