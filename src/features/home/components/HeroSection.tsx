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
        min-h-[clamp(26rem,32vw,34rem)]
        items-center overflow-hidden
        rounded-none
        border-2 border-accent
        bg-secondary
      "
    >
      {/* Background photograph */}
      {hero.image && (
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          preload
          sizes="100vw"
          className="
            -z-20 object-cover
            object-[65%_center]
            md:object-center
          "
        />
      )}

      {/* Responsive gradient overlay */}
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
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

      {/* Temporary image indicator */}
      {hero.isPlaceholder && (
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

      {/* Content container */}
      <div
        className="
          mx-auto w-full max-w-[1920px]
          px-[clamp(1.5rem,4.5vw,6rem)]
          py-[clamp(2rem,3vw,3.5rem)]
        "
      >
        <div className="w-full max-w-[46rem] lg:max-w-[48%]">
          {/* Introductory text */}
          <p
            className="
              mb-[clamp(1rem,2vw,1.75rem)]
              flex items-center gap-3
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
              font-serif font-bold
              text-[clamp(2rem,3.5vw,3.75rem)]
              leading-[1.12]
              tracking-tight text-background
              text-balance
            "
          >
            {hero.heading}{" "}
            <span
              className="
                font-serif font-bold
                italic text-accent
              "
            >
              {hero.highlightedHeading}
            </span>
          </h1>

          {/* Supporting description */}
          <p
            className="
              mt-[clamp(1.25rem,2vw,2rem)]
              max-w-[38rem]
              text-[clamp(1rem,1.2vw,1.25rem)]
              leading-relaxed text-background/95
            "
          >
            {hero.description}
          </p>

          {/* Call-to-action links */}
          <div
            className="
              mt-[clamp(1.25rem,2vw,2rem)]
              flex flex-col gap-4
              sm:flex-row sm:flex-wrap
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
                min-h-14 items-center justify-center
                gap-3 rounded-full
                border border-background/80
                px-6 py-4
                text-center font-semibold text-background
                text-[clamp(0.875rem,1vw,1.125rem)]
                transition-colors hover:bg-background/10
                sm:w-auto lg:px-8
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