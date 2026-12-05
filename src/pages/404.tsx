import { ErrorPage } from "../components/error-page.tsx";
import type { Meta } from "../document.tsx";

export const meta: Meta = {
  title: "Page not found - scoutbin",
  description: "This page does not exist on scoutbin.dev.",
  path: "/404",
  noindex: true,
};

export default function NotFound() {
  return (
    <ErrorPage
      status={404}
      title="Page not found"
      message="This page does not exist. It may have moved, or the link may be wrong."
    />
  );
}
