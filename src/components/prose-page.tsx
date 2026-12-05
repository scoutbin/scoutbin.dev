import type { ReactNode } from "react";

type ProsePageProps = { title: string; updated: string; children: ReactNode };

export function ProsePage({ title, updated, children }: ProsePageProps) {
  return (
    <article className="container prose-page">
      <h1 className="page-title">{title}</h1>
      <p className="small updated">
        Last updated <time dateTime={updated}>{updated}</time>
      </p>
      <div className="prose">{children}</div>
    </article>
  );
}
