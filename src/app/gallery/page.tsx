import Link from "next/link";

import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import ActivityGallery from "@/features/activities/components/ActivityGallery";
import { getActivities } from "@/features/activities/services/activityService";

export const metadata = createPageMetadata({
  title: "Photo Gallery",
  description: `Explore community initiatives, educational support and medical camps by ${siteConfig.name}.`,
  path: "/gallery/",
});

export default async function GalleryPage() {
  const activities = await getActivities();

  return (
    <main>
      {/* Page introduction */}
      <section
        aria-labelledby="gallery-heading"
        className="bg-secondary py-section text-background"
      >
        <div
          className="
            mx-auto w-full max-w-[1920px]
            px-gutter
          "
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-sm"
          >
            <ol className="flex flex-wrap items-center gap-3">
              <li>
                <Link
                  href="/"
                  className="
                    text-background/80
                    transition-colors hover:text-accent
                  "
                >
                  Home
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li
                aria-current="page"
                className="text-accent"
              >
                Gallery
              </li>
            </ol>
          </nav>

          <p
            className="
              mb-4 text-sm font-semibold
              uppercase tracking-[0.2em]
              text-accent
            "
          >
            Our Gallery
          </p>

          <h1
            id="gallery-heading"
            className="
              max-w-4xl font-serif font-bold
              text-[clamp(2.5rem,5vw,5rem)]
              leading-tight text-balance
            "
          >
            Moments of care, compassion{" "}
            <span className="italic text-accent">
              &amp; service.
            </span>
          </h1>

          <p
            className="
              mt-6 max-w-2xl
              text-[clamp(1rem,1.3vw,1.25rem)]
              leading-relaxed text-background/85
            "
          >
            Explore our journey of supporting communities
            through education, healthcare, food distribution
            and social initiatives.
          </p>
        </div>
      </section>

      {/* Photo gallery */}
      <section
        aria-labelledby="activities-heading"
        className="bg-background py-section"
      >
        <div
          className="
            mx-auto w-full max-w-[1920px]
            px-gutter
          "
        >
          {/* Section heading */}
          <div className="mb-10 text-center">
            <p
              className="
                mb-3 text-sm font-semibold uppercase
                tracking-[0.2em] text-primary
              "
            >
              Our Activities
            </p>

            <h2
              id="activities-heading"
              className="
                font-serif font-bold
                text-[clamp(1.875rem,3vw,3.5rem)]
                leading-tight text-foreground
              "
            >
              A journey of meaningful change
            </h2>

            <p
              className="
                mx-auto mt-4 max-w-2xl
                leading-relaxed text-muted
              "
            >
              Discover the initiatives that bring care,
              hope and opportunity to communities.
            </p>
          </div>

          {/* Interactive activity gallery */}
          <ActivityGallery activities={activities} />
        </div>
      </section>

      {/* Support call to action */}
      <section
        aria-labelledby="gallery-support-heading"
        className="bg-background-alt py-section"
      >
        <div
          className="
            mx-auto w-full max-w-[1920px]
            px-gutter text-center
          "
        >
          <h2
            id="gallery-support-heading"
            className="
              font-serif font-bold
              text-[clamp(1.875rem,3vw,3.5rem)]
              leading-tight text-foreground
            "
          >
            Be part of our journey.
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              leading-relaxed text-muted
            "
          >
            Together, we can create more moments of hope,
            kindness and meaningful change.
          </p>

          <div
            className="
              mt-8 flex flex-wrap
              items-center justify-center gap-4
            "
          >
            <Link
              href="/contact/"
              className="
                inline-flex min-h-12
                items-center justify-center
                rounded-full bg-accent
                px-7 py-3 font-semibold
                text-secondary
                transition-colors hover:brightness-95
              "
            >
              Get Involved
            </Link>

            <Link
              href="/#initiatives"
              className="
                inline-flex min-h-12
                items-center justify-center
                rounded-full border border-primary
                px-7 py-3 font-semibold text-primary
                transition-colors
                hover:bg-primary hover:text-background
              "
            >
              Our Initiatives
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}