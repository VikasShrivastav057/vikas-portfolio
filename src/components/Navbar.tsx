"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    menuButton.current?.focus({ preventScroll: true });
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header className="site-header">
      <button type="button" className="skip" onClick={() => {
        window.location.hash = "main-content";
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }}>Skip to content</button>
      <nav ref={nav} className="wrap topbar" aria-label="Main" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <Link prefetch={false} href="/#home" aria-label="VS. Vikas Shrivastav, home" className="monogram" onClick={() => setOpen(false)}>VS<span>.</span></Link>
        <button ref={menuButton} type="button" className="menu-toggle" aria-controls="nav-links"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />} {open ? "Close" : "Menu"}
        </button>
        <ul id="nav-links" className={open ? "nav-items open" : "nav-items"}>
          {navLinks.map(({ href, label }) => (
            <li key={href}><Link prefetch={false} href={href} onClick={() => setOpen(false)}>{label}</Link></li>
          ))}
        </ul>
        <Link prefetch={false} href="/#contact" className="button solid contact-link" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight /></Link>
      </nav>
    </header>
  );
}
