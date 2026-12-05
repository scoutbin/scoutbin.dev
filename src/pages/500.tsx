import { ErrorPage } from "../components/error-page.tsx";
import type { Meta } from "../document.tsx";

export const meta: Meta = {
  title: "Server error - scoutbin",
  description: "scoutbin.dev could not serve this page.",
  path: "/500",
  noindex: true,
};

export default function ServerError() {
  return (
    <ErrorPage
      status={500}
      title="Something went wrong"
      message="The server could not serve this page. Try again in a moment."
    />
  );
}
