import type { MetadataRoute } from "next";
import { business } from "@/lib/brand";
import { cities } from "@/lib/cities";
import { site } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = business.url.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes = ["", "/about", "/quote", "/services"].map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const cityRoutes = cities.map((c) => ({
    url: `${base}/${c.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const serviceRoutes = site.home.services.items.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...cityRoutes, ...serviceRoutes];
}
