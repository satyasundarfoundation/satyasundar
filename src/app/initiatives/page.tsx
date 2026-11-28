import Link from "next/link";

import { createPageMetadata } from "@/lib/seo";
import { getInitiatives } from "@/features/initiatives/services/initiativeService";
import { getActivities } from "@/features/activities/services/activityService";
import InitiativeDetails from "@/features/initiatives/components/InitiativeDetails";

export const metadata = createPageMetadata({
  title: "Our Initiatives",
  description:
    "Explore our community initiatives and photo galleries.",
  path: "/initiatives/",
});

export default async function InitiativesPage() {
  const [initiatives, activities] = await Promise.all([
    getInitiatives(),
    getActivities(),
  ]);

  return (
    <main className="w-full bg-background">
      <div className="mx-auto w-full max-w-[1920px] px-gutter py-5">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-3 text-sm text-muted"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="font-medium text-primary"
          >
            Our Initiatives
          </span>
        </nav>

        {/* Page heading */}
        <h1 className="mb-6 font-heading text-3xl font-bold text-secondary">
          Our Initiatives
        </h1>

        {/* All initiative sections */}
        <div className="space-y-8">
          {initiatives.map((initiative) => (
            <InitiativeDetails
              key={initiative.id}
              initiative={initiative}
              activities={activities}
            />
          ))}
        </div>

        {/* Empty state */}
        {initiatives.length === 0 && (
          <p className="py-8 text-center text-muted">
            Our initiatives will be available soon.
          </p>
        )}
      </div>
    </main>
  );
}