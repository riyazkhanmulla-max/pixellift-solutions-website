import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import PageHero from "@/components/page-hero";
import ProjectsIndex from "@/components/projects-index";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Solutions in Action",
  description:
    "Explore selected software products, application development initiatives and technology solution concepts from PixeLift Solutions—from restaurant POS and outdoor advertising SaaS to loan facilitation and personal finance.",
  path: "/solutions",
  ogTitle: "Technology Solutions Built Around Real Business Needs.",
  ogEyebrow: "Solutions in action"
});

export default function SolutionsInActionPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageHero
          eyebrow="Solutions in action"
          crumb="Solutions in Action"
          title="Technology Solutions Built Around Real Business Needs."
          lead="Explore selected software products, application development initiatives and technology solution concepts from PixeLift Solutions."
          primaryCta={{ href: "/contact", label: "Discuss Your Business Needs" }}
          secondaryCta={{ href: "/services", label: "Explore Our Services" }}
        />
        <ProjectsIndex />
        <CtaBand
          title="Have a business challenge like these?"
          text="Tell us where the friction is. We'll help you see whether a product, platform or targeted automation is the right next step."
          secondaryLink={{ href: "/services", label: "Explore Our Services" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
