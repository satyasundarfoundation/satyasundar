import Image from "next/image";
import Link from "next/link";

import type { ActivityLayout } from "@/features/activities/data/activities";
import { getActivities } from "@/features/activities/services/activityService";

const layoutStyles: Record<ActivityLayout, string> = {
  standard: "",
  wide: "sm:col-span-2 lg:col-start-1 lg:row-start-1",
  tall: "lg:col-start-3 lg:row-start-1 lg:row-span-2",
};

export default async function RecentActivitiesSection() {
  const activities = await getActivities();
  const featuredActivities = activities.filter(
    (activity) => activity.featured
  );

  if (featuredActivities.length === 0) {
    return null;
  }

  return (
    <section
      id="recent-activities"
      aria-labelledby="recent-activities-heading"
      className="
        w-full scroll-mt-8
        bg-background py-section
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1920px]
          px-gutter
        "
      >
        {/* Section heading */}
        <div
          className="
            mb-[clamp(2rem,4vw,4rem)]
            flex flex-col items-start
            justify-between gap-6
            lg:flex-row lg:items-end
          "
        >
          <div className="min-w-0">
            <p
              className="
                mb-4 text-sm font-semibold
                uppercase tracking-[0.2em]
                text-primary
              "
            >
              Recent Activities
            </p>

            <h2
              id="recent-activities-heading"
              className="
                max-w-3xl font-serif font-bold
                text-[clamp(1.875rem,3.5vw,3.5rem)]
                leading-tight text-foreground
              "
            >
              Moments of care, compassion &amp; service
            </h2>
          </div>

          <Link
            href="/gallery/"
            className="
              inline-flex min-h-12 shrink-0
              items-center justify-center gap-3
              rounded-full border border-primary
              px-6 py-3 font-semibold
              text-primary transition-colors
              hover:bg-primary hover:text-background
            "
          >
            View Full Gallery

            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Responsive activity gallery */}
        <div
          className="
            grid grid-cols-1
            gap-[clamp(0.75rem,1.5vw,1.5rem)]
            sm:grid-cols-2
            lg:grid-cols-4
            lg:auto-rows-[minmax(14rem,18vw)]
          "
        >
          {featuredActivities.map((activity) => (
            <figure
              key={activity.id}
              className={`
                group relative isolate
                min-h-[clamp(14rem,24vw,22rem)]
                min-w-0 overflow-hidden
                rounded-card bg-secondary
                lg:min-h-0
                ${layoutStyles[activity.layout]}
              `}
            >
              {/* Activity photograph */}
              <Image
                src={activity.image}
                alt={activity.imageAlt}
                fill
                sizes={
                  activity.layout === "wide"
                    ? "(min-width: 640px) 80vw, 100vw"
                    : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                }
                className="
                  -z-20 object-cover
                  motion-safe:transition-transform
                  motion-safe:duration-500
                  motion-safe:group-hover:scale-105
                "
              />

              {/* Gradient for text readability */}
              <div
                aria-hidden="true"
                className="
                  absolute inset-0 -z-10
                  bg-linear-to-t
                  from-black/85
                  via-black/25
                  to-transparent
                "
              />

              {/* Temporary photograph indicator */}
              {activity.isPlaceholder && (
                <span
                  className="
                    absolute left-3 top-3
                    rounded-full bg-black/60
                    px-3 py-1 text-xs
                    font-medium text-white
                  "
                >
                  Preview
                </span>
              )}

              {/* Activity information */}
              <figcaption
                className="
                  absolute inset-x-0 bottom-0
                  p-[clamp(1rem,2vw,2rem)]
                  text-white
                "
              >
                <h3
                  className="
                    text-[clamp(1.125rem,1.5vw,1.5rem)]
                    font-bold leading-snug
                  "
                >
                  {activity.title}
                </h3>

                <p
                  className="
                    mt-2 text-sm leading-relaxed
                    text-white/90 sm:text-base
                  "
                >
                  {activity.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}