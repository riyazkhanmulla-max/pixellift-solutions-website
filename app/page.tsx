import AboutPixelLift from "@/components/about-pixellift";
import Approach from "@/components/approach";
import Challenges from "@/components/challenges";
import ContactSection from "@/components/contact-section";
import CustomersPartners from "@/components/customers-partners";
import Hero from "@/components/hero";
import Industries from "@/components/industries";
import InsightsSection from "@/components/insights-section";
import MissionVision from "@/components/mission-vision";
import ProjectsShowcase from "@/components/projects-showcase";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import Solutions from "@/components/solutions";
import WhyPixelLift from "@/components/why-pixellift";
import Workflow from "@/components/workflow";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutPixelLift />
        <MissionVision tone="dark" />
        <Solutions />
        <ProjectsShowcase />
        <Challenges />
        <Workflow />
        <Industries />
        <WhyPixelLift />
        <CustomersPartners />
        <Approach />
        <InsightsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
