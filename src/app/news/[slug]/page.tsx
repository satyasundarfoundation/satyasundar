import Link from "next/link";
import { notFound } from "next/navigation";

import { createPageMetadata } from "@/lib/seo";
import { getNewsBySlug, getNewsSlugs } from "@/lib/news";
import NewsImageViewer from "@/features/news/components/NewsImageViewer";

interface NewsArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

/* Generate static pages for published news articles */
export async function generateStaticParams() {
  const slugs = await getNewsSlugs();

  return slugs.map((slug) => ({
    slug,
  }));
}

/* Generate individual article SEO metadata */
export async function generateMetadata({
  params,
}: NewsArticlePageProps) {
  const { slug } = await params;

  const article = await getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  return createPageMetadata({
    title: article.title,
    description: article.description,
    path: `/news/${article.slug}/`,
    image: article.image,
    imageAlt: article.imageAlt,
  });
}

export default async function NewsArticlePage({
  params,
}: NewsArticlePageProps) {
  const { slug } = await params;

  const article = await getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const formattedDate = new Intl.DateTimeFormat(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }
  ).format(new Date(article.publishedDate));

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
            mb-5 flex flex-wrap items-center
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

          <Link
            href="/news/"
            className="text-primary hover:underline"
          >
            News &amp; Media
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-muted wrap-break-word"
          >
            {article.title}
          </span>
        </nav>

        <article
          className="
            mx-auto min-w-0
            w-full max-w-[1000px]
          "
        >
          {/* Article heading */}
          <header className="mb-6">
            <div
              className="
                mb-4 flex flex-wrap
                items-center gap-3
              "
            >
              <span
                className="
                  rounded-full bg-primary
                  px-4 py-1.5
                  text-xs font-medium text-white
                "
              >
                {article.category}
              </span>

              <time
                dateTime={article.publishedDate}
                className="
                  inline-flex items-center gap-2
                  text-sm text-muted
                "
              >
                <svg
                  width="17"
                  height="17"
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

            <h1
              className="
                font-heading font-bold text-primary
                text-[clamp(1.5rem,3vw,2.5rem)]
                leading-tight wrap-break-word
              "
            >
              {article.title}
            </h1>

            <div
              className="
                mt-4 flex flex-wrap
                items-center gap-x-3 gap-y-2
                text-sm text-muted
              "
            >
              <span>
                Published in{" "}
                <strong className="text-primary">
                  {article.publication}
                </strong>
              </span>

              <span aria-hidden="true">&bull;</span>

              <span>{article.language}</span>
            </div>
          </header>

          {/* Newspaper clipping and image viewer */}
          <NewsImageViewer article={article} />

          {/* Article description */}
          <section
            aria-labelledby="article-description"
            className="
              mt-8 border-t border-border pt-6
            "
          >
            <h2
              id="article-description"
              className="
                font-heading font-bold text-primary
                text-[clamp(1.25rem,2vw,1.75rem)]
              "
            >
              About This Coverage
            </h2>

            <p
              className="
                mt-4 whitespace-pre-line
                text-sm leading-relaxed
                text-foreground wrap-break-word
                sm:text-base
              "
            >
              {article.description}
            </p>
          </section>

          {/* Article navigation */}
          <div
            className="
              mt-8 mb-4 flex flex-wrap
              items-center justify-between
              gap-4 border-t border-border pt-6
            "
          >
            <Link
              href="/news/"
              className="
                inline-flex min-h-11
                items-center justify-center
                gap-3 rounded-full
                bg-primary px-5 py-2.5
                text-sm font-medium text-white
                transition-colors hover:bg-secondary
              "
            >
              <span aria-hidden="true">&larr;</span>

              Back to News &amp; Media
            </Link>

            {article.sourceUrl && (
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex min-h-11
                  items-center gap-2
                  rounded-full border border-primary/30
                  px-5 py-2.5
                  text-sm font-medium text-primary
                  transition-colors hover:bg-primary/10
                "
              >
                Original Source

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 5h6v6M19 5l-9 9" />
                  <path d="M19 13v6H5V5h6" />
                </svg>
              </a>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}