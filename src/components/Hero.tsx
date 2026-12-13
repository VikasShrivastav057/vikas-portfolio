import Link from "next/link";
import { urban } from "@/lib/nextleap";

export default function Hero() {
  return (
    <section id="home" className="portfolio-hero">
      <div className="section-container hero-inner">
        <div>
          <p className="portfolio-kicker">Product management portfolio</p>
          <h1>Vikas<br />Shrivastav<span>.</span></h1>
        </div>
        <div className="hero-intro">
          <p className="hero-summary">I research how people make decisions and prototype AI tools that help them act with confidence.</p>
          <p className="hero-background">Technical recruiting and requirements gathering background. NextLeap Product Manager Fellowship.</p>
          <div className="portfolio-actions">
            <Link className="portfolio-button button-lime" href={urban.href}>Read my graduation project <span aria-hidden="true">↗</span></Link>
            <a className="hero-contact" href="#contact">Get in touch <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
