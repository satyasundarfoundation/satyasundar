import { sanityClient } from "@/lib/sanity";

export interface Hero {
  id: string;
  tagline: string;
  heading: string;
  highlightedHeading: string;
  description: string;
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
}

const heroQuery = `
  *[_type == "hero"] | order(_updatedAt desc)[0] {
    "id": _id,
    tagline,
    heading,
    highlightedHeading,
    description,
    "image": image.asset->url,
    imageAlt,
    "isPlaceholder": coalesce(isPlaceholder, true)
  }
`;

export async function getHero(): Promise<Hero | null> {
  return sanityClient.fetch<Hero | null>(heroQuery);
}