import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";

interface FoundationLogoProps {
  variant?: "header" | "footer";
  className?: string;
  onClick?: () => void;
}

export default function FoundationLogo({
  variant = "header",
  className = "",
  onClick,
}: FoundationLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} - Home`}
      onClick={onClick}
      className={`
        inline-block min-w-0 max-w-full
        ${className}
      `}
    >
      {variant === "header" ? (
        /* Header foundation logo */
        <Image
          src="/images/branding/foundation-logo.png"
          alt={siteConfig.name}
          width={1300}
          height={373}
          preload
          sizes="
            (max-width: 640px) 200px,
            (max-width: 1024px) 260px,
            320px
          "
          className="
            block h-auto
            w-[clamp(12rem,20vw,20rem)]
            max-w-full object-contain
          "
        />
      ) : (
        /* Footer foundation logo */
        <Image
          src="/images/branding/foundation-footer-logo.png"
          alt={siteConfig.name}
          width={1300}
          height={373}
          sizes="
            (max-width: 640px) 240px,
            (max-width: 1024px) 280px,
            320px
          "
          className="
            block h-auto
            w-[clamp(15rem,20vw,20rem)]
            max-w-full object-contain
          "
        />
      )}
    </Link>
  );
}