
import Link from "next/link";

import SocialLinks from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description: `Contact ${siteConfig.name} to learn more about our initiatives, volunteering and donation opportunities.`,
  path: "/contact/",
});

const contactItems = [
  {
    id: "address",
    title: "Visit Us",
    description: siteConfig.contact.address,
    href: "",
    action: "",
    icon: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    id: "phone",
    title: "Call Us",
    description: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`,
    action: "Call Now",
    icon: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72l.5 3.05a2 2 0 0 1-.57 1.73l-1.27 1.27a16 16 0 0 0 6.5 6.5l1.27-1.27a2 2 0 0 1 1.73-.57l3.05.5A2 2 0 0 1 22 16.92Z" />
    ),
  },
  {
    id: "email",
    title: "Email Us",
    description: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    action: "Send Email",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
].filter((item) => item.description.trim().length > 0);

export default function ContactPage() {
  return (
    <main>
      {/* Page introduction */}
      <section
        aria-labelledby="contact-heading"
        className="bg-secondary py-section text-background"
      >
        <div className="mx-auto w-full max-w-[1920px] px-gutter">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-sm"
          >
            <ol className="flex flex-wrap items-center gap-3">
              <li>
                <Link
                  href="/"
                  className="
                    text-background/80
                    transition-colors hover:text-accent
                  "
                >
                  Home
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li
                aria-current="page"
                className="text-accent"
              >
                Contact Us
              </li>
            </ol>
          </nav>

          <p
            className="
              mb-4 text-sm font-semibold
              uppercase tracking-[0.2em]
              text-accent
            "
          >
            Get in Touch
          </p>

          <h1
            id="contact-heading"
            className="
              max-w-4xl font-serif font-bold
              text-[clamp(2.5rem,5vw,5rem)]
              leading-tight text-balance
            "
          >
            Together, we can make a{" "}
            <span className="italic text-accent">
              difference.
            </span>
          </h1>

          <p
            className="
              mt-6 max-w-2xl
              text-[clamp(1rem,1.3vw,1.25rem)]
              leading-relaxed text-background/85
            "
          >
            Connect with our foundation to learn more
            about our initiatives, volunteering
            opportunities and ways to support
            communities in need.
          </p>
        </div>
      </section>

      {/* Contact information */}
      <section
        aria-labelledby="contact-information-heading"
        className="bg-background py-section"
      >
        <div className="mx-auto w-full max-w-[1920px] px-gutter">
          <div className="mb-10 text-center">
            <p
              className="
                mb-3 text-sm font-semibold
                uppercase tracking-[0.2em]
                text-primary
              "
            >
              Contact Information
            </p>

            <h2
              id="contact-information-heading"
              className="
                font-serif font-bold
                text-[clamp(1.875rem,3vw,3.5rem)]
                leading-tight text-foreground
              "
            >
              Let&apos;s connect
            </h2>

            <p
              className="
                mx-auto mt-4 max-w-2xl
                leading-relaxed text-muted
              "
            >
              We would love to hear from you.
              Reach out to our team using the
              contact details below.
            </p>
          </div>

          <div
            className="
              grid grid-cols-1
              gap-[clamp(1rem,2vw,2rem)]
              md:grid-cols-2 lg:grid-cols-3
            "
          >
            {contactItems.map((item) => (
              <article
                key={item.id}
                className="
                  flex min-w-0 flex-col
                  items-start rounded-card
                  border border-border
                  bg-surface p-[clamp(1.5rem,3vw,2.5rem)]
                  shadow-card
                "
              >
                <div
                  className="
                    mb-6 flex size-14
                    items-center justify-center
                    rounded-full bg-primary
                    text-background
                  "
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {item.icon}
                  </svg>
                </div>

                <h3
                  className="
                    mb-3 font-serif text-2xl
                    font-bold text-foreground
                  "
                >
                  {item.title}
                </h3>

                {item.id === "address" ? (
                  <address
                    className="
                      wrap-anywhere not-italic
                      leading-relaxed text-muted
                    "
                  >
                    {item.description}
                  </address>
                ) : (
                  <p
                    className="
                      wrap-anywhere
                      leading-relaxed text-muted
                    "
                  >
                    {item.description}
                  </p>
                )}

                {item.href && (
                  <a
                    href={item.href}
                    className="
                      mt-5 inline-flex min-h-11
                      items-center gap-2
                      font-semibold text-primary
                      transition-colors
                      hover:text-secondary
                    "
                  >
                    {item.action}

                    <span aria-hidden="true">
                      &rarr;
                    </span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer and donation support */}
      <section
        aria-labelledby="support-heading"
        className="bg-background-alt py-section"
      >
        <div
          className="
            mx-auto grid w-full max-w-[1920px]
            grid-cols-1 items-center
            gap-[clamp(2rem,5vw,5rem)]
            px-gutter lg:grid-cols-2
          "
        >
          <div className="min-w-0">
            <p
              className="
                mb-3 text-sm font-semibold
                uppercase tracking-[0.2em]
                text-primary
              "
            >
              Make a Difference
            </p>

            <h2
              id="support-heading"
              className="
                font-serif font-bold
                text-[clamp(1.875rem,3vw,3.5rem)]
                leading-tight text-foreground
              "
            >
              Your support can transform lives.
            </h2>

            <p
              className="
                mt-5 max-w-xl
                leading-relaxed text-muted
              "
            >
              Whether you wish to volunteer,
              contribute or collaborate with us,
              every act of kindness helps create
              meaningful change in our communities.
            </p>

            <Link
              href="/#initiatives"
              className="
                mt-7 inline-flex min-h-12
                items-center justify-center
                rounded-full border border-primary
                px-7 py-3 font-semibold
                text-primary transition-colors
                hover:bg-primary hover:text-background
              "
            >
              Explore Our Initiatives
            </Link>
          </div>

          <div
            className="
              min-w-0 rounded-card bg-secondary
              p-[clamp(1.5rem,4vw,3.5rem)]
              text-background shadow-card
            "
          >
            <h3
              className="
                font-serif font-bold
                text-[clamp(1.5rem,2.5vw,2.5rem)]
              "
            >
              Volunteer or Donate
            </h3>

            <p
              className="
                mt-4 leading-relaxed
                text-background/85
              "
            >
              Get in touch with our team to learn
              how you can contribute to our
              foundation&apos;s mission.
            </p>

            {siteConfig.contact.email && (
              <a
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                  "Volunteer or Donation Enquiry"
                )}`}
                className="
                  mt-6 inline-flex min-h-12
                  items-center justify-center
                  rounded-full bg-accent
                  px-7 py-3 font-semibold
                  text-secondary transition-colors
                  hover:brightness-95
                "
              >
                Contact Our Team
              </a>
            )}

            <div className="mt-8 border-t border-background/20 pt-6">
              <p className="mb-4 text-sm font-semibold">
                Follow our journey
              </p>

              <SocialLinks variant="footer" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
