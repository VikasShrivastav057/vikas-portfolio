import Image from "next/image";
import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { DownloadResume, External } from "./Links";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="owl-hero" aria-labelledby="name">
      <Image className="owl-art" src="/work/night-owl.webp" alt="" fill sizes="100vw" priority />
      <div className="owl-shade" aria-hidden="true" />
      <div className="wrap owl-content">
        <div className="intro">
          <p className="hero-kicker">AI PRODUCT MANAGEMENT · BUSINESS ANALYSIS</p>
          <h1 id="name">Vikas<br /><span>Shrivastav.</span></h1>
          <p className="lead">I’m a <strong>Requirement Analyst</strong> with a technical recruitment background, exploring how AI product discovery, prompt engineering and rigorous evaluation can solve meaningful user problems.</p>
          <div className="actions">
            <a className="button solid" href="#projects">Explore my work <ArrowDownRight /></a>
            <DownloadResume />
          </div>
          <nav className="profile-links" aria-label="Professional profiles">
            <External href={siteConfig.linkedin}><Linkedin aria-hidden="true" />LinkedIn</External>
            <External href={siteConfig.github}><Github aria-hidden="true" />GitHub</External>
            <a className="inline-link" href={"mailto:" + siteConfig.email}><Mail aria-hidden="true" /> Email</a>
          </nav>
        </div>
        <div className="owl-caption"><MapPin size={15} /> {siteConfig.location}, India</div>
      </div>
    </section>
  );
}
