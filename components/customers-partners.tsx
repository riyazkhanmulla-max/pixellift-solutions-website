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
      "An NGO working across hunger relief, education, healthcare and women's livelihoods in and around Pune.",
    href: "https://loksewa.org.in/home-1"
  },
  {
    name: "Target Advertising",
    sector: "Outdoor media · Pune",
    description:
      "A Pune outdoor advertising specialist placing hoardings and billboards across the city since 1988.",
    href: "https://targetadvt.com"
  },
  {
    name: "Vitesse Technology",
    sector: "Technology services",
    description:
      "An IT and infrastructure solutions partner delivering dependable technology services to growing businesses."
  }
];

const partners: Organisation[] = [
  {
    name: "CoReCo Technologies",
    sector: "AI & software development · Pune",
    description:
      "Applies generative AI, data management and custom software development to business transformation.",
    href: "https://corecotechnologies.com"
  },
  {
    name: "InfiDocs Technologies",
    sector: "Oracle ERP consulting · Pune",
    description:
      "An Oracle-certified partner delivering ERP, CRM, analytics and managed services for enterprise teams.",
    href: "https://infidocs.com"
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

export default function CustomersPartners() {
  return (
    <section id="customers" className={`section ${styles.clients}`} aria-labelledby="customers-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div>
            <p className="eyebrow">Customers &amp; partners</p>
            <h2 id="customers-title" className="sectionTitle">
              Organisations that trust us with work that matters.
            </h2>
          </div>
          <p className="sectionLead">
            From social impact organisations to specialist technology firms, we build long-term
            relationships with the customers and partners who rely on PixelLift across Pune and beyond.
          </p>
        </div>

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
