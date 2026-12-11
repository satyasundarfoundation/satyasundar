"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { NewsArticle } from "@/types/news";

interface NewsImageViewerProps {
  article: NewsArticle;
}

export default function NewsImageViewer({
  article,
}: NewsImageViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(100);

  const images = [
    {
      id: article.id,
      image: article.image,
      alt: article.imageAlt || article.title,
    },
    ...article.gallery,
  ].filter((item) => Boolean(item.image));

  if (images.length === 0) {
    return null;
  }

  const activeImage = images[activeIndex] || images[0];

  const openViewer = (index: number) => {
    setActiveIndex(index);
    setZoom(100);
    dialogRef.current?.showModal();
  };

  const closeViewer = () => {
    dialogRef.current?.close();
  };

  const selectImage = (index: number) => {
    setActiveIndex(index);
    setZoom(100);
  };

  const previousImage = () => {
    selectImage(
      (activeIndex - 1 + images.length) % images.length
    );
  };

  const nextImage = () => {
    selectImage((activeIndex + 1) % images.length);
  };

  return (
    <div className="min-w-0">
      {/* Main newspaper clipping */}
      <button
        type="button"
        onClick={() => openViewer(0)}
        aria-label={`Enlarge newspaper clipping: ${article.title}`}
        className="
          group relative block w-full
          overflow-hidden rounded-card
          border border-border bg-background-alt
          cursor-zoom-in
        "
      >
        <div className="relative aspect-[16/10]">
          <Image
            src={images[0].image}
            alt={images[0].alt}
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-contain p-4"
          />
        </div>

        <span
          className="
            absolute bottom-4 right-4
            inline-flex min-h-11 items-center
            gap-2 rounded-full
            bg-secondary px-4 py-2
            text-sm font-medium text-background
            shadow-card
          "
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 3H5a2 2 0 0 0-2 2v3" />
            <path d="M16 3h3a2 2 0 0 1 2 2v3" />
            <path d="M21 16v3a2 2 0 0 1-2 2h-3" />
            <path d="M3 16v3a2 2 0 0 0 2 2h3" />
          </svg>

          View Clipping
        </span>
      </button>

      {/* Additional newspaper clippings */}
      {images.length > 1 && (
        <div
          className="
            mt-4 grid grid-cols-3 gap-3
            sm:grid-cols-4 lg:grid-cols-5
          "
        >
          {images.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openViewer(index)}
              aria-label={`Enlarge clipping ${index + 1}`}
              className="
                relative aspect-[4/3]
                overflow-hidden rounded-lg
                border border-border
                bg-surface
                cursor-zoom-in
                transition-colors hover:border-primary
              "
            >
              <Image
                src={item.image}
                alt={item.alt || article.title}
                fill
                sizes="160px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}

      {/* Newspaper viewer dialog */}
      <dialog
        ref={dialogRef}
        aria-label="Newspaper clipping viewer"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeViewer();
          }
        }}
        onKeyDown={(event) => {
          if (images.length > 1) {
            if (event.key === "ArrowLeft") {
              previousImage();
            }

            if (event.key === "ArrowRight") {
              nextImage();
            }
          }
        }}
        className="
          fixed inset-0 m-auto
          w-[calc(100%-1rem)] max-w-6xl
          max-h-[90dvh]
          overflow-y-auto rounded-2xl
          border border-border
          bg-background text-foreground
          shadow-card backdrop:bg-black/75
        "
      >
        {/* Viewer header */}
        <div
          className="
            flex items-center justify-between
            gap-4 border-b border-border
            px-4 py-3 sm:px-6
          "
        >
          <div className="min-w-0">
            <h2
              className="
                font-bold text-primary
                text-base sm:text-lg
              "
            >
              Newspaper Clipping
            </h2>

            <p className="mt-1 text-xs text-muted sm:text-sm">
              {article.publication}
              {" · "}
              {activeIndex + 1} of {images.length}
            </p>
          </div>

          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close newspaper viewer"
            className="
              inline-flex size-11 shrink-0
              items-center justify-center
              rounded-full text-primary
              hover:bg-background-alt
            "
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Zoom controls */}
        <div
          className="
            flex flex-wrap items-center
            justify-center gap-3
            border-b border-border p-3
          "
        >
          <button
            type="button"
            onClick={() =>
              setZoom((value) => Math.max(100, value - 25))
            }
            disabled={zoom <= 100}
            aria-label="Zoom out"
            className="
              size-11 rounded-lg border border-border
              text-xl text-primary
              hover:bg-background-alt
              disabled:opacity-40
            "
          >
            &minus;
          </button>

          <span
            aria-live="polite"
            className="
              min-w-14 text-center
              text-sm font-medium text-primary
            "
          >
            {zoom}%
          </span>

          <button
            type="button"
            onClick={() =>
              setZoom((value) => Math.min(250, value + 25))
            }
            disabled={zoom >= 250}
            aria-label="Zoom in"
            className="
              size-11 rounded-lg border border-border
              text-xl text-primary
              hover:bg-background-alt
              disabled:opacity-40
            "
          >
            +
          </button>

          <button
            type="button"
            onClick={() => setZoom(100)}
            className="
              min-h-11 rounded-lg
              px-4 text-sm font-medium
              text-primary hover:bg-background-alt
            "
          >
            Reset
          </button>
        </div>

        {/* Enlarged newspaper image */}
        <div className="relative bg-background-alt p-3 sm:p-5">
          <div
            className="
              max-h-[55dvh] overflow-auto
              rounded-lg bg-surface
            "
          >
            <div
              className="relative aspect-[4/3]"
              style={{ width: `${zoom}%` }}
            >
              <Image
                src={activeImage.image}
                alt={activeImage.alt || article.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Previous and next controls */}
          {images.length > 1 && (
            <div className="mt-3 flex justify-between gap-3">
              <button
                type="button"
                onClick={previousImage}
                className="
                  min-h-11 rounded-full
                  bg-primary px-5
                  text-sm font-medium text-background
                  hover:brightness-95
                "
              >
                &larr; Previous
              </button>

              <button
                type="button"
                onClick={nextImage}
                className="
                  min-h-11 rounded-full
                  bg-primary px-5
                  text-sm font-medium text-background
                  hover:brightness-95
                "
              >
                Next &rarr;
              </button>
            </div>
          )}
        </div>

        {/* Viewer thumbnail navigation */}
        {images.length > 1 && (
          <div
            className="
              flex justify-center gap-3
              overflow-x-auto
              border-t border-border p-4
            "
          >
            {images.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectImage(index)}
                aria-label={`View clipping ${index + 1}`}
                aria-pressed={activeIndex === index}
                className={`
                  relative h-16 w-24 shrink-0
                  overflow-hidden rounded-lg
                  border-2 bg-surface
                  sm:h-20 sm:w-28
                  ${
                    activeIndex === index
                      ? "border-primary"
                      : "border-border"
                  }
                `}
              >
                <Image
                  src={item.image}
                  alt={item.alt || article.title}
                  fill
                  sizes="112px"
                  className="object-contain p-1"
                />
              </button>
            ))}
          </div>
        )}
      </dialog>
    </div>
  );
}