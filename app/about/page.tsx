import type { Metadata } from "next";
import Approach from "@/components/approach";
import Leadership from "@/components/leadership";
import MissionVision from "@/components/mission-vision";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import WhyPixeLift from "@/components/why-pixelift";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "PixeLift Solutions is an independent technology consulting initiative led by a consultant with approximately 30 years of IT experience. Discover our mission, our engagement approach and how we work across India, UAE and the Middle East.",
  path: "/about",
  ogTitle: "Technology that moves business forward.",
  ogEyebrow: "About PixeLift Solutions"
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageHero
          eyebrow="About PixeLift Solutions"
          crumb="About"
          title="Technology that moves business forward."
          lead="PixeLift Solutions is an independent technology consulting initiative focused on helping businesses identify technology opportunities, improve operational efficiency and adopt practical digital solutions."
          primaryCta={{ href: "/contact", label: "Discuss Your Business Needs" }}
          secondaryCta={{ href: "/solutions", label: "Explore Our Solutions" }}
        />
        <MissionVision tone="light" />
        <Leadership />
        <WhyPixeLift showAboutLink={false} />
        <Approach />
      </main>
      <SiteFooter />
    </>
  );
}
