import Image from "next/image";

import CountUp from "@/components/ui/CountUp";
import { getImpact } from "@/features/home/services/impactService";

export default async function ImpactSection() {
  const impact = await getImpact();

  if (!impact) {
    return null;
  }

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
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
        {/* Section introduction */}
        <div
          className="
            mb-[clamp(2rem,4vw,4.5rem)]
            flex flex-col gap-6
            lg:flex-row lg:items-end
            lg:justify-between
          "
        >
          <div className="min-w-0">
            <p
              className="
                mb-4 flex items-center gap-3
                text-xs font-semibold uppercase
                tracking-[0.25em] text-secondary
                sm:text-sm
              "
            >
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-accent"
              />

              Our Impact
            </p>

            <h2
              id="impact-heading"
              className="
                max-w-[42rem]
                text-[clamp(1.875rem,3.2vw,3.5rem)]
                font-bold leading-[1.15]
                tracking-tight text-foreground
                text-balance
              "
            >
              Together, we create lasting impact
            </h2>
          </div>

          <p
            className="
              max-w-md font-serif
              text-[clamp(1rem,1.4vw,1.5rem)]
              italic leading-relaxed text-muted
            "
          >
            Every number is a family reached, a child
            supported, a life given a second chance.
          </p>
        </div>

        {/* Responsive impact grid */}
        <div
          className="
            grid grid-cols-1
            gap-[clamp(1rem,1.6vw,2rem)]
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]
          "
        >
          {/* Featured medical expenses card */}
          <article
            className="
              relative isolate flex min-w-0
              min-h-[22rem] flex-col justify-end
              overflow-hidden rounded-card
              bg-secondary
              p-[clamp(1.5rem,2.5vw,3rem)]
              sm:col-span-2
              lg:col-span-3
              xl:col-span-1 xl:row-span-2
            "
          >
            {/* Background photograph */}
            {impact.image && (
              <Image
                src={impact.image}
                alt={impact.imageAlt}
                fill
                sizes="
                  (min-width: 1280px) 25vw,
                  100vw
                "
                className="-z-20 object-cover object-center"
              />
            )}

            {/* Gradient overlay */}
            <div
              aria-hidden="true"
              className="
                absolute inset-0 -z-10
                bg-linear-to-t
                from-secondary
                via-secondary/85
                to-secondary/30
              "
            />

            {/* Temporary image indicator */}
            {impact.isPlaceholder && (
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

            {/* Animated medical expenses */}
            <div
              className="
                flex flex-wrap items-baseline
                gap-x-2 text-accent
              "
            >
              <CountUp
                value={impact.medicalExpenses}
                decimals={2}
                prefix="₹"
                className="
                  text-[clamp(2.5rem,3.6vw,4.5rem)]
                  font-extrabold leading-none
                  tracking-tight
                "
              />

              <span
                className="
                  text-[clamp(1.25rem,1.6vw,2rem)]
                  font-bold
                "
              >
                Lakh+
              </span>
            </div>

            <h3
              className="
                mt-5 text-lg font-semibold
                leading-snug text-background
                sm:text-xl
              "
            >
              Total medical expenses covered
            </h3>

            <div
              className="
                my-6 h-px w-full
                bg-background/25
              "
            />

            <p
              className="
                font-serif text-lg italic
                leading-relaxed text-background/90
                sm:text-xl
              "
            >
              at{" "}
              <strong className="text-accent">
                ₹0
              </strong>{" "}
              cost to patients — care given with
              dignity, free of charge.
            </p>
          </article>

          {/* Reusable statistic cards */}
          {impact.stats.map((stat) => (
            <article
              key={stat.id}
              className={`
                flex min-w-0 flex-col
                justify-between gap-8
                min-h-[clamp(12rem,15vw,17rem)]
                rounded-card
                p-[clamp(1.25rem,2vw,2.5rem)]
                ${
                  stat.highlighted
                    ? "bg-accent text-secondary"
                    : "border border-border bg-surface shadow-card"
                }
              `}
            >
              {/* Animated statistic */}
              <div
                className={`
                  flex flex-wrap items-start
                  text-[clamp(2.5rem,3.4vw,4rem)]
                  font-extrabold leading-none
                  tracking-tight
                  ${
                    stat.highlighted
                      ? "text-secondary"
                      : "text-primary"
                  }
                `}
              >
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix}
                />

                {stat.suffix && (
                  <span
                    className="
                      mt-1 text-[0.45em]
                      font-bold text-accent
                    "
                  >
                    {stat.suffix}
                  </span>
                )}
              </div>

              {/* Statistic description */}
              <div>
                <h3
                  className="
                    text-base font-semibold
                    leading-snug text-foreground
                    sm:text-lg
                  "
                >
                  {stat.title}
                </h3>

                <p
                  className={`
                    mt-2 text-sm leading-relaxed
                    sm:text-base
                    ${
                      stat.highlighted
                        ? "text-secondary"
                        : "text-muted"
                    }
                  `}
                >
                  {stat.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Statistics source note */}
        <p
          className="
            mt-7 flex items-start gap-3
            text-sm leading-relaxed text-muted
            sm:text-base
          "
        >
          <span
            aria-hidden="true"
            className="
              mt-2 size-1.5 shrink-0
              rounded-full bg-accent
            "
          />

          {impact.sourceNote}
        </p>
      </div>
    </section>
  );
}