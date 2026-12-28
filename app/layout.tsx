import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  title: {
    default: "PixelLift Solutions | AI-Powered Business Transformation",
    template: "%s | PixelLift Solutions"
  },
  description:
    "PixelLift Solutions helps businesses transform operations, automate workflows and accelerate growth through AI-powered solutions and intelligent technology.",
  keywords: [
    "AI business automation",
    "AI consulting",
    "business transformation",
    "WhatsApp AI assistant",
    "enterprise technology consulting",
    "digital transformation",
    "India",
    "UAE"
  ],
  openGraph: {
    title: "PixelLift Solutions | Technology That Moves Business Forward",
    description:
      "AI-powered business transformation and technology consulting for SMEs and enterprises.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
    siteName: "PixelLift Solutions",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}