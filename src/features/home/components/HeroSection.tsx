import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { getHero } from "@/features/home/services/heroService";

export default async function HeroSection() {
  const hero = await getHero();

  if (!hero) {
    return null;
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative isolate flex w-full
        flex-col overflow-hidden
        rounded-none
        border-2 border-accent
        bg-background
        md:min-h-[clamp(26rem,32vw,34rem)]
        md:flex-row md:items-center
        md:bg-secondary
      "
    >
      {/* Hero photograph */}
      {hero.image && (
        <div
          className="
            relative w-full
            md:absolute md:inset-0 md:-z-20
          "
        >
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            width={1920}
            height={1080}
            preload
            sizes="100vw"
            className="
              block h-auto w-full
              object-contain
              md:absolute md:inset-0
              md:h-full md:w-full
              md:object-cover md:object-center
            "
          />

          {/* Temporary image indicator */}
          {hero.isPlaceholder && (
            <span
              className="
                absolute right-3 top-3
                rounded-full bg-background
                px-3 py-1 text-xs
                font-medium text-muted
                md:hidden
              "
            >
              Preview
            </span>
          )}
        </div>
      )}

      {/* Desktop gradient overlay */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          hidden md:block
          bg-linear-to-r
          from-[#1d2d08]/98
          via-[#1d2d08]/90
          to-[#1d2d08]/75
          md:via-[#1d2d08]/75
          md:to-[#1d2d08]/25
          lg:via-[#1d2d08]/50
          lg:to-transparent
        "
      />

      {/* Desktop temporary image indicator */}
      {hero.isPlaceholder && (
        <span
          className="
            absolute right-4 top-4
            hidden md:inline-block
            rounded-full bg-background
            px-3 py-1 text-xs
            font-medium text-muted
          "
        >
          Preview
        </span>
      )}

      {/* Content container */}
      <div
        className="
          mx-auto w-full max-w-[1920px]
          px-5 py-6
          text-center
          md:px-[clamp(1.5rem,4.5vw,6rem)]
          md:py-[clamp(2rem,3vw,3.5rem)]
          md:text-left
        "
      >
        <div className="w-full md:max-w-[46rem] lg:max-w-[48%]">
          {/* Introductory text - desktop only */}
          <p
            className="
              mb-[clamp(1rem,2vw,1.75rem)]
              hidden items-center gap-3
              md:flex
              font-serif font-medium
              italic text-accent
              text-[clamp(1rem,1.6vw,1.75rem)]
              leading-relaxed
            "
          >
            <span
              aria-hidden="true"
              className="
                h-0.5 w-6 shrink-0
                bg-accent sm:w-12
              "
            />

            {hero.tagline}
          </p>

          {/* Main headline */}
          <h1
            id="hero-heading"
            className="
              font-heading font-bold
              text-[clamp(1.5rem,5.5vw,2rem)]
              leading-[1.12]
              tracking-tight text-secondary
              text-balance
              md:font-serif
              md:text-[clamp(2rem,3.5vw,3.75rem)]
              md:text-background
            "
          >
            {hero.heading}{" "}
            <span
              className="
                font-heading font-bold
                text-accent
                md:font-serif md:italic
              "
            >
              {hero.highlightedHeading}
            </span>
          </h1>

          {/* Supporting description */}
          <p
            className="
              mx-auto mt-4
              max-w-[38rem]
              text-sm leading-relaxed
              text-foreground
              md:mx-0
              md:mt-[clamp(1.25rem,2vw,2rem)]
              md:text-[clamp(1rem,1.2vw,1.25rem)]
              md:text-background/95
            "
          >
            {hero.description}
          </p>

          {/* Call-to-action links */}
          <div
            className="
              mt-5
              flex flex-col items-center gap-4
              md:mt-[clamp(1.25rem,2vw,2rem)]
              md:flex-row md:flex-wrap
              md:items-stretch
            "
          >
            {/* Donate Now */}
            {siteConfig.features.donationEnabled && (
              <Link
                href="/contact/"
                className="
                  inline-flex w-full
                  min-h-14 items-center justify-center
                  gap-3 rounded-full
                  bg-accent px-6 py-4
                  text-center font-semibold text-secondary
                  text-[clamp(0.875rem,1vw,1.125rem)]
                  transition-colors hover:brightness-95
                  sm:w-auto lg:px-8
                "
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
                </svg>

                Donate Now
              </Link>
            )}

            {/* Explore initiatives */}
            <Link
              href="/initiatives/"
              className="
                inline-flex w-full
                min-h-12 items-center justify-center
                gap-3 rounded-full
                border border-secondary
                bg-secondary px-6 py-3
                text-center font-semibold text-background
                text-[clamp(0.875rem,1vw,1.125rem)]
                transition-colors hover:bg-primary
                md:w-auto md:min-h-14
                md:border-background/80
                md:bg-transparent md:py-4
                md:hover:bg-background/10
                lg:px-8
              "
            >
              Explore Our Initiatives

              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}