
import { siteConfig } from "@/config/site";

export default function OrganizationJsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url.replace(/\/+$/, "")}/#organization`,

    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,

    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,

    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },

    sameAs: Object.values(siteConfig.socialLinks).filter(
      (url) => url.trim().length > 0
    ),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}
