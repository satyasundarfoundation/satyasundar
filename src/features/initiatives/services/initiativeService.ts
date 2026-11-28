import { sanityClient } from "@/lib/sanity";
import type { ActivityCategory } from "@/features/activities/data/activities";

export interface InitiativeGalleryImage {
  id: string;
  image: string;
  imageAlt: string;
}

export interface Initiative {
  id: string;
  title: string;
  category: ActivityCategory;
  description: string;
  image: string;
  imageAlt: string;
  displayOrder: number;
  isPlaceholder: boolean;
  gallery: InitiativeGalleryImage[];
}

const initiativesQuery = `
  *[_type == "initiative"] | order(displayOrder asc) {
    "id": _id,
    title,
    category,
    description,
    "image": image.asset->url,
    imageAlt,
    displayOrder,
    "isPlaceholder": coalesce(isPlaceholder, true),
    "gallery": coalesce(gallery[defined(asset->url)] {
      "id": _key,
      "image": asset->url,
      "imageAlt": coalesce(alt, "")
    }, [])
  }
`;

export async function getInitiatives(): Promise<Initiative[]> {
  return sanityClient.fetch<Initiative[]>(initiativesQuery);
}