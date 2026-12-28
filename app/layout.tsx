import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap"
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap"
});

const siteDescription =
  "PixelLift Solutions is an independent technology consulting initiative helping businesses across India, UAE and the Middle East transform operations, improve customer experiences and grow through AI, custom software and business intelligence.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PixelLift Solutions | Make Your Business Smarter. Faster. Better.",
    template: "%s | PixelLift Solutions"
  },
  description: siteDescription,
  applicationName: "PixelLift Solutions",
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
  authors: [{ name: "PixelLift Solutions", url: siteUrl }],
  creator: "PixelLift Solutions",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PixelLift Solutions | Technology That Moves Business Forward.",
    description:
      "AI-powered business transformation and technology consulting for small and medium businesses and growing enterprises across India, UAE and the Middle East.",
    url: "/",
    siteName: "PixelLift Solutions",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "PixelLift Solutions | Technology That Moves Business Forward.",
    description:
      "AI-powered business transformation and technology consulting for small and medium businesses and growing enterprises across India, UAE and the Middle East."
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
  name: "PixelLift Solutions",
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
      className={`${instrumentSans.variable} ${instrumentSerif.variable}`}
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
