import type { Metadata } from "next";
import { Montserrat, Poppins, Lora } from "next/font/google";
import type { ReactNode } from "react";

import StoreProvider from "@/providers/StoreProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

import "./globals.css";

/* Headings */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

/* Body, navigation and buttons */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* Quotations and decorative italic text */
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  icons: {
    icon: [
      {
        url: "/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`
        ${montserrat.variable}
        ${poppins.variable}
        ${lora.variable}
      `}
    >
      <body className="min-h-dvh antialiased">
        <StoreProvider>
          <div className="flex min-h-dvh flex-col">
            <Header />

            <div className="min-w-0 flex-1">
              {children}
            </div>

            <Footer />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}