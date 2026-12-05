import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.APP_URL || "http://localhost:3000";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/desk",
        "/courses",
        "/sessions",
        "/short",
        "/met",
        "/over",
        "/week",
        "/calendar",
        "/board",
        "/export",
        "/guide",
        "/notices",
        "/profile",
        "/account",
        "/api",
      ],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
