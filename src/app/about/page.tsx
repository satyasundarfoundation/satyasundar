import Image from "next/image";
import Link from "next/link";

import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { getFounder } from "@/features/about/services/founderService";

export const metadata = createPageMetadata({
  title: "Our Story",
  description: `Discover the story, founder, mission and vision of ${siteConfig.name}.`,
  path: "/about/",
});

export default async function AboutPage() {
  const founder = await getFounder();

  return (
    <main className="w-full bg-background">
      {/* Page heading */}
      <section className="bg-background-alt py-8 lg:py-12">
        <div className="mx-auto w-full max-w-[1920px] px-gutter">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm"
          >
            <Link
              href="/"
              className="text-primary hover:underline"
            >
              Home
            </Link>

            <span aria-hidden="true">/</span>

            <span aria-current="page" className="text-muted">
              Our Story
            </span>
          </nav>

          <h1
            className="
              font-heading font-bold text-secondary
              text-[clamp(2rem,4vw,3.5rem)]
              leading-tight
            "
          >
            Our Story
          </h1>

          <p className="mt-4 max-w-4xl leading-relaxed text-muted">
            {siteConfig.description}
          </p>
        </div>
      </section>

      {/* Foundation story */}
      <section className="py-8 lg:py-12">
        <div className="mx-auto w-full max-w-[1920px] px-gutter">
          {founder ? (
            <div
              className="
                grid items-start gap-8
                lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]
                lg:gap-12
              "
            >
              {/* Foundation photograph */}
              {founder.image && (
                <div
                  className="
                    relative aspect-[4/5]
                    overflow-hidden rounded-card
                    bg-background-alt shadow-card
                  "
                >
                  <Image
                    src={founder.image}
                    alt={founder.imageAlt || siteConfig.name}
                    fill
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="object-cover"
                  />

                  {founder.isPlaceholder && (
                    <span
                      className="
                        absolute right-4 top-4
                        rounded-full bg-background
                        px-3 py-1 text-xs text-muted
                      "
                    >
                      Preview
                    </span>
                  )}
                </div>
              )}

              {/* Founder and foundation information */}
              <div className="min-w-0">
                <p
                  className="
                    mb-3 text-sm font-semibold uppercase
                    tracking-widest text-primary
                  "
                >
                  Meet Our Founder
                </p>

                <h2
                  className="
                    font-heading font-bold text-secondary
                    text-[clamp(1.75rem,3vw,2.75rem)]
                  "
                >
                  {founder.name}
                </h2>

                <p className="mt-2 font-medium text-primary">
                  {founder.designation}
                </p>

                <div
                  className="
                    mt-6 whitespace-pre-line
                    leading-relaxed text-muted
                    wrap-break-word lg:text-lg
                  "
                >
                  {founder.biography}
                </div>

                {founder.quote && (
                  <blockquote
                    className="
                      mt-8 border-l-4 border-accent
                      bg-background-alt p-6
                      font-serif italic text-lg
                      leading-relaxed text-secondary
                    "
                  >
                    “{founder.quote}”
                  </blockquote>
                )}

                <Link
                  href="/"
                  className="
                    mt-8 inline-flex min-h-12
                    items-center justify-center gap-3
                    rounded-full bg-primary
                    px-6 py-3 font-medium text-white
                    transition-colors hover:bg-secondary
                  "
                >
                  <span aria-hidden="true">&larr;</span>
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            <p className="text-muted">
              Our foundation story will be available soon.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}