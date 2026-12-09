import Link from "next/link";

import FoundationLogo from "@/components/ui/FoundationLogo";
import SocialLinks from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";

const quickLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Our Initiatives", href: "/initiatives/" },
  { label: "Contact", href: "/contact/" },
  ...(siteConfig.features.donationEnabled
    ? [{ label: "Donate", href: "/contact/" }]
    : []),
];

const focusAreas = [
  {
    label: "Educational Support",
    href: "/initiatives/mission-vidya/",
  },
  {
    label: "Medical Camps & Healthcare",
    href: "/initiatives/healthcare/",
  },
  {
    label: "Food Distribution",
    href: "/initiatives/food-distribution/",
  },
  {
    label: "Women Empowerment",
    href: "/initiatives/women-empowerment/",
  },
  {
    label: "Temple & Cultural Support",
    href: "/initiatives/cultural-activities/",
  },
] as const;

const contactItems = [
  {
    id: "address",
    value: siteConfig.contact.address,
    href: "",
    icon: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    id: "phone",
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`,
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2L8.6 11a16 16 0 0 0 4.4 4.4l1.3-1.3a2 2 0 0 1 2-.6l3 .5a2 2 0 0 1 2 1.9Z" />
    ),
  },
  {
    id: "email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    id: "website",
    value: siteConfig.url
      .replace(/^https?:\/\//, "")
      .replace(/\/$/, ""),
    href: siteConfig.url,
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
  },
];

const headingStyles = `
  mb-5 text-sm font-bold uppercase
  tracking-[0.15em] text-background
  sm:mb-7 sm:text-base
`;

const linkStyles = `
  inline-flex min-h-11 items-center
  leading-relaxed text-background/85
  transition-colors hover:text-accent
`;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const availableContacts = contactItems.filter(
    (item) => item.value.trim() !== ""
  );

  return (
    <footer className="w-full bg-secondary text-background">
      <div
        className="
          mx-auto w-full max-w-[1920px]
          px-gutter
        "
      >
        {/* Main footer content */}
        <div
          className="
            grid grid-cols-1
            gap-[clamp(2rem,4vw,5rem)]
            py-[clamp(3rem,6vw,7rem)]
sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
    xl:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.5fr)]
          "
        >
          {/* Foundation information */}
          <div className="min-w-0">
            <FoundationLogo variant="footer" />

            <p
              className="
                mt-6 max-w-sm
                text-base leading-relaxed
                text-background/85
              "
            >
              Dedicated to uplifting communities through
              education, healthcare, food support and
              social initiatives.
            </p>

            <p
              className="
                mt-6 font-serif text-lg
                italic leading-relaxed text-accent
              "
            >
              Together for Education, Care &amp; Change.
            </p>
          </div>

          {/* Quick links */}
          <nav
            aria-labelledby="footer-quick-links"
            className="min-w-0"
          >
            <h2
              id="footer-quick-links"
              className={headingStyles}
            >
              Quick Links
            </h2>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={linkStyles}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Focus areas */}
          <nav
            aria-labelledby="footer-focus-areas"
            className="min-w-0"
          >
            <h2
              id="footer-focus-areas"
              className={headingStyles}
            >
              Focus Areas
            </h2>

            <ul>
              {focusAreas.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className={linkStyles}
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact information */}
          <div className="min-w-0">
            <h2 className={headingStyles}>
              Contact Us
            </h2>

            <address className="not-italic">
              {availableContacts.length > 0 ? (
                <ul className="space-y-3">
                  {availableContacts.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-3"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-accent"
                      >
                        {item.icon}
                      </svg>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="
                            min-w-0 wrap-anywhere
                            leading-relaxed
                            text-background/85
                            transition-colors
                            hover:text-accent
                          "
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span
                          className="
                            min-w-0 wrap-anywhere
                            leading-relaxed
                            text-background/85
                          "
                        >
                          {item.value}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="leading-relaxed text-background/85">
                  Contact information will be available soon.
                </p>
              )}
            </address>

            {/* Reusable social media component */}
            <SocialLinks
              variant="footer"
              className="mt-7"
            />
          </div>
        </div>

        {/* Copyright and legal information */}
        <div
          className="
            flex flex-col gap-4
            border-t border-background/15
            py-6 text-sm
            leading-relaxed text-background/80
            lg:flex-row lg:items-center
            lg:justify-between
          "
        >
          <p>
            &copy; {currentYear} {siteConfig.name}.
            All rights reserved.
          </p>

          {/* Enable links after legal pages are created */}
          <div className="flex flex-wrap items-center gap-3">
            <span>Privacy Policy</span>
            <span aria-hidden="true">&middot;</span>
            <span>Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
}