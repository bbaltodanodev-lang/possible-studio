import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { pageLastModified } from "@/data/seo";

/** Todas las URLs indexables, con la fecha del último cambio de cada una (src/data/seo.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(pageLastModified) as (keyof typeof pageLastModified)[]).map((route) => ({
    url: route === "/" ? siteConfig.url : `${siteConfig.url}${route}`,
    lastModified: pageLastModified[route],
    changeFrequency: route === "/privacidad" || route === "/terminos" ? ("yearly" as const) : ("monthly" as const),
    priority: route === "/" ? 1 : route === "/privacidad" || route === "/terminos" ? 0.3 : 0.8,
  }));
}
