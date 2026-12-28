import type { Metadata } from "next";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.pixeliftsolutions.com").replace(/\/$/, "");

export function pageMetadata({
  title,
  description,
  path
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | PixelLift Solutions`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "PixelLift Solutions",
      type: "website",
      locale: "en_US"
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description
    }
  };
}

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pixeliftsolutions.com";

export function getWhatsAppNumber() {
  const digits = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  return digits && digits.length >= 8 ? digits : null;
}

export function getWhatsAppUrl() {
  const number = getWhatsAppNumber();
  return number ? `https://wa.me/${number}` : null;
}

export const companyTagline = "Technology That Moves Business Forward.";
