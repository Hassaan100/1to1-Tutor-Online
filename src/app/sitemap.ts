import { MetadataRoute } from "next";
import { getAllCountryHomepages } from "@/lib/country-routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://1to1tutorsonline.com";
  const countries = getAllCountryHomepages();

  const homepageEntries = countries.map((c) => {
    const path = c.slug.startsWith("/") ? c.slug : `/${c.slug}`;
    const url = c.slug === "/" ? `${baseUrl}/` : `${baseUrl}${path}`;
    return {
      url,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: c.key === "uk" ? 1.0 : 0.9,
    };
  });

  const staticRoutes = [
    "/about",
    "/contact",
    "/pricing",
    "/become-a-tutor",
    "/curriculum",
    "/faq",
    "/refund-policy",
    "/privacy-policy",
    "/service-agreement",
    "/trial-lesson-policy",
    "/makeup-lesson-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...homepageEntries, ...staticRoutes];
}
