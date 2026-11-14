import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin/" },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || "https://varnikha-properties.dewy-bell-8210.chatgpt.site"}/sitemap.xml`,
  };
}
