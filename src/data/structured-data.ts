import { SITE, org } from "./site.ts";
import type { Tool } from "./tools.ts";

const orgId = `${SITE}/#org`;

export const siteGraph = [
  {
    "@type": "Organization",
    "@id": orgId,
    name: "scoutbin",
    url: SITE,
    logo: `${SITE}/favicon.svg`,
    sameAs: [org],
  },
  {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: "scoutbin",
    url: SITE,
    publisher: { "@id": orgId },
  },
];

export const softwareApplication = (tool: Tool) => ({
  "@type": "SoftwareApplication",
  "@id": `${SITE}/${tool.name}#software`,
  name: tool.name,
  description: tool.description,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "macOS, Linux, Windows",
  ...(tool.version && { softwareVersion: tool.version }),
  url: `${SITE}/${tool.name}`,
  codeRepository: tool.repo,
  downloadUrl: `${tool.repo}/releases`,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  isAccessibleForFree: true,
  publisher: { "@id": orgId },
});

export const toolList = (tools: Tool[]) => ({
  "@type": "ItemList",
  itemListElement: tools.map((tool, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: softwareApplication(tool),
  })),
});
