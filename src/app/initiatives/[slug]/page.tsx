import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getInitiatives } from "@/features/initiatives/services/initiativeService";
import { getActivities } from "@/features/activities/services/activityService";
import type { ActivityCategory } from "@/features/activities/data/activities";
import InitiativeDetails from "@/features/initiatives/components/InitiativeDetails";
import { createPageMetadata } from "@/lib/seo";

const initiativeRoutes: Record<string, ActivityCategory> = {
  "mission-vidya": "Education",
  healthcare: "Healthcare",
  "food-distribution": "Food Support",
  "women-empowerment": "Women Empowerment",
  "martial-arts": "Martial Arts",
  "cultural-activities": "Culture",
};

interface InitiativePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(initiativeRoutes).map((slug) => ({
    slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: InitiativePageProps): Promise<Metadata> {
  const { slug } = await params;

  const initiatives = await getInitiatives();

  const initiative = initiatives.find(
    (item) => item.category === initiativeRoutes[slug]
  );

  if (!initiative) {
    notFound();
  }

  return createPageMetadata({
    title: initiative.title,
    description: initiative.description,
    path: `/initiatives/${slug}/`,
  });
}

export default async function InitiativePage({
  params,
}: InitiativePageProps) {
  const { slug } = await params;

  const category = initiativeRoutes[slug];

  if (!category) {
    notFound();
  }

  const [initiatives, activities] = await Promise.all([
    getInitiatives(),
    getActivities(),
  ]);

  const initiative = initiatives.find(
    (item) => item.category === category
  );

  if (!initiative) {
    notFound();
  }

  return (
    <main className="w-full bg-background">
      <div className="mx-auto w-full max-w-[1920px] px-gutter py-5">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="
            mb-5 flex flex-wrap items-center
            gap-3 text-sm text-muted
          "
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/initiatives/"
            className="hover:text-primary"
          >
            Our Initiatives
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="font-medium text-primary"
          >
            {initiative.title}
          </span>
        </nav>

        {/* Accessible page heading */}
        <h1 className="sr-only">
          {initiative.title}
        </h1>

        {/* Selected initiative banner and gallery */}
        <InitiativeDetails
          initiative={initiative}
          activities={activities}
        />

        {/* Back navigation */}
        <div className="mt-8">
          <Link
            href="/initiatives/"
            className="
              inline-flex min-h-11 items-center
              gap-3 rounded-full bg-primary
              px-6 py-3 font-medium text-white
              transition-colors hover:bg-secondary
            "
          >
            <span aria-hidden="true">&larr;</span>

            Explore Other Initiatives
          </Link>
        </div>
      </div>
    </main>
  );
}