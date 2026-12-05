import { ErrorPage } from "../components/error-page.tsx";
import type { Meta } from "../document.tsx";

export const meta: Meta = {
  title: "Down for maintenance - scoutbin",
  description: "scoutbin.dev is down for maintenance.",
  path: "/503",
  noindex: true,
};

export default function Maintenance() {
  return (
    <ErrorPage
      status={503}
      title="Down for maintenance"
      message="The site is down for planned maintenance. Try again later."
    />
  );
}
