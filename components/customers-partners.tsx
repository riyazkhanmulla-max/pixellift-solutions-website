import { ArrowUpRight } from "lucide-react";
import styles from "./customers-partners.module.css";

type Organisation = {
  name: string;
  sector: string;
  description: string;
  href?: string;
};

const customers: Organisation[] = [
  {
    name: "Loksewa Social Foundation",
    sector: "Social impact · Pune",
    description:
      "A Pune-based NGO working to end hunger and improve access to education, healthcare and livelihoods for women.",
    href: "https://loksewa.org.in/home-1"
  },
  {
    name: "Target Advertising",
    sector: "Outdoor media · Pune",
    description:
      "One of Pune's long-established outdoor media firms, placing hoardings and billboards across the city since 1988.",
    href: "https://targetadvt.com"
  },
  {
    name: "Vitesse Technology",
    sector: "Technology services",
    description:
      "A technology services provider that works with PixeLift Solutions on IT and digital projects."
  }
];

const partners: Organisation[] = [
  {
    name: "CoReCo Technologies",
    sector: "AI & software engineering · Pune",
    description:
      "A Pune engineering firm applying generative AI, data and custom software to business transformation.",
    href: "https://corecotechnologies.com"
  },
  {
    name: "InfiDocs Technologies",
    sector: "Oracle consulting · Pune",
    description:
      "An Oracle-certified partner helping enterprises implement, run and modernise Oracle ERP, cloud and analytics.",
    href: "https://infidocs.com"
  },
  {
    name: "Bicads Digital Pvt. Ltd.",
    sector: "Digital marketing & web development · Pune",
    description:
      "A digital marketing and web development agency helping growing businesses get found through SEO, paid campaigns, social media, branding and high-performing websites.",
    href: "https://bicads.com"
  }
];

function OrganisationRow({ name, sector, description, href }: Organisation) {
  const content = (
    <>
      <span className={styles.body}>
        <span className={styles.sector}>{sector}</span>
        <h4 className={styles.name}>{name}</h4>
        <p className={styles.description}>{description}</p>
      </span>
      {href && (
        <>
          <span className={styles.arrow} aria-hidden="true">
            <ArrowUpRight size={18} strokeWidth={1.9} />
          </span>
          <span className="srOnly"> (opens in a new tab)</span>
        </>
      )}
    </>
  );

  return (
    <li className={styles.entry}>
      {href ? (
        <a className={styles.entryLink} href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <div className={styles.entryStatic}>{content}</div>
      )}
    </li>
  );
}

type CustomersPartnersProps = {
  showHeader?: boolean;
};

export default function CustomersPartners({ showHeader = true }: CustomersPartnersProps) {
  return (
    <section id="customers" className={`section ${styles.clients}`} aria-labelledby="customers-title">
      <div className="container">
        {showHeader ? (
          <div className={styles.head} data-reveal>
            <div>
              <p className="eyebrow">Customers &amp; partners</p>
              <h2 id="customers-title" className="sectionTitle">
                Good work depends on who you work with.
              </h2>
            </div>
            <p className="sectionLead">
              An NGO, a long-established outdoor media firm, and a group of technology and digital
              marketing specialists. Different sectors, different briefs — and the same expectation
              of us: understand the business first, then recommend what fits.
            </p>
          </div>
        ) : (
          <h2 id="customers-title" className="srOnly">
            Customers and partners
          </h2>
        )}

        <div className={styles.groups}>
          <div className={styles.group} data-reveal>
            <div className={styles.groupHead}>
              <h3 className={styles.groupTitle}>Customers</h3>
              <span className={styles.groupRule} aria-hidden="true" />
            </div>
            <ul className={styles.list}>
              {customers.map((organisation) => (
                <OrganisationRow key={organisation.name} {...organisation} />
              ))}
            </ul>
          </div>

          <div className={styles.group} data-reveal>
            <div className={styles.groupHead}>
              <h3 className={styles.groupTitle}>Partners</h3>
              <span className={styles.groupRule} aria-hidden="true" />
            </div>
            <ul className={styles.list}>
              {partners.map((organisation) => (
                <OrganisationRow key={organisation.name} {...organisation} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
