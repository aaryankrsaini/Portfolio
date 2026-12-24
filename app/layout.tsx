import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { SITE_URL, degree, me, results } from "@/lib/content";
import "./globals.css";

// one family for everything, from the name on the wall to the smallest line; see fonts/OFL.txt
const text = localFont({ src: "./fonts/saini-sans.woff2", weight: "400 800", variable: "--f-text", display: "swap" });
// only seen in pick mode, so the first screen does not wait for it
const code = JetBrains_Mono({ subsets: ["latin"], weight: "500", variable: "--f-code", display: "swap", preload: false });

const title = `${me.name}, quality engineer`;
const description = `${me.name} (GitHub: aaryankrsaini) is a quality engineer in Jaipur who tests web and mobile apps and builds tools that make testing easier.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: me.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", url: "/", siteName: me.name, title, description, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: me.name }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  // the code Google Search Console gives for its "HTML tag" check
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0d1524" };

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  mainEntity: {
    "@type": "Person",
    name: me.name,
    alternateName: [me.short, "aaryankrsaini"],
    jobTitle: me.role,
    worksFor: { "@type": "Organization", name: me.company.name, url: me.company.href },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Poornima University" },
    address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
    image: `${SITE_URL}/real/aaryan.webp`,
    email: `mailto:${me.email}`,
    url: SITE_URL,
    sameAs: [me.github, me.linkedin],
    award: results.slice(1).map((r) => `${r.figure}, ${r.what}`),
    hasCredential: degree.name,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${code.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/melodrama.woff2" as="font" type="font/woff2" crossOrigin="" media="(min-width: 1000px) and (min-aspect-ratio: 1/1)" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        {children}
      </body>
    </html>
  );
}
