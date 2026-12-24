import { ArrowDownRight, Award, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { DownloadResume, External } from "./Links";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="owl-hero" aria-labelledby="name">
      <div className="wrap owl-content">
        <div className="intro">
          <p className="hero-kicker">AI PRODUCT MANAGEMENT · BUSINESS ANALYSIS · PROMPT ENGINEERING</p>
          <h1 id="name">Vikas<br /><span>Shrivastav.</span></h1>
          <p className="lead">I’m a <strong>Requirement Analyst</strong> and NextLeap Product Manager Fellowship <strong>Top Fellow</strong>, moving from technical requirements to AI products. My portfolio shows how I turn customer evidence into focused prototypes, define what success looks like, and evaluate AI outputs before trusting them.</p>
          <div className="actions">
            <a className="button solid" href="#projects">Explore my work <ArrowDownRight /></a>
            <DownloadResume />
          </div>
          <nav className="profile-links" aria-label="Professional profiles">
            <External href={siteConfig.linkedin}><Linkedin aria-hidden="true" />LinkedIn</External>
            <External href={siteConfig.github}><Github aria-hidden="true" />GitHub</External>
            <External href={siteConfig.nextleapPortfolio}><Award aria-hidden="true" />NextLeap portfolio</External>
            <a className="inline-link" href={"mailto:" + siteConfig.email}><Mail aria-hidden="true" /> Email</a>
          </nav>
        </div>
        <div className="owl-caption"><MapPin size={15} /> {siteConfig.location}, India</div>
      </div>
    </section>
  );
}


