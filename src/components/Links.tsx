import { ArrowUpRight, Download } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/data";

export function DownloadResume() {
  return (
    <a href={siteConfig.resumePath} download={siteConfig.resumeFilename} className="button secondary">
      <Download /> Download résumé
    </a>
  );
}

export function External({ href, children, className = "inline-link" }: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} <ArrowUpRight aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
