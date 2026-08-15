import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-pixel",
  subsets: ["latin"],
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixel-sub",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atharv.life"),
  title: "Atharv Sinha | Senior Full-Stack Software Engineer & Technical Pod Lead",
  description: "Portfolio of Atharv Sinha: Senior Full-Stack Software Engineer & Technical Pod Lead specializing in full-stack web applications, scalable cloud infrastructure, and robust backend workflows. Discover tech stack matrix, interactive resume, indie music releases, and scuba adventures.",
  keywords: ["Atharv Sinha", "Senior Software Engineer", "Full-Stack Developer", "Pod Lead", "TypeScript", "React", "Node.js", "Go", "Python", "Next.js", "Indie Musician", "Scuba Diving"],
  authors: [{ name: "Atharv Sinha", url: "https://atharv.life" }],
  openGraph: {
    title: "Atharv Sinha | Senior Full-Stack Software Engineer & Technical Pod Lead",
    description: "Portfolio of Atharv Sinha: Senior Full-Stack Software Engineer & Technical Pod Lead specializing in full-stack web applications, scalable cloud infrastructure, and robust backend workflows. Discover tech stack matrix, interactive resume, indie music releases, and scuba adventures.",
    url: "https://atharv.life",
    siteName: "Atharv Sinha Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atharv Sinha | Senior Full-Stack Software Engineer & Technical Pod Lead",
    description: "Portfolio of Atharv Sinha: Senior Full-Stack Software Engineer & Technical Pod Lead specializing in full-stack web applications, scalable cloud infrastructure, and robust backend workflows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceMono.variable} ${pixelifySans.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  var vibe = localStorage.getItem('vibe') || 'modern';
                  
                  if (theme === 'light') {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }

                  if (vibe === 'modern') {
                    document.documentElement.classList.add('vibe-modern');
                    document.documentElement.classList.remove('vibe-80s');
                  } else {
                    document.documentElement.classList.add('vibe-80s');
                    document.documentElement.classList.remove('vibe-modern');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

