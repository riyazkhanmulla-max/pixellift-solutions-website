"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  ArrowRight,
  Briefcase,
  Check,
  HeartPulse,
  Server,
  ShoppingBag,
  Truck
} from "lucide-react";
import styles from "./industries.module.css";

const industries = [
  {
    id: "distribution-wholesale",
    title: "Distribution & wholesale",
    icon: Truck,
    description:
      "Margins are decided in the details—how quickly a quote goes out, how reliably an order is confirmed and how visible stock is to the people selling it. We connect the conversations and systems that carry your everyday trade.",
    focus: [
      "Enquiry-to-quotation workflows",
      "WhatsApp ordering and customer support",
      "Automated sales follow-up and reminders",
      "Order status and stock visibility"
    ]
  },
  {
    id: "retail-ecommerce",
    title: "Retail & e-commerce",
    icon: ShoppingBag,
    description:
      "Shoppers expect immediate answers and a smooth path from discovery to delivery. We connect campaigns, customer conversations and order operations so every touchpoint feels consistent—and your team sees the full journey.",
    focus: [
      "AI-assisted customer support",
      "Campaign and lead integration",
      "Order, return and exchange workflows",
      "Customer insight dashboards"
    ]
  },
  {
    id: "healthcare-hygiene",
    title: "Healthcare & hygiene",
    icon: HeartPulse,
    description:
      "B2B buyers in healthcare and hygiene need dependable ordering and fast answers. We streamline product enquiries, distributor communication and order processing—supporting the responsiveness your customers expect.",
    focus: [
      "B2B ordering and reorder workflows",
      "Distributor and field-team support",
      "Automated quotation and document workflows",
      "Service response tracking"
    ]
  },
  {
    id: "financial-professional-services",
    title: "Financial & professional services",
    icon: Briefcase,
    description:
      "Client trust is built on responsiveness and accuracy. We automate intake, document handling and follow-ups so your specialists spend their time on judgement and advice rather than administration.",
    focus: [
      "Client onboarding and intake",
      "Document collection and processing",
      "Automated follow-ups and reminders",
      "Integration with existing core systems"
    ]
  },
  {
    id: "enterprise-it-operations",
    title: "Enterprise IT operations",
    icon: Server,
    description:
      "Modernisation is a programme, not a purchase. We help IT teams integrate, automate and rationalise systems step by step—improving service delivery without disrupting the business.",
    focus: [
      "ITSM and service operations",
      "Legacy modernisation roadmaps",
      "System integration and middleware",
      "Custom internal tools and portals"
    ]
  }
];

type IndustriesProps = {
  showIndustriesLink?: boolean;
};

export default function Industries({ showIndustriesLink = true }: IndustriesProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = industries.length - 1;
    let next: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;

    if (next === null) return;

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="industries" className={`section ${styles.industries}`} aria-labelledby="industries-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div>
            <p className="eyebrow">Industry solutions</p>
            <h2 id="industries-title" className="sectionTitle">
              Built around the way your industry actually works.
            </h2>
          </div>
          <p className={`sectionLead ${styles.lead}`}>
            The right solution starts with the right context. We bring a clear view of the workflows,
            customers and constraints that shape each sector we serve.
          </p>
        </div>

        <div className={styles.layout} data-reveal>
          <div className={styles.tablist} role="tablist" aria-label="Industries we serve">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              const selected = index === active;

              return (
                <button
                  key={industry.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`industry-tab-${industry.id}`}
                  aria-selected={selected}
                  aria-controls={`industry-panel-${industry.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`${styles.tab} ${selected ? styles.tabActive : ""}`}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className={styles.tabIcon} aria-hidden="true">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <span className={styles.tabLabel}>{industry.title}</span>
                  <ArrowRight size={16} className={styles.tabArrow} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className={styles.panels}>
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <div
                  key={industry.id}
                  id={`industry-panel-${industry.id}`}
                  role="tabpanel"
                  aria-labelledby={`industry-tab-${industry.id}`}
                  hidden={index !== active}
                  tabIndex={0}
                  className={styles.panel}
                >
                  <div className={styles.panelTop}>
                    <span className={styles.panelIcon} aria-hidden="true">
                      <Icon size={25} strokeWidth={1.7} />
                    </span>
                    <span className={styles.panelKicker}>Sector focus</span>
                  </div>

                  <h3>{industry.title}</h3>
                  <p className={styles.panelText}>{industry.description}</p>

                  <div className={styles.focusBlock}>
                    <h4>Where we help</h4>
                    <ul className={styles.focusList}>
                      {industry.focus.map((item) => (
                        <li key={item}>
                          <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact" className={styles.panelLink}>
                    Discuss your requirements <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {showIndustriesLink && (
          <Link href="/industries" className={`textLink ${styles.more}`}>
            Explore industry solutions <ArrowRight size={16} className="btnIcon" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
