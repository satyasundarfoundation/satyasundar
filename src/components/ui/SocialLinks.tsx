
import { siteConfig } from "@/config/site";

interface SocialLinksProps {
  variant?: "header" | "footer";
  className?: string;
}

const socialLinks = [
  {
    label: "WhatsApp",
    href: siteConfig.socialLinks.whatsapp,
    showWithoutLink: false,
    icon: (
      <>
        <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L3 21l1.6-4.8a8.5 8.5 0 1 1 15.9-4.4Z" />
        <path d="M8 7.5c-2 3.5 3 8.5 6.5 7l1.5-1.5-3-1.5-1 1c-1.5-.5-2.5-1.5-3-3l1-1-1.5-2Z" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: siteConfig.socialLinks.instagram,
    showWithoutLink: true,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: siteConfig.socialLinks.facebook,
    showWithoutLink: false,
    icon: (
      <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8" />
    ),
  },
  {
    label: "YouTube",
    href: siteConfig.socialLinks.youtube,
    showWithoutLink: false,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="4" />
        <path d="m10 9 5 3-5 3Z" />
      </>
    ),
  },
];

const variantStyles = {
  header: {
    container: "gap-0",
    item: "rounded-md text-background/90",
    iconSize: 18,
  },
  footer: {
    container: "gap-3",
    item: `
      rounded-full border
      border-background/30 text-background
    `,
    iconSize: 20,
  },
} as const;

export default function SocialLinks({
  variant = "footer",
  className = "",
}: SocialLinksProps) {
  const styles = variantStyles[variant];

  const availableSocialLinks = socialLinks.filter(
    (social) =>
      social.href.trim() !== "" ||
      social.showWithoutLink
  );

  if (availableSocialLinks.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Social media"
      className={`
        flex flex-wrap items-center
        ${styles.container}
        ${className}
      `}
    >
      {availableSocialLinks.map((social) => {
        const href = social.href.trim();

        const icon = (
          <svg
            width={styles.iconSize}
            height={styles.iconSize}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {social.icon}
          </svg>
        );

        const itemClassName = `
          inline-flex size-11 shrink-0
          items-center justify-center
          ${styles.item}
        `;

        return (
          <li key={social.label}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className={`
                  ${itemClassName}
                  transition-colors
                  hover:border-accent
                  hover:text-accent
                `}
              >
                {icon}
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${social.label} — link coming soon`}
                title={`${social.label} — coming soon`}
                className={itemClassName}
              >
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
