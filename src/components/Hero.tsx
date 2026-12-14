import Image from "next/image";
import { ArrowDownRight, Github, Linkedin, MapPin } from "lucide-react";
import { DownloadResume, External } from "./Links";
import { siteConfig } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="wrap hero" aria-labelledby="name">
      <div className="intro">
        <p className="availability"><span />Open to product &amp; business analyst roles</p>
        <h1 id="name">Vikas<br />Shrivastav<span className="dot">.</span></h1>
        <p className="lead">
          I’m a requirements analyst and technical recruiter pursuing <strong>AI Product Manager</strong> and <strong>Prompt Engineer</strong> roles.
          I build and test tools that help people choose a service, check a fact or review a résumé.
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
