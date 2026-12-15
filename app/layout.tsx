import type { Metadata, Viewport } from "next";
import { Young_Serif } from "next/font/google";
import { EMAIL, SITE_URL, education, links, profile, skills } from "../lib/content";
import { themeScript } from "../lib/theme";
import "./globals.css";

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

const title = "Atharv Sinha, senior full-stack engineer (TypeScript, Node.js, React)";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Atharv Sinha",
  },
  description: profile.description,
  applicationName: "atharv.life",
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: "/" },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    firstName: "Atharv",
    lastName: "Sinha",
    title,
    description: profile.description,
    url: SITE_URL,
    siteName: "Atharv Sinha",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9ecdb" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1a3b" },
  ],
  colorScheme: "light dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Atharv Sinha",
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: title,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      givenName: "Atharv",
      familyName: "Sinha",
      url: SITE_URL,
      image: `${SITE_URL}/images/hero-portrait.jpg`,
      jobTitle: "Senior Full-Stack Engineer",
      description: profile.description,
      email: `mailto:${EMAIL}`,
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      knowsAbout: skills.flatMap((s) => s.items).slice(0, 40),
      sameAs: [links.linkedin, links.github, links.instagram, links.spotify],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {/* Liquid glass refraction: a soft turbulence warps what sits behind glass */}
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id="lg-distort" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="2.5" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="20" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
