import AboutPixeLift from "@/components/about-pixelift";
import CtaBand from "@/components/cta-band";
import Hero from "@/components/hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AboutPixeLift />
        <CtaBand
          title="Tell us what's slowing your business down."
          text="Share the challenge you're facing. We'll help you see what's possible—and the practical next step that makes sense."
          secondaryLink={{ href: "/services", label: "Explore our services" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
