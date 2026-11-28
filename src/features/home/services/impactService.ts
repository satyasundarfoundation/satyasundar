import { sanityClient } from "@/lib/sanity";

export interface ImpactStat {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  title: string;
  description: string;
  highlighted: boolean;
}

export interface Impact {
  id: string;
  medicalExpenses: number;
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
  stats: ImpactStat[];
  sourceNote: string;
}

const impactQuery = `
  *[_type == "impact"] | order(_updatedAt desc)[0] {
    "id": _id,
    medicalExpenses,
    "image": image.asset->url,
    imageAlt,
    "isPlaceholder": coalesce(isPlaceholder, true),
    "stats": coalesce(stats[] {
      "id": _key,
      value,
      "prefix": coalesce(prefix, ""),
      "suffix": coalesce(suffix, ""),
      title,
      description,
      "highlighted": coalesce(highlighted, false)
    }, []),
    sourceNote
  }
`;

export async function getImpact(): Promise<Impact | null> {
  return sanityClient.fetch<Impact | null>(impactQuery);
}