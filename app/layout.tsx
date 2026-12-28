import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { ogImage, siteUrl } from "@/lib/site";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap"
});

const siteDescription =
  "PixeLift Solutions is an independent technology consulting initiative helping businesses across India, UAE and the Middle East transform operations, improve customer experiences and grow through AI, custom software and business intelligence.";

const defaultOgImage = ogImage();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PixeLift Solutions | Make Your Business Smarter. Faster. Better.",
    template: "%s | PixeLift Solutions"
  },
  description: siteDescription,
  applicationName: "PixeLift Solutions",
  keywords: [
    "AI business automation",
    "technology consulting",
    "business transformation",
    "WhatsApp automation",
    "custom software development",
    "enterprise technology consulting",
    "digital transformation",
    "Power BI dashboards",
    "ITSM solutions",
    "system integration",
    "restaurant POS software",
    "outdoor advertising SaaS",
    "India",
    "UAE",
    "Middle East"
  ],
  authors: [{ name: "PixeLift Solutions", url: siteUrl }],
  creator: "PixeLift Solutions",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PixeLift Solutions | Technology That Moves Business Forward.",
    description:
      "AI-powered business transformation and technology consulting for small and medium businesses and growing enterprises across India, UAE and the Middle East.",
    url: "/",
    siteName: "PixeLift Solutions",
    type: "website",
    locale: "en_US",
    images: [defaultOgImage]
  },
  twitter: {
    card: "summary_large_image",
    title: "PixeLift Solutions | Technology That Moves Business Forward.",
    description:
      "AI-powered business transformation and technology consulting for small and medium businesses and growing enterprises across India, UAE and the Middle East.",
    images: [defaultOgImage]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true }
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101B32",
  colorScheme: "light"
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "PixeLift Solutions",
  url: siteUrl,
  description: siteDescription,
  slogan: "Technology That Moves Business Forward.",
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Place", name: "Middle East" }
  ],
  knowsAbout: [
    "AI business automation",
    "WhatsApp business automation",
    "Customer support automation",
    "Business intelligence and Power BI dashboards",
    "Digital transformation consulting",
    "Custom web and mobile applications",
    "SaaS product development",
    "System integration",
    "Application modernisation",
    "IT Service Management",
    "Digital growth strategy"
  ],
  ...(process.env.NEXT_PUBLIC_CONTACT_EMAIL ? { email: process.env.NEXT_PUBLIC_CONTACT_EMAIL } : {})
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={instrumentSans.variable}
    >
      <body id="top">
        <a className="skipLink" href="#main-content">
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
