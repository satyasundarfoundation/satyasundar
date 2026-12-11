import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getNewsSlugs } from "@/lib/news";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const newsSlugs = await getNewsSlugs();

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
    "/news/",
    ...newsSlugs.map((slug) => `/news/${slug}/`),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).href,
  }));
}