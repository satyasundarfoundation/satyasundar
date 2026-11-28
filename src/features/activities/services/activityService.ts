import { sanityClient } from "@/lib/sanity";
import type { Activity } from "@/features/activities/data/activities";

const activitiesQuery = `
  *[_type == "activity"] | order(_createdAt desc) {
    "id": _id,
    title,
    category,
    "description": coalesce(description, ""),
    "image": image.asset->url,
    "imageAlt": coalesce(imageAlt, title, ""),
    "layout": coalesce(layout, "standard"),
    "featured": coalesce(featured, false),
    "isPlaceholder": true
  }
`;

export async function getActivities(): Promise<Activity[]> {
  return sanityClient.fetch<Activity[]>(activitiesQuery);
}