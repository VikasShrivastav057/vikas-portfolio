import Image from "next/image";
import { ArrowDownRight, Github, Linkedin, MapPin } from "lucide-react";
import { DownloadResume, External } from "./Links";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="wrap hero" aria-labelledby="name">
      <div className="intro">
        <p className="availability"><span aria-hidden="true" />Open to {siteConfig.targetRoles} roles</p>
        <h1 id="name">Vikas<br />Shrivastav<span className="dot">.</span></h1>
        <p className="lead">
          I’m a <strong>Requirement Analyst</strong> with a technical recruitment background, focused on AI product management, generative AI and prompt engineering. Explore my hands-on work in AI product discovery, RAG and LLM evaluation.
        </p>
        <div className="actions">
          <a className="button solid" href="#projects">Explore work <ArrowDownRight /></a>
          <DownloadResume />
        </div>
        <nav className="profile-links" aria-label="Professional profiles">
          <External href={siteConfig.linkedin}><Linkedin aria-hidden="true" />LinkedIn</External>
          <External href={siteConfig.github}><Github aria-hidden="true" />GitHub</External>
        </nav>
      </div>
      <figure className="skyline">
        <Image src="/work/delhi.webp" alt="" width={1250} height={833} sizes="(max-width: 740px) 92vw, (max-width: 1400px) 49vw, 675px" priority />
        <figcaption><MapPin size={15} /> {siteConfig.location}, India</figcaption>
      </figure>
    </section>
  );
}
