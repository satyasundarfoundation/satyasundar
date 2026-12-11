import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { getNews, getNewsBanner } from "@/lib/news";
import NewsListing from "@/features/news/components/NewsListing";

export const metadata = createPageMetadata({
  title: "News & Media Coverage",
  description: `Explore the latest newspaper coverage, community initiatives and media updates from ${siteConfig.name}.`,
  path: "/news/",
});

export default async function NewsPage() {
  const [articles, bannerImage] = await Promise.all([
    getNews(),
    getNewsBanner(),
  ]);

  return (
    <main className="w-full bg-background">
      <div
        className="
          mx-auto w-full max-w-[1320px]
          px-gutter py-4
        "
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="
            mb-4 flex flex-wrap items-center
            gap-2 text-sm
          "
        >
          <Link
            href="/"
            className="text-primary hover:underline"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            href="/about/"
            className="text-primary hover:underline"
          >
            Our Story
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-muted"
          >
            News &amp; Media
          </span>
        </nav>

        {/* News & Media banner */}
        <section
          aria-labelledby="news-heading"
          className="
            relative isolate mb-8 overflow-hidden
            rounded-2xl border border-border
            bg-background-alt
            min-h-[clamp(12rem,16vw,18rem)]
          "
        >
          {bannerImage && (
            <div
              className="
                relative aspect-video w-full
                md:absolute md:inset-y-0 md:right-0
                md:aspect-auto md:w-[55%]
              "
            >
              <Image
                src={bannerImage}
                alt=""
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          )}

          {/* Gradient overlay */}
          {bannerImage && (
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
          )}

          {/* Banner information */}
          <div
            className={`
              relative flex min-h-[inherit]
              min-w-0 flex-col justify-center
              p-5 md:p-8
              ${bannerImage ? "md:w-[55%]" : "w-full"}
            `}
          >
            <p
              className="
                mb-3 text-xs font-semibold
                uppercase tracking-widest text-primary
              "
            >
              Our Foundation
            </p>

            <h1
              id="news-heading"
              className="
                font-heading font-bold
                text-[clamp(1.5rem,2.5vw,2.75rem)]
                leading-tight text-secondary
              "
            >
              News &amp; Media Coverage
            </h1>

            <p
              className="
                mt-3 max-w-xl text-sm
                leading-relaxed text-foreground
                lg:text-base
              "
            >
              Explore newspaper coverage of our initiatives,
              community service activities and the
              Foundation&apos;s continued efforts towards
              education, healthcare and social welfare.
            </p>
          </div>
        </section>

        {/* News listing with filters and pagination */}
        <NewsListing articles={articles} />

        {/* Back navigation */}
        <div className="mt-8 mb-4 flex justify-center">
          <Link
            href="/about/"
            className="
              inline-flex min-h-11 items-center
              justify-center gap-3 rounded-full
              bg-primary px-5 py-2.5
              text-sm font-medium text-white
              transition-colors hover:bg-secondary
            "
          >
            <span aria-hidden="true">&larr;</span>

            Back to Our Story
          </Link>
        </div>
      </div>
    </main>
  );
}