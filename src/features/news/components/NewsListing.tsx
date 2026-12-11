"use client";

import { useState } from "react";

import NewsCard from "@/features/news/components/NewsCard";
import {
  NEWS_CATEGORIES,
  type NewsArticle,
  type NewsCategory,
} from "@/types/news";

interface NewsListingProps {
  articles: NewsArticle[];
}

type CategoryFilter = "All" | NewsCategory;

const CATEGORIES: CategoryFilter[] = [
  "All",
  ...NEWS_CATEGORIES,
];

const ARTICLES_PER_PAGE = 6;

export default function NewsListing({
  articles,
}: NewsListingProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");

  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter(
          (article) =>
            article.category === selectedCategory
        );

  const totalPages = Math.ceil(
    filteredArticles.length / ARTICLES_PER_PAGE
  );

  const activePage = Math.min(
    currentPage,
    Math.max(1, totalPages)
  );

  const startIndex =
    (activePage - 1) * ARTICLES_PER_PAGE;

  const visibleArticles = filteredArticles.slice(
    startIndex,
    startIndex + ARTICLES_PER_PAGE
  );

  const handleCategoryChange = (
    category: CategoryFilter
  ) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) {
      return;
    }

    setCurrentPage(page);
  };

  return (
    <section
      aria-label="Newspaper articles"
      className="min-w-0"
    >
      {/* Category filters */}
      <div
        role="group"
        aria-label="Filter news by category"
        className="
          mb-6 flex flex-wrap
          justify-center gap-2 sm:gap-3
        "
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={
              selectedCategory === category
            }
            onClick={() =>
              handleCategoryChange(category)
            }
            className={`
              inline-flex min-h-11
              items-center justify-center
              rounded-full border
              px-4 py-2
              text-sm font-medium
              transition-colors
              ${
                selectedCategory === category
                  ? "border-primary bg-primary text-white"
                  : "border-primary/30 bg-surface text-primary hover:bg-primary/10"
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Article count */}
      <p
        aria-live="polite"
        className="mb-4 text-sm text-muted"
      >
        {filteredArticles.length > 0
          ? `Showing ${startIndex + 1}–${Math.min(
              startIndex + ARTICLES_PER_PAGE,
              filteredArticles.length
            )} of ${filteredArticles.length} ${
              filteredArticles.length === 1
                ? "article"
                : "articles"
            }`
          : "0 articles"}
      </p>

      {/* News cards */}
      {visibleArticles.length > 0 ? (
        <div
          className="
            grid grid-cols-1
            gap-[clamp(1rem,2vw,1.5rem)]
            sm:grid-cols-2 lg:grid-cols-3
          "
        >
          {visibleArticles.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
            />
          ))}
        </div>
      ) : (
        /* Empty state */
        <div
          className="
            rounded-card border border-border
            bg-surface px-6 py-12
            text-center
          "
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mx-auto text-primary"
          >
            <path d="M4 22h16a2 2 0 0 0 2-2V6h-4" />
            <path d="M4 22a2 2 0 0 1-2-2V2h16v18a2 2 0 0 0 2 2" />
            <path d="M6 6h8M6 10h8M6 14h8M6 18h5" />
          </svg>

          <h2
            className="
              mt-4 font-heading
              text-lg font-bold text-primary
            "
          >
            No News Articles Found
          </h2>

          <p className="mt-2 text-sm text-muted">
            {selectedCategory === "All"
              ? "Newspaper coverage and media updates will be available here soon."
              : `No articles are currently available under ${selectedCategory}.`}
          </p>

          {selectedCategory !== "All" && (
            <button
              type="button"
              onClick={() =>
                handleCategoryChange("All")
              }
              className="
                mt-5 inline-flex min-h-11
                items-center justify-center
                rounded-full bg-primary
                px-5 py-2
                text-sm font-medium text-white
                hover:bg-secondary
              "
            >
              View All Articles
            </button>
          )}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="News pagination"
          className="
            mt-8 flex flex-wrap
            items-center justify-center gap-2
          "
        >
          {/* Previous page */}
          <button
            type="button"
            onClick={() =>
              handlePageChange(activePage - 1)
            }
            disabled={activePage === 1}
            aria-label="Previous page"
            className="
              inline-flex size-11
              items-center justify-center
              rounded-lg border border-primary/30
              bg-surface text-primary
              hover:bg-primary/10
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            <span aria-hidden="true">&larr;</span>
          </button>

          {/* Page numbers */}
          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              aria-label={`Page ${page}`}
              aria-current={
                activePage === page
                  ? "page"
                  : undefined
              }
              className={`
                inline-flex size-11
                items-center justify-center
                rounded-lg border
                text-sm font-medium
                transition-colors
                ${
                  activePage === page
                    ? "border-primary bg-primary text-white"
                    : "border-primary/30 bg-surface text-primary hover:bg-primary/10"
                }
              `}
            >
              {page}
            </button>
          ))}

          {/* Next page */}
          <button
            type="button"
            onClick={() =>
              handlePageChange(activePage + 1)
            }
            disabled={activePage === totalPages}
            aria-label="Next page"
            className="
              inline-flex size-11
              items-center justify-center
              rounded-lg border border-primary/30
              bg-surface text-primary
              hover:bg-primary/10
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
          >
            <span aria-hidden="true">&rarr;</span>
          </button>
        </nav>
      )}
    </section>
  );
}