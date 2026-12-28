import type { Metadata } from "next";
import ContactSection from "@/components/contact-section";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Talk to PixelLift Solutions about AI automation, enterprise technology or digital growth. Tell us what's slowing your business down and we'll suggest a practical next step.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
