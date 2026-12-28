import type { Metadata } from "next";
import AboutHero from "@/components/about/about-hero";
import ApproachProcess from "@/components/about/approach";
import Capabilities from "@/components/about/capabilities";
import ClosingCta from "@/components/about/closing-cta";
import Experience from "@/components/about/experience";
import Purpose from "@/components/about/purpose";
import SelectedWork from "@/components/about/selected-work";
import WhoWeAre from "@/components/about/who-we-are";
import MetricsBand from "@/components/metrics-band";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "PixeLift Solutions is an independent technology consulting initiative led by a consultant with approximately 30 years of IT experience. Discover our purpose, our approach and the capabilities we bring to businesses across India, UAE and the Middle East.",
  path: "/about",
  ogTitle: "Technology that moves business forward.",
  ogEyebrow: "About PixeLift Solutions"
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <AboutHero />
        <WhoWeAre />
        <MetricsBand />
        <Purpose />
        <Experience />
        <ApproachProcess />
        <Capabilities />
        <SelectedWork />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
