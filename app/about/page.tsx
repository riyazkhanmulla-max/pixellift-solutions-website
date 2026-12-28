import type { Metadata } from "next";
import Approach from "@/components/approach";
import MissionVision from "@/components/mission-vision";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import WhyPixelLift from "@/components/why-pixellift";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "PixelLift Solutions is an AI-powered business transformation and technology consultancy. Discover our mission, our vision and the principles behind how we work across India, UAE and the Middle East.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageHero
          eyebrow="About PixelLift"
          crumb="About"
          title="Technology that moves business forward."
          lead="PixelLift Solutions is an AI-powered business transformation and technology consultancy. We help growing businesses and enterprise teams across India, the UAE and the Middle East modernise how they work—practically, and at their own pace."
          primaryCta={{ href: "/contact", label: "Discuss your business needs" }}
          secondaryCta={{ href: "/services", label: "Explore our services" }}
        />
        <MissionVision tone="light" />
        <WhyPixelLift showAboutLink={false} />
        <Approach />
      </main>
      <SiteFooter />
    </>
  );
}
