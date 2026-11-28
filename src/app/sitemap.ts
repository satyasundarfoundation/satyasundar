import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/initiatives/",
    "/contact/",
    "/gallery/",
    "/initiatives/mission-vidya/",
    "/initiatives/healthcare/",
    "/initiatives/food-distribution/",
    "/initiatives/women-empowerment/",
    "/initiatives/martial-arts/",
    "/initiatives/cultural-activities/",
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).href,
  }));
}