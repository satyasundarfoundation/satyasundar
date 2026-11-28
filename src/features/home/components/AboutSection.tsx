import Image from "next/image";
import Link from "next/link";

import { getFounder } from "@/features/about/services/founderService";

export default async function AboutSection() {
  const founder = await getFounder();

  if (!founder) {
    return null;
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="
        w-full scroll-mt-8
        bg-background-alt py-6
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1920px]
          px-gutter
        "
      >
        <div
          className="
            grid items-center
            gap-[clamp(2.5rem,6vw,8rem)]
            lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
          "
        >
          {/* Foundation photograph */}
          <figure
            className="
              mx-auto w-full max-w-[40rem]
              rounded-t-[50%_40%]
              rounded-b-[2rem]
              border border-accent/70
              p-[clamp(0.75rem,1.5vw,1.75rem)]
            "
          >
            <div
              className="
                relative isolate
                aspect-[4/5]
                overflow-hidden
                rounded-t-[50%_40%]
                rounded-b-[1.5rem]
                bg-primary shadow-card
              "
            >
              {founder.image && (
                <Image
                  src={founder.image}
                  alt={founder.imageAlt}
                  fill
                  sizes="
                    (min-width: 1024px) 40vw,
                    85vw
                  "
                  className="object-cover object-center"
                />
              )}

              {/* Photograph gradient and caption */}
              {!founder.isPlaceholder && (
                <>
                  <div
                    aria-hidden="true"
                    className="
                      absolute inset-0
                      bg-linear-to-t
                      from-black/75
                      via-black/10
                      to-transparent
                    "
                  />

                  <figcaption
                    className="
                      absolute inset-x-0 bottom-0
                      px-4
                      pb-[clamp(1.5rem,2.5vw,3rem)]
                      text-center text-background
                    "
                  >
                    <p
                      className="
                        font-serif italic
                        text-[clamp(1.25rem,2vw,2rem)]
                      "
                    >
                      Mission Vidya 2026
                    </p>

                    <p
                      className="
                        mt-2 text-xs uppercase
                        tracking-[0.25em]
                        text-background/90
                        sm:text-sm
                      "
                    >
                      Hyderabad
                    </p>
                  </figcaption>
                </>
              )}

              {/* Temporary image indicator */}
              {founder.isPlaceholder && (
                <span
                  className="
                    absolute bottom-4 right-4
                    rounded-full bg-background
                    px-3 py-1 text-xs
                    font-medium text-muted
                  "
                >
                  Preview
                </span>
              )}
            </div>
          </figure>

          {/* Foundation information */}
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

              About the Foundation
            </p>

            {/* Section heading */}
            <h2
              id="about-heading"
              className="
                text-[clamp(1.875rem,3.2vw,3.5rem)]
                font-bold leading-[1.15]
                tracking-tight text-primary
                text-balance
              "
            >
              Serving people with kindness, care and respect
            </h2>

            {/* Introductory quotation */}
            <p
              className="
                mt-[clamp(1.25rem,2vw,2rem)]
                font-serif italic text-primary
                text-[clamp(1.125rem,1.6vw,1.75rem)]
                leading-relaxed
              "
            >
              &ldquo;Empowering communities through care
              &amp; support.&rdquo;
            </p>

            {/* Foundation description */}
            <p
              className="
                mt-5
                text-[clamp(1rem,1.1vw,1.25rem)]
                leading-relaxed text-muted
              "
            >
              {founder.biography}
            </p>

            {/* Founder quotation */}
            <div
              className="
                mt-[clamp(1.5rem,3vw,3rem)]
                border-t border-secondary/15
                pt-[clamp(1.5rem,2.5vw,2.5rem)]
              "
            >
              <figure
                className="
                  flex items-start
                  gap-[clamp(0.75rem,1.5vw,1.75rem)]
                "
              >
                {/* Temporary founder avatar */}
                <div
                  aria-hidden="true"
                  className="
                    relative shrink-0
                    flex items-center justify-center
                    size-[clamp(3.5rem,5vw,6rem)]
                    overflow-hidden rounded-full
                    border-[3px] border-accent
                    bg-primary text-background
                    text-xl font-semibold
                  "
                >
                  {founder.name
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((word) => word.charAt(0))
                    .join("")}
                </div>

                {/* Founder information */}
                <div className="min-w-0 flex-1">
                  {founder.quote && (
                    <blockquote
                      className="
                        font-serif italic
                        text-[clamp(1rem,1.3vw,1.375rem)]
                        leading-relaxed text-foreground
                      "
                    >
                      &ldquo;{founder.quote}&rdquo;
                    </blockquote>
                  )}

                  <figcaption
                    className="
                      mt-3 flex flex-wrap items-center
                      gap-x-2 gap-y-1
                      text-sm sm:text-base
                    "
                  >
                    <span className="font-bold text-foreground">
                      {founder.name}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-muted"
                    >
                      ·
                    </span>

                    <span className="text-muted">
                      {founder.designation}
                    </span>
                  </figcaption>
                </div>
              </figure>
            </div>

            {/* Read Our Story navigation */}
            <div className="mt-[clamp(1.5rem,3vw,3rem)]">
              <Link
                href="/about/"
                className="
                  inline-flex min-h-14 w-full
                  items-center justify-center
                  gap-3 rounded-full
                  bg-primary px-7 py-4
                  text-center text-base
                  font-medium text-white
                  transition-colors
                  hover:bg-secondary
                  sm:w-auto
                "
              >
                Read Our Story

                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}