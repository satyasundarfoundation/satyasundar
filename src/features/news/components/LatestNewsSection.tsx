import Link from "next/link";

import NewsCard from "@/features/news/components/NewsCard";
import { getLatestNews } from "@/lib/news";

export default async function LatestNewsSection() {
  const articles = await getLatestNews();

  if (articles.length === 0) {
    return null;
  }

  return (
    <section
      id="news-and-media"
      aria-labelledby="news-and-media-heading"
      className="
        min-w-0 w-full
        scroll-mt-8 py-6
      "
    >
      {/* Section heading */}
      <h2
        id="news-and-media-heading"
        className="
          relative isolate mb-3 flex items-center gap-3
          overflow-hidden rounded-lg border-l-4 border-accent
          bg-linear-to-r from-secondary to-primary
          px-4 py-2.5 sm:px-5
          font-heading font-bold text-white
          text-[clamp(1.5rem,2.2vw,2rem)] leading-snug
        "
      >
        <span className="relative z-10 min-w-0">
          News &amp; Media Coverage
        </span>

        {/* Decorative olive ribbon pattern */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 overflow-hidden sm:w-40"
        >
          <span className="absolute -right-4 -top-12 h-40 w-12 rotate-[30deg] bg-white/10" />
          <span className="absolute right-10 -top-12 h-40 w-6 rotate-[30deg] bg-white/10" />
          <span className="absolute right-20 -top-12 h-40 w-1 rotate-[30deg] bg-accent/60" />
        </span>
      </h2>

      {/* Section introduction */}
      <p
        className="
          mt-4 mb-6
          text-sm leading-relaxed
          text-muted sm:text-base
        "
      >
        Explore the latest newspaper coverage of our
        initiatives and community service activities.
      </p>

      {/* Latest newspaper articles */}
      <div
        className="
          grid grid-cols-1
          gap-[clamp(1rem,2vw,1.5rem)]
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {articles.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
          />
        ))}
      </div>

      {/* View all news navigation */}
      <div className="mt-7 flex justify-center">
        <Link
          href="/news/"
          className="
            inline-flex min-h-11
            items-center justify-center
            gap-3 rounded-full
            bg-accent px-6 py-3
            text-center text-sm font-semibold
            text-secondary
            transition-colors
            hover:brightness-95
            sm:text-base
          "
        >
          View All News &amp; Media

          <span aria-hidden="true">
            &rarr;
          </span>
        </Link>
      </div>
    </section>
  );
}