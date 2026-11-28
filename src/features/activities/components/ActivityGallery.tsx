
"use client";

import { useState } from "react";

import GalleryGrid from "@/features/activities/components/GalleryGrid";

import type {
  Activity,
  ActivityCategory,
} from "@/features/activities/data/activities";

interface ActivityGalleryProps {
  activities: readonly Activity[];
}

type GalleryCategory = "All" | ActivityCategory;

export default function ActivityGallery({
  activities,
}: ActivityGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");

  // Generate categories dynamically from available activities.
  const categories: GalleryCategory[] = [
    "All",
    ...new Set(
      activities.map((activity) => activity.category)
    ),
  ];

  // Fall back to All if the selected category is unavailable.
  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  // Filter activities based on the selected category.
  const filteredActivities =
    activeCategory === "All"
      ? activities
      : activities.filter(
          (activity) =>
            activity.category === activeCategory
        );

  return (
    <div className="min-w-0">
      {/* Category filters */}
      {categories.length > 1 && (
        <div
          role="group"
          aria-label="Filter activities by category"
          className="
            mb-6 flex flex-wrap
            items-center justify-center gap-3
          "
        >
          {categories.map((category) => {
            const isSelected =
              activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`
                  inline-flex min-h-11
                  items-center justify-center
                  rounded-full border
                  px-5 py-2.5
                  text-sm font-semibold
                  transition-colors sm:px-6
                  ${
                    isSelected
                      ? "border-primary bg-primary text-background"
                      : "border-primary bg-transparent text-primary hover:bg-background-alt"
                  }
                `}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Activity count */}
      <p
        role="status"
        className="
          mb-6 text-center
          text-sm text-muted
        "
      >
        Showing {filteredActivities.length} of{" "}
        {activities.length} activities
      </p>

      {/* Reusable gallery component */}
      <GalleryGrid activities={filteredActivities} />
    </div>
  );
}
