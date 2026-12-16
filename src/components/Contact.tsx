import { ArrowUpRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { External } from "./Links";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Get in touch<span className="dot">.</span></h2>
        <p>I’m based in Faridabad and open to {siteConfig.targetRoles} roles.</p>
        <div className="actions">
          <a className="email" href={"mailto:" + siteConfig.email}>{siteConfig.email} <ArrowUpRight /></a>
          <a className="inline-link" href={siteConfig.phoneHref}>{siteConfig.phone} <Phone aria-hidden="true" /></a>
          <External href={siteConfig.linkedin}>LinkedIn</External>
          <External href={siteConfig.github}>GitHub</External>
        </div>
      </div>
    </section>
  );
}
