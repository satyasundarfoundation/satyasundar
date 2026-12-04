"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import FoundationLogo from "@/components/ui/FoundationLogo";
import SocialLinks from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  closeMobileMenu,
  toggleMobileMenu,
} from "@/store/slices/uiSlice";

const contactItems = [
  {
    label: "Banjara Hills, Hyderabad",
    href: "",
    icon: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    className: "hidden lg:inline-flex",
  },
  {
    label: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`,
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2L8.6 11a16 16 0 0 0 4.4 4.4l1.3-1.3a2 2 0 0 1 2-.6l3 .5a2 2 0 0 1 2.7 2.9Z" />
    ),
    className: "inline-flex",
  },
  {
    label: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    className: "hidden md:inline-flex",
  },
];

export default function Header() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const [activeHash, setActiveHash] = useState("");

  const isMobileMenuOpen = useAppSelector(
    (state) => state.ui.isMobileMenuOpen
  );

  // Synchronize the active homepage section.
  useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.hash);
    };

    syncHash();

    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);

    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  // Reset mobile menu when switching to desktop.
  useEffect(() => {
    const desktopMedia = window.matchMedia(
      "(min-width: 90rem)"
    );

    const handleResize = () => {
      if (desktopMedia.matches) {
        dispatch(closeMobileMenu());
      }
    };

    handleResize();

    desktopMedia.addEventListener("change", handleResize);

    return () => {
      desktopMedia.removeEventListener(
        "change",
        handleResize
      );
    };
  }, [dispatch]);

  const isActiveLink = (href: string) => {
    const [targetPath, targetHash] = href.split("#");

    const currentPath =
      pathname.replace(/\/+$/, "") || "/";

    const normalizedTarget =
      targetPath.replace(/\/+$/, "") || "/";

    if (currentPath !== normalizedTarget) {
      return false;
    }

    if (targetHash) {
      return activeHash === `#${targetHash}`;
    }

    if (normalizedTarget === "/") {
      return activeHash === "";
    }

    return true;
  };

  const handleNavigation = (href: string) => {
    const [, hash] = href.split("#");

    setActiveHash(hash ? `#${hash}` : "");

    dispatch(closeMobileMenu());
  };

  const renderNavigationLinks = () =>
    siteConfig.navigation.map(({ label, href }) => {
      const isActive = isActiveLink(href);

      return (
        <Link
          key={href}
          href={href}
          aria-current={
            isActive
              ? href.includes("#")
                ? "location"
                : "page"
              : undefined
          }
          onClick={() => handleNavigation(href)}
          className={`
            relative inline-flex min-h-11
            items-center py-2
            text-base font-medium
            transition-colors hover:text-primary
            min-[90rem]:whitespace-nowrap
            ${
              isActive
                ? "text-primary"
                : "text-foreground"
            }
          `}
        >
          {label}

          {isActive && (
            <span
              aria-hidden="true"
              className="
                absolute inset-x-0 bottom-0
                hidden h-0.5 rounded-full
                bg-accent min-[90rem]:block
              "
            />
          )}
        </Link>
      );
    });

  const renderDonateLink = () => (
    <Link
      href="/donate/"
      onClick={() => handleNavigation("/donate/")}
      className="
        inline-flex min-h-11 shrink-0
        items-center justify-center
        gap-2 rounded-full bg-accent
        px-5 py-2 text-base font-medium
        text-secondary
        whitespace-nowrap
        transition-colors hover:brightness-95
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
        className="shrink-0"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
      </svg>

      Donate Now
    </Link>
  );

  return (
    <header
      className="w-full border-b border-border bg-background"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMobileMenuOpen) {
          dispatch(closeMobileMenu());

          document
            .getElementById("mobile-menu-toggle")
            ?.focus();
        }
      }}
    >
      {/* Top contact information bar */}
      <div className="bg-secondary text-background">
        <div
          className="
            mx-auto flex w-full max-w-[1920px]
            flex-wrap items-center justify-between
            gap-x-4 pl-4 sm:pl-6 lg:pl-8 pr-gutter
          "
        >
          {/* Contact information */}
          <div
            className="
              flex min-w-0 flex-wrap
              items-center gap-x-5
              xl:gap-x-8
            "
          >
            {contactItems
              .filter((item) => item.label.trim() !== "")
              .map((item) => {
                const content = (
                  <>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="shrink-0 text-accent"
                    >
                      {item.icon}
                    </svg>

                    <span className="min-w-0 wrap-anywhere">
                      {item.label}
                    </span>
                  </>
                );

                const className = `
                  ${item.className}
                  min-h-11 items-center gap-2
                  text-xs text-background/90
                  sm:text-sm
                `;

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`
                      ${className}
                      transition-colors hover:text-accent
                    `}
                  >
                    {content}
                  </a>
                ) : (
                  <span
                    key={item.label}
                    className={className}
                  >
                    {content}
                  </span>
                );
              })}
          </div>

          {/* Reusable social media component */}
          <div className="flex items-center min-[90rem]:-mr-3">
            <span
              className="
                mr-2 hidden text-sm
                text-background/85 lg:inline
              "
            >
              Follow us
            </span>

            <SocialLinks variant="header" />
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className="
          mx-auto w-full max-w-[1920px]
          pl-4 sm:pl-6 lg:pl-8 pr-gutter
        "
      >
        <div
          className="
            flex min-h-20 items-center
            justify-between gap-4 py-4
            lg:min-h-24
            2xl:min-h-28
          "
        >
          {/* Foundation branding */}
          <FoundationLogo
            variant="header"
            className="shrink-0 max-w-[75%]"
            onClick={() => handleNavigation("/")}
          />

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="
              ml-auto hidden items-center
              gap-[clamp(1rem,1.8vw,2.5rem)]
              min-[90rem]:flex
            "
          >
            {renderNavigationLinks()}
          </nav>

          {/* Desktop donate button */}
          {siteConfig.features.donationEnabled && (
            <div
              className="
                hidden shrink-0
                min-[90rem]:block
                2xl:ml-4
              "
            >
              {renderDonateLink()}
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => dispatch(toggleMobileMenu())}
            className="
              inline-flex size-11 shrink-0
              items-center justify-center
              rounded-lg text-primary
              transition-colors
              hover:bg-background-alt
              min-[90rem]:hidden
            "
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <>
                  <path d="M6 6L18 18" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 6H20" />
                  <path d="M4 12H20" />
                  <path d="M4 18H20" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile and tablet navigation */}
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`
            flex-col gap-2
            border-t border-border
            pb-6 pt-4
            min-[90rem]:hidden
            ${isMobileMenuOpen ? "flex" : "hidden"}
          `}
        >
          {renderNavigationLinks()}

          {/* Mobile donate button */}
          {siteConfig.features.donationEnabled && (
            <div className="mt-3">
              {renderDonateLink()}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}