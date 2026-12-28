"use client";

import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="#" className="brand" aria-label="PixelLift Solutions home" onClick={close}>
          <span className="brand-mark"><span>P</span><i /></span>
          <span className="brand-name">PixelLift<span> SOLUTIONS</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="#solutions">Solutions</Link>
          <Link href="#industries">Industries</Link>
          <Link href="#approach">Our approach</Link>
          <Link href="#about">About</Link>
          <Link href="#contact">Contact</Link>
        </nav>
        <Link className="button button-nav" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></Link>
        <button className="mobile-menu" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <nav className="mobile-nav open" aria-label="Mobile navigation">
        <Link href="#solutions" onClick={close}>Solutions</Link>
        <Link href="#industries" onClick={close}>Industries</Link>
        <Link href="#approach" onClick={close}>Our approach</Link>
        <Link href="#about" onClick={close}>About</Link>
        <Link href="#contact" onClick={close}>Contact</Link>
      </nav>}
    </header>
  );
}
