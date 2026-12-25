import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, Familjen_Grotesk } from "next/font/google";
import { Cursor } from "../components/cursor";
import { EMAIL, SITE_URL, education, links, profile, skills } from "../lib/content";
import { themeScript } from "../lib/theme";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Only for the job title in the nav bar
const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
  style: "italic",
  display: "swap",
});

const title = "Atharv Sinha | Senior Full-Stack Engineer (TypeScript, Node.js, React)";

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
  // Title and description fall back to each page's Open Graph ones
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#17181b" },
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
      jobTitle: profile.title,
      description: profile.description,
      email: `mailto:${EMAIL}`,
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      knowsAbout: skills.flatMap((s) => s.items).slice(0, 40),
      sameAs: [links.linkedin, links.github, links.instagram, links.spotify],
    },
  ],
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${bricolage.variable} ${familjen.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-page text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <div id="page">{children}</div>
        {modal}
        <Cursor />
      </body>
    </html>
  );
}
