import Image from "next/image";

import type { Initiative } from "@/features/initiatives/services/initiativeService";
import type { Activity } from "@/features/activities/data/activities";

interface InitiativeDetailsProps {
  initiative: Initiative;
  activities: Activity[];
}

export default function InitiativeDetails({
  initiative,
  activities,
}: InitiativeDetailsProps) {
  /* Photos uploaded directly to the initiative */
  const initiativePhotos = initiative.gallery.map((photo) => ({
    image: photo.image,
    imageAlt: photo.imageAlt || initiative.title,
    isPlaceholder: false,
  }));

  /* Activity photos matching the initiative */
  const activityPhotos = activities
    .filter(
      (activity) =>
        activity.category === initiative.category &&
        activity.image
    )
    .map((activity) => ({
      image: activity.image,
      imageAlt: activity.imageAlt || activity.title,
      isPlaceholder: activity.isPlaceholder,
    }));

  /* Combine photos and remove duplicates */
  const galleryPhotos = Array.from(
    new Map(
      [...initiativePhotos, ...activityPhotos].map(
        (photo) => [photo.image, photo]
      )
    ).values()
  );

  return (
    <section
      aria-labelledby={`heading-${initiative.id}`}
      className="
        overflow-hidden rounded-2xl
        border border-border bg-surface
      "
    >
      {/* Initiative banner */}
      <div
        className="
          relative isolate overflow-hidden
          bg-background-alt
          min-h-[clamp(12rem,16vw,18rem)]
        "
      >
        {initiative.image && (
          <div
            className="
              relative aspect-video w-full
              md:absolute md:inset-y-0 md:right-0
              md:aspect-auto md:w-[55%]
            "
          >
            <Image
              src={initiative.image}
              alt={initiative.imageAlt || initiative.title}
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover"
            />

            {initiative.isPlaceholder && (
              <span
                className="
                  absolute right-3 top-3 z-10
                  rounded-full bg-background
                  px-3 py-1 text-xs text-muted
                "
              >
                Preview
              </span>
            )}
          </div>
        )}

        {/* Gradient overlay */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            hidden md:block
            bg-linear-to-r
            from-background-alt
            via-background-alt/95
            to-transparent
          "
        />

        {/* Initiative information */}
        <div
          className="
            relative flex min-h-[inherit]
            flex-col justify-center
            p-5 md:w-[55%] md:p-8
          "
        >
          <p
            className="
              mb-3 text-xs font-semibold
              uppercase tracking-widest text-primary
            "
          >
            Our Initiatives
          </p>

          <h2
            id={`heading-${initiative.id}`}
            className="
              font-heading font-bold
              text-[clamp(1.5rem,2.5vw,2.75rem)]
              leading-tight text-secondary
            "
          >
            {initiative.title}
          </h2>

          <p
            className="
              mt-3 max-w-xl text-sm
              leading-relaxed text-foreground
              lg:text-base
            "
          >
            {initiative.description}
          </p>
        </div>
      </div>

      {/* Initiative gallery */}
      <div className="p-4 sm:p-5 lg:p-6">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <h3
            className="
              inline-flex min-h-10 items-center
              rounded-full bg-primary
              px-6 py-2 text-sm
              font-semibold text-white
            "
          >
            Gallery ({galleryPhotos.length})
          </h3>
        </div>

        {galleryPhotos.length > 0 ? (
          <div
            className="
              grid grid-cols-2 gap-3
              md:grid-cols-3
              lg:grid-cols-4
            "
          >
            {galleryPhotos.map((photo) => (
              <div
                key={photo.image}
                className="
                  group relative aspect-[4/3]
                  overflow-hidden rounded-xl
                  bg-background-alt
                "
              >
                <Image
                  src={photo.image}
                  alt={photo.imageAlt}
                  fill
                  sizes="
                    (min-width: 1024px) 25vw,
                    (min-width: 768px) 33vw,
                    50vw
                  "
                  className="
                    object-cover transition-transform
                    duration-300
                    group-hover:scale-105
                  "
                />

                {photo.isPlaceholder && (
                  <span
                    className="
                      absolute right-2 top-2
                      rounded-full bg-background
                      px-2 py-1 text-xs text-muted
                    "
                  >
                    Preview
                  </span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div
            className="
              rounded-xl bg-background-alt
              p-6 text-center text-sm text-muted
            "
          >
            Photos will be available soon.
          </div>
        )}
      </div>
    </section>
  );
}