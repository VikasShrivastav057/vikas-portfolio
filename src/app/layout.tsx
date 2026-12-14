import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/data";
import { pageMeta } from "@/lib/metadata";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...pageMeta("/", siteConfig.name + " | " + siteConfig.title,
    "Requirements analyst and technical recruiter moving into product management. Explore Vikas’s NextLeap research, AI prototypes, case studies and résumé."),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const profile = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Requirement Analyst & Lead Technical Recruiter",
    sameAs: [siteConfig.linkedin, siteConfig.github],
  };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
        <Navbar />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
