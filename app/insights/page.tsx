import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import InsightsSection from "@/components/insights-section";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Practical perspectives on AI, automation and digital transformation for leaders who want results, not buzzwords—from the PixeLift Solutions team.",
  path: "/insights",
  ogTitle: "Perspectives for leaders making technology decisions.",
  ogEyebrow: "Insights"
});

export default function InsightsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageHero
          eyebrow="Insights"
          crumb="Insights"
          title="Perspectives for leaders making technology decisions."
          lead="Practical thinking on AI, automation and digital transformation—written for leaders who want results, not buzzwords."
        />
        <InsightsSection showHeader={false} />
        <CtaBand
          title="Have a challenge worth exploring?"
          text="If something you've read here sounds like your business, let's talk it through. We'll tell you honestly whether technology can help—and where to start."
          secondaryLink={{ href: "/services", label: "Explore Our Solutions" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
