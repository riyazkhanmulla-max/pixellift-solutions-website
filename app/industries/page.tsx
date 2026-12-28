import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import Industries from "@/components/industries";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "Industry-focused AI and technology solutions for distribution and wholesale, retail and e-commerce, healthcare and hygiene, financial and professional services, and enterprise IT operations.",
  path: "/industries",
  ogTitle: "Deep context for the sector you work in.",
  ogEyebrow: "Industry solutions"
});

export default function IndustriesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageHero
          eyebrow="Industry solutions"
          crumb="Industries"
          title="Deep context for the sector you work in."
          lead="Every industry has its own rhythm—how enquiries arrive, how orders move, how customers expect to be served. We start there, then bring practical AI and technology to the workflows that matter most."
          primaryCta={{ href: "/contact", label: "Discuss Your Business Needs" }}
          secondaryCta={{ href: "/services", label: "Explore Our Solutions" }}
        />
        <Industries showIndustriesLink={false} />
        <CtaBand
          title="Don't see your industry listed?"
          text="Our methods aren't limited to five sectors. If your business runs on enquiries, orders, documents and follow-ups, there's a practical place to start."
          secondaryLink={{ href: "/services", label: "Explore Our Solutions" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
