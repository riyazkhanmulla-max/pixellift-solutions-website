import type { Metadata } from "next";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.pixeliftsolutions.com").replace(/\/$/, "");

export const companyTagline = "Technology That Moves Business Forward.";

const defaultOgTitle = "Make Your Business Smarter. Faster. Better.";
const defaultOgEyebrow = "AI-powered business transformation & technology consulting";

export type OgPhoto = { kind: "insight" | "project"; slug: string };

export function ogImage({
  title = defaultOgTitle,
  eyebrow = defaultOgEyebrow,
  photo
}: {
  title?: string;
  eyebrow?: string;
  photo?: OgPhoto;
} = {}) {
  const params: Record<string, string> = { title, eyebrow };
  if (photo) params[photo.kind] = photo.slug;
  const query = new URLSearchParams(params).toString();
  return {
    url: `/og?${query}`,
    width: 1200,
    height: 630,
    alt: `${title} | PixeLift Solutions`
  };
}

export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogEyebrow,
  ogPhoto
}: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogEyebrow?: string;
  ogPhoto?: OgPhoto;
}): Metadata {
  const fullTitle = `${title} | PixeLift Solutions`;
  const image = ogImage({ title: ogTitle ?? title, eyebrow: ogEyebrow, photo: ogPhoto });

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "PixeLift Solutions",
      type: "website",
      locale: "en_US",
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image]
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
