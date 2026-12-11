import { sanityClient } from "@/lib/sanity";
import type { NewsArticle } from "@/types/news";

const newsProjection = `{
  "id": _id,
  title,
  "slug": slug.current,
  publication,
  publishedDate,
  category,
  language,
  description,
  "image": image.asset->url,
  imageAlt,
  "gallery": coalesce(gallery[]{
    "id": _key,
    "image": asset->url,
    "alt": coalesce(alt, "")
  }, []),
  "sourceUrl": coalesce(sourceUrl, "")
}`;

const newsFilter = `
  _type == "news" &&
  defined(slug.current) &&
  defined(image.asset)
`;

export async function getNews(): Promise<NewsArticle[]> {
  return sanityClient.fetch<NewsArticle[]>(`
    *[${newsFilter}]
    | order(publishedDate desc, _createdAt desc)
    ${newsProjection}
  `);
}

export async function getLatestNews(): Promise<NewsArticle[]> {
  return sanityClient.fetch<NewsArticle[]>(`
    *[${newsFilter}]
    | order(publishedDate desc, _createdAt desc)
    [0...3]
    ${newsProjection}
  `);
}

export async function getNewsBySlug(
  slug: string
): Promise<NewsArticle | null> {
  return sanityClient.fetch<NewsArticle | null>(
    `
      *[${newsFilter} && slug.current == $slug][0]
      ${newsProjection}
    `,
    { slug }
  );
}

export async function getNewsSlugs(): Promise<string[]> {
  return sanityClient.fetch<string[]>(`
    *[${newsFilter}].slug.current
  `);
}

export async function getNewsBanner(): Promise<string | null> {
  return sanityClient.fetch<string | null>(`
    *[_type == "newsBanner" && defined(image.asset)]
    | order(_updatedAt desc)[0].image.asset->url
  `);
}