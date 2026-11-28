
import Image from "next/image";

import type { Activity } from "@/features/activities/data/activities";

interface GalleryGridProps {
  activities: readonly Activity[];
}

export default function GalleryGrid({
  activities,
}: GalleryGridProps) {
  const hasPlaceholderImages = activities.some(
    (activity) => activity.isPlaceholder
  );

  if (activities.length === 0) {
    return (
      <div
        className="
          rounded-card border border-border
          bg-surface p-8 text-center
          sm:p-12
        "
      >
        <h3 className="text-xl font-bold text-foreground">
          No activities to display
        </h3>

        <p className="mt-3 leading-relaxed text-muted">
          More moments of care and compassion
          will be shared soon.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Temporary photograph notice */}
      {hasPlaceholderImages && (
        <p
          className="
            mb-6 rounded-xl border border-border
            bg-background-alt px-5 py-3
            text-sm leading-relaxed text-muted
          "
        >
          Gallery preview: Some photographs are
          temporary placeholders. Original foundation
          photographs will be added soon.
        </p>
      )}

      {/* Responsive gallery grid */}
      <div
        className="
          grid grid-cols-1
          gap-[clamp(1.25rem,2vw,2.5rem)]
          sm:grid-cols-2 lg:grid-cols-3
        "
      >
        {activities.map((activity) => (
          <figure
            key={activity.id}
            className="
              group flex min-w-0 flex-col
              overflow-hidden rounded-card
              border border-border
              bg-surface shadow-card
            "
          >
            {/* Activity photograph */}
            <div
              className="
                relative aspect-[4/3]
                overflow-hidden bg-background-alt
              "
            >
              <Image
                src={activity.image}
                alt={activity.imageAlt}
                fill
                sizes="
                  (min-width: 1024px) 33vw,
                  (min-width: 640px) 50vw,
                  100vw
                "
                className="
                  object-cover
                  motion-safe:transition-transform
                  motion-safe:duration-500
                  motion-safe:group-hover:scale-105
                "
              />

              {/* Activity category */}
              <span
                className="
                  absolute left-4 top-4
                  rounded-full bg-accent
                  px-4 py-2 text-xs
                  font-semibold text-secondary
                "
              >
                {activity.category}
              </span>

              {/* Temporary photograph indicator */}
              {activity.isPlaceholder && (
                <span
                  className="
                    absolute bottom-3 right-3
                    rounded-full bg-black/60
                    px-3 py-1 text-xs
                    font-medium text-white
                  "
                >
                  Preview
                </span>
              )}
            </div>

            {/* Activity information */}
            <figcaption
              className="
                flex flex-1 flex-col
                gap-3 p-[clamp(1.25rem,2vw,2rem)]
              "
            >
              <h3
                className="
                  text-xl font-bold
                  leading-snug text-foreground
                "
              >
                {activity.title}
              </h3>

              <p className="leading-relaxed text-muted">
                {activity.description}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
