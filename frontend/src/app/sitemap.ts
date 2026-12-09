import type { MetadataRoute } from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const routes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/skin-quiz`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  try {
    const response = await fetch(`${apiUrl.replace(/\/$/, "")}/products/`, {
      next: { revalidate: 3600 },
    });
    if (response.ok) {
      const payload = await response.json();
      const products = Array.isArray(payload) ? payload : payload.results;
      if (Array.isArray(products)) {
        for (const product of products) {
          if (typeof product.slug === "string" && product.slug) {
            routes.push({
              url: `${siteUrl}/products/${encodeURIComponent(product.slug)}`,
              lastModified: product.updated_at ? new Date(product.updated_at) : now,
              changeFrequency: "weekly",
              priority: 0.8,
            });
          }
        }
      }
    }
  } catch {
    // The sitemap still exposes the public static routes when the API is offline.
  }

  return routes;
}
