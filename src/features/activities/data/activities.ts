
export type ActivityCategory =
  | "Education"
  | "Healthcare"
  | "Food Support"
  | "Women Empowerment"
  | "Martial Arts"
  | "Culture";

export type ActivityLayout =
  | "standard"
  | "wide"
  | "tall";

export interface Activity {
  id: string;
  title: string;
  category: ActivityCategory;
  description: string;
  image: string;
  imageAlt: string;
  layout: ActivityLayout;
  featured: boolean;
  isPlaceholder: boolean;
}

export const activities: Activity[] = [
  {
    id: "mission-vidya-group",
    title: "Mission Vidya 2026",
    category: "Education",
    description: "School bags & books distribution",
    image: "/images/placeholders/activity-vidya-group.webp",
    imageAlt: "",
    layout: "wide",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "mission-vidya-support",
    title: "Mission Vidya 2026",
    category: "Education",
    description: "Supporting every child's education",
    image: "/images/placeholders/activity-vidya-support.webp",
    imageAlt: "",
    layout: "standard",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "medical-registration",
    title: "Medical Camp",
    category: "Healthcare",
    description: "Registration & patient care",
    image: "/images/placeholders/activity-medical-registration.webp",
    imageAlt: "",
    layout: "standard",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "mega-medical-camp",
    title: "Free Mega Medical Camp",
    category: "Healthcare",
    description: "Health screenings & consultations",
    image: "/images/placeholders/activity-mega-medical.webp",
    imageAlt: "",
    layout: "tall",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "food-distribution",
    title: "Food Distribution",
    category: "Food Support",
    description: "Essential support for families",
    image: "/images/placeholders/activity-food.webp",
    imageAlt: "",
    layout: "standard",
    featured: true,
    isPlaceholder: true,
  },
  {
    id: "education-support",
    title: "Education Support",
    category: "Education",
    description: "Bright minds, brighter futures",
    image: "/images/placeholders/activity-education.webp",
    imageAlt: "",
    layout: "standard",
    featured: true,
    isPlaceholder: true,
  },
];

export const featuredActivities = activities.filter(
  (activity) => activity.featured
);
