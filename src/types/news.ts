export const NEWS_CATEGORIES = [
  "Education",
  "Healthcare",
  "Food Support",
  "Women Empowerment",
  "Temple Welfare",
  "Sports & Athletics",
  "Other",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export type NewsLanguage =
  | "Telugu"
  | "English"
  | "Hindi"
  | "Other";

export interface NewsClipping {
  id: string;
  image: string;
  alt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  publication: string;
  publishedDate: string;
  category: NewsCategory;
  language: NewsLanguage;
  description: string;
  image: string;
  imageAlt: string;
  gallery: NewsClipping[];
  sourceUrl?: string;
}