import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Logo from "@/components/logo";
import { contactEmail, getWhatsAppUrl } from "@/lib/site";
import styles from "./site-footer.module.css";

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions in Action" },
  { href: "/customers", label: "Customers & partners" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" }
];

const serviceLinks = [
  { href: "/services#ai-automation", label: "AI & Business Automation" },
  { href: "/services#enterprise-technology", label: "Digital & Enterprise Technology" },
  { href: "/services#business-intelligence", label: "Business Intelligence & Digital Growth" }
];

const industryLinks = [
  "Retail & distribution",
  "Restaurants & hospitality",
  "Financial & professional services",
  "Outdoor advertising & media",
  "Enterprise IT operations"
];

export default function SiteFooter() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className={`${styles.footer} darkSurface`}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo href="/" />
            <p className={styles.positioning}>
              An independent technology consulting initiative helping businesses across India, UAE and the
              Middle East transform operations, improve customer experiences and adopt practical digital
              solutions.
            </p>
            <p className={styles.tagline}>Technology That Moves Business Forward.</p>
          </div>

          <nav className={styles.col} aria-label="Company">
            <h2 className={styles.colTitle}>Company</h2>
            <ul>
              {companyLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.col} aria-label="Services">
            <h2 className={styles.colTitle}>Services</h2>
            <ul>
              {serviceLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.col} aria-label="Industries">
            <h2 className={styles.colTitle}>Industries</h2>
            <ul>
              {industryLinks.map((label) => (
                <li key={label}>
                  <Link href="/industries">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>Get in touch</h2>
            <ul>
              <li>
                <a href={`mailto:${contactEmail}`} className={styles.contactLink}>
                  <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                  {contactEmail}
                </a>
              </li>
              {whatsappUrl && (
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.contactLink}>
                    <MessageCircle size={15} strokeWidth={1.9} aria-hidden="true" />
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact" className={styles.contactCta}>
                  Start a conversation
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} PixelLift Solutions · Independent technology consulting initiative</span>
          <span>India · UAE · Middle East</span>
          <Link href="#top" className={styles.toTop}>
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
