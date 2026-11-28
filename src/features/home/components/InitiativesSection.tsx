import Image from "next/image";
import Link from "next/link";
import {
  getInitiatives,
  type Initiative,
} from "@/features/initiatives/services/initiativeService";

const initiativeConfig = {
  Education: {
    slug: "mission-vidya",
    icon: (
      <>
        <path d="M12 7v14" />
        <path d="M3 5h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v14h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z" />
      </>
    ),
  },
  Healthcare: {
    slug: "healthcare",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </>
    ),
  },
  "Food Support": {
    slug: "food-distribution",
    icon: (
      <>
        <path d="M3 12h18a9 9 0 0 1-18 0Z" />
        <path d="M8 21h8" />
        <path d="M8 3c2 2-2 4 0 6" />
        <path d="M12 3c2 2-2 4 0 6" />
        <path d="M16 3c2 2-2 4 0 6" />
      </>
    ),
  },
  "Women Empowerment": {
    slug: "women-empowerment",
    icon: (
      <>
        <circle cx="12" cy="8" r="5" />
        <path d="M12 13v9" />
        <path d="M8 18h8" />
      </>
    ),
  },
  "Martial Arts": {
    slug: "martial-arts",
    icon: (
      <>
        <path d="M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  Culture: {
    slug: "cultural-activities",
    icon: (
      <>
        <path d="M12 2c-1 3-4 5-4 8a4 4 0 0 0 8 0c0-3-3-5-4-8Z" />
        <path d="M3 16h18a9 9 0 0 1-18 0Z" />
        <path d="M8 22h8" />
      </>
    ),
  },
} satisfies Record<
  Initiative["category"],
  { slug: string; icon: React.ReactNode }
>;

export default async function InitiativesSection() {
  const initiatives = await getInitiatives();

  if (initiatives.length === 0) {
    return null;
  }

  return (
    <section
      id="initiatives"
      aria-labelledby="initiatives-heading"
      className="
        w-full scroll-mt-8 bg-background
        pt-[clamp(1.5rem,2.5vw,3rem)]
        pb-6
      "
    >
      <div className="mx-auto w-full max-w-[1920px] px-gutter">
        {/* Section introduction */}
        <div
          className="
            mb-[clamp(2rem,4vw,4.5rem)]
            grid items-end gap-6
            lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]
            lg:gap-12
          "
        >
          <div className="min-w-0">
            {/* Section label */}
            <p
              className="
                mb-4 flex items-center gap-3
                text-xs font-semibold uppercase
                tracking-[0.25em] text-primary
                sm:text-2xl
              "
            >
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-accent"
              />

              Our Initiatives
            </p>

            {/* Section heading */}
            <h2
              id="initiatives-heading"
              className="
                max-w-[42rem]
                text-[clamp(1.875rem,3.2vw,3.5rem)]
                font-bold leading-[1.15]
                tracking-tight text-primary
                text-balance
              "
            >
              Where compassion becomes action
            </h2>
          </div>

          {/* Section description */}
          <p
            className="
              max-w-[32rem]
              font-serif italic
              text-[clamp(1rem,1.4vw,1.5rem)]
              leading-relaxed text-muted
              lg:justify-self-end
            "
          >
            Six areas of focus, one shared commitment —
            making essential support accessible to every
            family that needs it.
          </p>
        </div>

        {/* Responsive initiative cards */}
        <div
          className="
            grid grid-cols-1
            gap-[clamp(1rem,2vw,2rem)]
            sm:grid-cols-2 xl:grid-cols-3
          "
        >
          {initiatives.map((initiative, index) => (
            <article
              key={initiative.id}
              className="
                group flex min-w-0 flex-col
                overflow-hidden rounded-card
                border border-border
                bg-surface shadow-card
              "
            >
              {/* Image and numbered label */}
              <div className="relative aspect-[16/9] bg-background-alt">
                <div className="absolute inset-0 overflow-hidden">
                  {initiative.image && (
                    <Image
                      src={initiative.image}
                      alt={initiative.imageAlt || initiative.title}
                      fill
                      sizes="
                        (min-width: 1280px) 33vw,
                        (min-width: 640px) 50vw,
                        100vw
                      "
                      className="
                        object-cover object-center
                        transition-transform duration-500
                        group-hover:scale-105
                      "
                    />
                  )}
                </div>

                {/* Card number */}
                <span
                  aria-hidden="true"
                  className="
                    absolute left-4 top-4
                    rounded-full bg-background
                    px-3 py-2 text-xs
                    font-bold tracking-wider
                    text-primary
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Temporary image indicator */}
                {initiative.isPlaceholder && (
                  <span
                    className="
                      absolute right-4 top-4
                      rounded-full bg-background
                      px-3 py-1 text-xs
                      font-medium text-muted
                    "
                  >
                    Preview
                  </span>
                )}

                {/* Overlapping circular icon */}
                <div
                  className="
                    absolute bottom-0 right-5
                    flex translate-y-1/2
                    items-center justify-center
                    size-[clamp(3rem,3.5vw,4rem)]
                    rounded-full border-4 border-surface
                    bg-primary text-background
                  "
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {initiativeConfig[initiative.category]?.icon}
                  </svg>
                </div>
              </div>

              {/* Card content */}
              <div
                className="
                  flex flex-1 flex-col
                  px-[clamp(1.25rem,2vw,2.25rem)]
                  pb-6 pt-10
                "
              >
                <h3
                  className="
                    text-[clamp(1.125rem,1.4vw,1.625rem)]
                    font-bold leading-snug
                    text-primary
                    wrap-break-word
                  "
                >
                  {initiative.title}
                </h3>

                <p
                  className="
                    mt-3 text-sm leading-relaxed
                    text-muted sm:text-base
                  "
                >
                  {initiative.description}
                </p>

                {/* Learn more navigation */}
                <div className="mt-auto pt-4">
                  <Link
                    href={
                      initiativeConfig[initiative.category]
                        ? `/initiatives/${initiativeConfig[initiative.category].slug}/`
                        : "/gallery/"
                    }
                    aria-label={`Learn more about ${initiative.title}`}
                    className="
                      inline-flex min-h-11
                      items-center gap-2
                      text-sm font-medium text-primary
                      transition-colors
                      hover:text-primary
                      hover:underline
                    "
                  >
                    Learn more

                    <span
                      aria-hidden="true"
                      className="text-accent"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}