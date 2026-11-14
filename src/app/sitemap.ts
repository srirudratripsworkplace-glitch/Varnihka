import type { MetadataRoute } from "next";
import { buildListings } from "@/lib/build-listings";
export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://varnikha-properties.dewy-bell-8210.chatgpt.site";
  const listingPages = (await buildListings())
    .filter((p) => !p.demo)
    .map((p) => `properties/${p.id}/`);
  return [
    "",
    "properties/",
    "buy/",
    "sell/",
    "about/",
    "contact/",
    "privacy/",
    ...listingPages,
  ].map((path) => ({
    url: `${base}/${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
