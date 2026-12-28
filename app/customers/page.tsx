import type { Metadata } from "next";
import CtaBand from "@/components/cta-band";
import CustomersPartners from "@/components/customers-partners";
import PageHero from "@/components/page-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Customers & Partners",
  description:
    "Meet the customers and partners who work with PixeLift Solutions—from Pune's Loksewa Social Foundation to Target Advertising and technology specialists across India.",
  path: "/customers",
  ogTitle: "Good work depends on who you work with.",
  ogEyebrow: "Customers & partners"
});

export default function CustomersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <PageHero
          eyebrow="Customers & partners"
          crumb="Customers & partners"
          title="Good work depends on who you work with."
          lead="An NGO, a long-established outdoor media firm, and a group of technology and digital marketing specialists. Different sectors, different briefs — and the same expectation of us: understand the business first, then recommend what fits."
        />
        <CustomersPartners showHeader={false} />
        <CtaBand
          title="Let's make you our next success story."
          text="Whether you're starting with one workflow or planning a wider transformation, we'll take the time to understand where your business is today."
          secondaryLink={{ href: "/about", label: "About PixeLift Solutions" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
