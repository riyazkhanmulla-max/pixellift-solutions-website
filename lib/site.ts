export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.pixeliftsolutions.com").replace(/\/$/, "");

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
