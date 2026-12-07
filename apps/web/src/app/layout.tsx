import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, Press_Start_2P } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { TooltipEscape } from "@/components/atoms/TooltipEscape";
import { BackToTop } from "@/components/organisms/BackToTop";
import { MusicToggle } from "@/components/organisms/MusicToggle";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { SiteHeader } from "@/components/organisms/SiteHeader";
import { RouteGear } from "@/components/organisms/spec-machine/RouteGear";
import { SITE_CONFIG } from "@/constants/config";
import { LINKS } from "@/content/site";
import "./globals.css";

// Bricolage Grotesque for headlines, Archivo for body text, Press Start 2P for the header wordmark only.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap" });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
const pixel = Press_Start_2P({ variable: "--font-press-start", weight: "400", subsets: ["latin"], display: "swap" });

const title = `${SITE_CONFIG.author} | Product Analyst`;
const { description } = SITE_CONFIG;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: { default: title, template: `%s | ${SITE_CONFIG.author}` },
  description,
  authors: [{ name: SITE_CONFIG.author, url: LINKS.linkedin }],
  creator: SITE_CONFIG.author,
  keywords: [
    "Shendy Putra Perdana Yohansah",
    "Product Analyst",
    "Frontend Engineer",
    "Full Stack Engineer",
    "HR Tech",
    "FinTech",
    "PRD",
    "Spec-driven development",
    "Indonesia",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: SITE_CONFIG.locale, url: SITE_CONFIG.url, siteName: SITE_CONFIG.author, title, description },
  twitter: { card: "summary_large_image", title, description, creator: "@shendyppy" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.author,
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}${SITE_CONFIG.profileImage}`,
  jobTitle: "Product Analyst",
  description,
  email: `mailto:${LINKS.email}`,
  sameAs: [LINKS.github, LINKS.linkedin, LINKS.instagram],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${bricolage.variable} ${pixel.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-foreground focus:px-4 focus:py-2 focus:text-surface"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <TooltipEscape />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BackToTop />
        <MusicToggle />
        <RouteGear />
        <Analytics />
      </body>
    </html>
  );
}
