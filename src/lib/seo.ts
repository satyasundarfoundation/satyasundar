import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

const socialImage = {
  url: "/images/branding/og-image.png",
  width: 1200,
  height: 630,
  alt: siteConfig.name,
};

export function createPageMetadata({
  title,
  description = siteConfig.description,
  path,
  image,
  imageAlt,
}: PageMetadataOptions): Metadata {
  const socialTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.name;

  const selectedImage = image
    ? {
        url: image,
        alt: imageAlt || title || siteConfig.name,
      }
    : socialImage;

  return {
    title: title ?? siteConfig.name,
    description,

    alternates: {
      canonical: path,
    },

    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      url: path,
      images: [selectedImage],
    },

    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [selectedImage.url],
    },
  };
}