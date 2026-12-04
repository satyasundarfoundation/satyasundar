import Image from "next/image";
import Link from "next/link";
import {
  getInitiatives,
  type Initiative,
} from "@/features/initiatives/services/initiativeService";

const initiativeConfig = {
  Education: {
    slug: "mission-vidya",
    icon: "/images/icons/initiatives/mission-vidya.png",
  },
  Healthcare: {
    slug: "healthcare",
    icon: "/images/icons/initiatives/medical-camp.png",
  },
  "Food Support": {
    slug: "food-distribution",
    icon: "/images/icons/initiatives/food-seva.png",
  },
  "Women Empowerment": {
    slug: "women-empowerment",
    icon: "/images/icons/initiatives/women-empowerment.png",
  },
  "Martial Arts": {
    slug: "martial-arts",
    icon: "/images/icons/initiatives/temple-welfare.png",
  },
  Culture: {
    slug: "cultural-activities",
    icon: "/images/icons/initiatives/sports-athletics.png",
  },
} satisfies Record<
  Initiative["category"],
  { slug: string; icon: string }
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
          {initiatives.map((initiative) => {
            const config = initiativeConfig[initiative.category];

            return (
              <article
                key={initiative.id}
                className="
                  group flex min-w-0 flex-col
                  overflow-hidden rounded-card
                  border border-border
                  bg-surface shadow-card
                "
              >
                {/* Initiative image */}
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

                  {/* Foundation branded initiative logo */}
  {config?.icon && (
  <div
    className="
      absolute bottom-0 right-5
      z-10 translate-y-1/2
      size-[clamp(2.8rem,3.6vw,4rem)]
      overflow-hidden rounded-full
      border-4 border-surface
      bg-background
      shadow-[0_5px_12px_rgba(62,73,42,0.25)]
    "
  >
    <Image
      src={config.icon}
      alt=""
      fill
      sizes="64px"
      className="rounded-full object-contain"
    />
  </div>
)}
                </div>

                {/* Card content */}
                <div
                  className="
                    flex flex-1 flex-col
                    px-[clamp(1.25rem,2vw,2.25rem)]
                    pb-6 pt-12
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

                  {/* View initiative navigation */}
                  <div className="mt-auto pt-4">
                    <Link
                      href={
                        config
                          ? `/initiatives/${config.slug}/`
                          : "/gallery/"
                      }
                      aria-label={`View initiative: ${initiative.title}`}
                      className="
                        inline-flex min-h-11
                        items-center gap-2
                        text-sm font-medium text-primary
                        transition-colors
                        hover:text-primary
                        hover:underline
                      "
                    >
                      View Initiative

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
            );
          })}
        </div>
      </div>
    </section>
  );
}