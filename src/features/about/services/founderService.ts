import { sanityClient } from "@/lib/sanity";

export interface Founder {
  id: string;
  name: string;
  designation: string;
  biography: string;
  quote: string | null;
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
}

const founderQuery = `
  *[_type == "founder"] | order(_updatedAt desc)[0] {
    "id": _id,
    name,
    designation,
    biography,
    quote,
    "image": image.asset->url,
    imageAlt,
    "isPlaceholder": coalesce(isPlaceholder, true)
  }
`;

export async function getFounder(): Promise<Founder | null> {
  return sanityClient.fetch<Founder | null>(founderQuery);
}