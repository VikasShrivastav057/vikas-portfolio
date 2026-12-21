import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/data";
import { External } from "./Links";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <div className="actions">
          <Link prefetch={false} className="inline-link" href="/#projects">Work</Link>
          <Link prefetch={false} className="inline-link" href="/#skills">Skills</Link>
          <Link prefetch={false} className="inline-link" href="/#resume">Experience</Link>
          <External href={siteConfig.linkedin}>LinkedIn</External>
          <External href={siteConfig.github}>GitHub</External>
          <Link prefetch={false} className="inline-link" href="/#contact">Contact</Link>
          <a className="inline-link" href="#main-content">Back to top <ArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}

