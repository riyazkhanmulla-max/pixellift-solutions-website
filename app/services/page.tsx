import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import Solutions from "@/components/solutions";
import Workflow from "@/components/workflow";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Explore PixelLift Solutions' three practice areas: AI and business automation, digital and enterprise technology, and digital marketing delivered with our specialist partner.",
  path: "/services"
});

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageHero
          eyebrow="Our services"
          crumb="Services"
          title="Technology that earns its place in your business."
          lead="From AI assistants that answer customers in seconds to the integrated systems behind them, we design technology around how your business actually operates."
          primaryCta={{ href: "/contact", label: "Discuss your business needs" }}
          secondaryCta={{ href: "/industries", label: "See industry solutions" }}
        />
        <Solutions showServicesLink={false} />
        <Workflow />
        <CtaBand
          title="Not sure which service fits?"
          text="Tell us where the friction is. We'll help you see which practice area—or combination—makes the most practical difference."
          secondaryLink={{ href: "/industries", label: "See industry solutions" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
