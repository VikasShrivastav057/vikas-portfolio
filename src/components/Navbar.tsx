"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks, siteConfig } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="portfolio-nav" onKeyDown={(event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        document.getElementById("portfolio-menu-toggle")?.focus();
      }
    }}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="section-container nav-inner" aria-label="Main navigation">
        <Link className="nav-name" href="/" onClick={() => setIsOpen(false)}>{siteConfig.name}<span>.</span></Link>
        <button
          className="menu-toggle"
          id="portfolio-menu-toggle"
          type="button"
          aria-controls="portfolio-menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
        <ul id="portfolio-menu" className={isOpen ? "nav-links is-open" : "nav-links"}>
          {navLinks.map((link) => (
            <li key={link.href}><Link href={link.href} onClick={() => setIsOpen(false)}>{link.label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
