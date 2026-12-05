import type { ReactNode } from "react";
import { container } from "./container.ts";

type ProsePageProps = { title: string; updated: string; children: ReactNode };

export function ProsePage({ title, updated, children }: ProsePageProps) {
  return (
    <article className={`${container} pt-16`}>
      <h1 className="font-display text-h1">{title}</h1>
      <p className="mt-3 text-small text-text-muted">
        Last updated <time dateTime={updated}>{updated}</time>
      </p>
      <div className="mt-8 max-w-measure [&>*+*]:mt-4 [&>h2]:mt-12 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </article>
  );
}
