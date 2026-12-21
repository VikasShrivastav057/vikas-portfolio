"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const sectionIds = ["home", "projects", "about", "skills", "resume", "certifications", "contact"];
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(total > 0 ? Math.max(0, Math.min(100, window.scrollY / total * 100)) : 0);
        if (pathname !== "/") { setActive("projects"); return; }
        if (window.scrollY >= total - 4 && total > 0) { setActive("contact"); return; }
        const current = [...sectionIds].reverse().find(id => {
          const node = document.getElementById(id);
          return node && node.getBoundingClientRect().top < Math.max(150, window.innerHeight * .30);
        });
        setActive(current || "home");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [pathname]);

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
    <>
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
        <Link prefetch={false} href="/#home" aria-label="VS. Vikas Shrivastav, home" className="monogram" onClick={() => setOpen(false)}>VS<span>.</span><span className="brand-name">Vikas Shrivastav</span></Link>
        <button ref={menuButton} type="button" className="menu-toggle" aria-controls="nav-links"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />} {open ? "Close" : "Menu"}
        </button>
        <ul id="nav-links" className={open ? "nav-items open" : "nav-items"}>
          {navLinks.map(({ href, label }) => (
            <li key={href}><Link prefetch={false} href={href} aria-current={href.endsWith("#" + active) ? "location" : undefined} onClick={() => setOpen(false)}>{label}</Link></li>
          ))}
        </ul>
        <Link prefetch={false} href="/#contact" className="button solid contact-link" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight /></Link>
      </nav>
      <div className="page-progress" aria-hidden="true"><span style={{ width: progress + "%" }} /></div>
    </header>
    {progress > 7 && <a href="#main-content" className="scene-top-link" aria-label="Back to top"><ArrowUp aria-hidden="true" /> <span>Back to top</span></a>}
    </>
  );
}


