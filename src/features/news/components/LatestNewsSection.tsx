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
      <div
        className="
          relative overflow-hidden
          rounded-lg bg-primary
          px-4 py-3 sm:px-6
        "
      >
        <h2
          id="news-and-media-heading"
          className="
            flex items-center gap-3
            font-heading font-bold
            text-[clamp(1.25rem,2vw,1.875rem)]
            leading-snug text-background
          "
        >
          <span
            aria-hidden="true"
            className="
              h-7 w-1 shrink-0
              rounded-full bg-accent
            "
          />

          News &amp; Media Coverage
        </h2>
      </div>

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