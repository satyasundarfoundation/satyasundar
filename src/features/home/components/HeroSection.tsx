import Image from "next/image";
import Link from "next/link";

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