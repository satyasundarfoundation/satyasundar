import Image from "next/image";
import Link from "next/link";

import type { NewsArticle } from "@/types/news";

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(article.publishedDate));

  return (
    <article
      className="
        group flex h-full min-w-0 flex-col
        overflow-hidden rounded-card
        border border-border
        bg-surface shadow-card
      "
    >
      {/* Newspaper clipping */}
      <Link
        href={`/news/${article.slug}/`}
        aria-label={`Read news: ${article.title}`}
        className="
          relative block aspect-[16/10]
          overflow-hidden bg-background-alt
        "
      >
        {article.image && (
          <Image
            src={article.image}
            alt={article.imageAlt || article.title}
            fill
            sizes="
              (min-width: 1280px) 33vw,
              (min-width: 640px) 50vw,
              100vw
            "
            className="
              object-contain object-center
              p-3 transition-transform duration-500
              group-hover:scale-[1.03]
            "
          />
        )}
      </Link>

      {/* Card content */}
      <div
        className="
          flex flex-1 flex-col
          px-[clamp(1rem,1.5vw,1.5rem)]
          py-5
        "
      >
        {/* Publication and published date */}
        <div
          className="
            flex flex-wrap items-center
            justify-between gap-x-3 gap-y-2
          "
        >
          <span
            className="
              rounded-full bg-primary
              px-3 py-1
              text-xs font-medium
              text-background
              wrap-break-word
            "
          >
            {article.publication}
          </span>

          <time
            dateTime={article.publishedDate}
            className="
              inline-flex items-center gap-1.5
              text-xs text-muted
            "
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-primary"
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="2"
              />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>

            {formattedDate}
          </time>
        </div>

        {/* News headline */}
        <h3
          className="
            mt-4
            text-[clamp(1.125rem,1.3vw,1.375rem)]
            font-bold leading-snug
            text-primary wrap-break-word
          "
        >
          {article.title}
        </h3>

        {/* News summary */}
        <p
          className="
            mt-3 line-clamp-3
            text-sm leading-relaxed
            text-muted wrap-break-word
          "
        >
          {article.description}
        </p>

        {/* Category and article navigation */}
        <div className="mt-auto pt-5">
          <div
            className="
              flex flex-wrap items-center
              justify-between gap-x-3
              border-t border-border pt-2
            "
          >
            <span
              className="
                text-xs font-medium
                text-primary
              "
            >
              {article.category}
            </span>

            <Link
              href={`/news/${article.slug}/`}
              aria-label={`Read more: ${article.title}`}
              className="
                inline-flex min-h-11
                items-center gap-2
                text-sm font-medium text-primary
                transition-colors hover:underline
              "
            >
              Read More

              <span
                aria-hidden="true"
                className="text-accent"
              >
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}