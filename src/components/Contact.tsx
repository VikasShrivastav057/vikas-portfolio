import { siteConfig } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section-padding border-y border-[#d8ddd0] bg-[#eaf0df]">
      <div className="section-container">
        <h2 className="section-title">Get in touch</h2>
        <p className="section-subtitle">I’m open to discussing product management and business analysis opportunities.</p>
        <div className="portfolio-actions">
          <a className="portfolio-button button-dark" href={`mailto:${siteConfig.email}`} aria-label={`Email ${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <a className="portfolio-text-link" href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a className="portfolio-text-link" href={siteConfig.github} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
