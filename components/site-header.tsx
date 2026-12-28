"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { FocusEvent, MouseEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChartNoAxesCombined,
  ChevronDown,
  Layers3,
  Menu,
  X
} from "lucide-react";
import Logo from "@/components/logo";
import styles from "./site-header.module.css";

const serviceLinks = [
  {
    href: "/services#ai-automation",
    title: "AI & Business Automation",
    description: "AI assistants, customer support, WhatsApp and workflow automation.",
    icon: Bot
  },
  {
    href: "/services#enterprise-technology",
    title: "Digital & Enterprise Technology",
    description: "Transformation, custom applications, SaaS and integration.",
    icon: Layers3
  },
  {
    href: "/services#business-intelligence",
    title: "Business Intelligence & Digital Growth",
    description: "Power BI dashboards, data analytics and growth through partners.",
    icon: ChartNoAxesCombined
  }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const servicesRef = useRef<HTMLLIElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const openedByHover = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktop = window.matchMedia("(min-width: 1080px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
      if (mobileOpen) setMobileOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!servicesOpen) return;
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen, servicesOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    []
  );

  const cancelClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openServices = () => {
    cancelClose();
    openedByHover.current = true;
    setServicesOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 160);
  };

  const closeServices = () => {
    cancelClose();
    openedByHover.current = false;
    setServicesOpen(false);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  const handleMobileLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMobile();

    const id = href.split("#")[1];
    if (!id || window.location.pathname !== "/") return;

    // Release the scroll lock before scrolling so the anchor target can move into view.
    event.preventDefault();
    document.body.style.overflow = "";
    window.history.pushState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const mobileLinkClick = (href: string) => (event: MouseEvent<HTMLAnchorElement>) =>
    handleMobileLink(event, href);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const navLinkClass = (href: string) => `${styles.navLink} ${isActive(href) ? styles.navLinkActive : ""}`;

  const onServicesBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeServices();
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Logo href="/#home" onClick={(event) => handleMobileLink(event, "/#home")} />

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            <li>
              <Link className={navLinkClass("/")} href="/" aria-current={isActive("/") ? "page" : undefined}>
                Home
              </Link>
            </li>
            <li>
              <Link
                className={navLinkClass("/about")}
                href="/about"
                aria-current={isActive("/about") ? "page" : undefined}
              >
                About
              </Link>
            </li>
            <li
              ref={servicesRef}
              className={styles.servicesItem}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") openServices();
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") scheduleClose();
              }}
              onBlur={onServicesBlur}
            >
              <button
                ref={servicesButtonRef}
                type="button"
                className={`${navLinkClass("/services")} ${styles.servicesTrigger}`}
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                aria-haspopup="true"
                onClick={() => {
                  cancelClose();
                  if (openedByHover.current) {
                    openedByHover.current = false;
                    setServicesOpen(true);
                    return;
                  }
                  setServicesOpen((open) => !open);
                }}
              >
                Services
                <ChevronDown
                  size={15}
                  strokeWidth={2}
                  className={`${styles.chevron} ${servicesOpen ? styles.chevronOpen : ""}`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div id="services-menu" className={styles.dropdown}>
                  <ul className={styles.dropdownList}>
                    {serviceLinks.map(({ href, title, description, icon: Icon }) => (
                      <li key={href}>
                        <Link href={href} className={styles.dropdownLink} onClick={closeServices}>
                          <span className={styles.dropdownIcon}>
                            <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                          </span>
                          <span className={styles.dropdownText}>
                            <span className={styles.dropdownTitle}>{title}</span>
                            <span className={styles.dropdownDescription}>{description}</span>
                          </span>
                          <ArrowUpRight size={16} className={styles.dropdownArrow} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.dropdownFooter}>
                    <Link href="/services" className={styles.dropdownCta} onClick={closeServices}>
                      All services <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link href="/contact" className={styles.dropdownCta} onClick={closeServices}>
                      Talk to us <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </li>
            <li>
              <Link
                className={navLinkClass("/solutions")}
                href="/solutions"
                aria-current={isActive("/solutions") ? "page" : undefined}
              >
                Solutions in Action
              </Link>
            </li>
            <li>
              <Link
                className={navLinkClass("/industries")}
                href="/industries"
                aria-current={isActive("/industries") ? "page" : undefined}
              >
                Industries
              </Link>
            </li>
            <li>
              <Link
                className={navLinkClass("/insights")}
                href="/insights"
                aria-current={isActive("/insights") ? "page" : undefined}
              >
                Insights
              </Link>
            </li>
            <li>
              <Link
                className={navLinkClass("/contact")}
                href="/contact"
                aria-current={isActive("/contact") ? "page" : undefined}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="/contact" className={`btn btnCyan ${styles.headerCta}`}>
            Discuss Your Business Needs
            <ArrowUpRight size={16} className="btnIcon" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className={styles.mobilePanel}>
          <nav aria-label="Mobile navigation">
            <ul className={styles.mobileList}>
              <li>
                <Link
                  className={styles.mobileLink}
                  href="/"
                  aria-current={isActive("/") ? "page" : undefined}
                  onClick={mobileLinkClick("/")}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className={styles.mobileLink}
                  href="/about"
                  aria-current={isActive("/about") ? "page" : undefined}
                  onClick={mobileLinkClick("/about")}
                >
                  About
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className={`${styles.mobileLink} ${styles.mobileAccordion}`}
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setMobileServicesOpen((open) => !open)}
                >
                  Services
                  <ChevronDown
                    size={18}
                    className={`${styles.chevron} ${mobileServicesOpen ? styles.chevronOpen : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <ul id="mobile-services" className={styles.mobileSubList}>
                    <li>
                      <Link href="/services" onClick={mobileLinkClick("/services")}>
                        All services
                      </Link>
                    </li>
                    {serviceLinks.map(({ href, title }) => (
                      <li key={href}>
                        <Link href={href} onClick={mobileLinkClick(href)}>
                          {title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              <li>
                <Link
                  className={styles.mobileLink}
                  href="/solutions"
                  aria-current={isActive("/solutions") ? "page" : undefined}
                  onClick={mobileLinkClick("/solutions")}
                >
                  Solutions in Action
                </Link>
              </li>
              <li>
                <Link
                  className={styles.mobileLink}
                  href="/industries"
                  aria-current={isActive("/industries") ? "page" : undefined}
                  onClick={mobileLinkClick("/industries")}
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  className={styles.mobileLink}
                  href="/insights"
                  aria-current={isActive("/insights") ? "page" : undefined}
                  onClick={mobileLinkClick("/insights")}
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  className={styles.mobileLink}
                  href="/contact"
                  aria-current={isActive("/contact") ? "page" : undefined}
                  onClick={mobileLinkClick("/contact")}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <Link
            href="/contact"
            className={`btn btnCyan ${styles.mobileCta}`}
            onClick={mobileLinkClick("/contact")}
          >
            Discuss Your Business Needs <ArrowRight size={17} className="btnIcon" aria-hidden="true" />
          </Link>
          <p className={styles.mobileRegion}>
            AI-powered business transformation · India · UAE · Middle East
          </p>
        </div>
      )}
    </header>
  );
}
