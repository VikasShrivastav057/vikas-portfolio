import Image from "next/image";
import Link from "next/link";
import { mutualFunds, urban, voice } from "@/lib/nextleap";

export default function Projects() {
  return (
    <section id="projects" className="portfolio-work section-padding">
      <div className="section-container">
        <div className="work-heading">
          <h2>Selected work</h2>
          <p>NextLeap Product Manager Fellowship</p>
        </div>
        <article className="featured-project">
          <div className="featured-copy">
            <p className="portfolio-kicker">Graduation project · Consumer growth</p>
            <h3>Urban Company<br /><em>Help Me Choose</em></h3>
            <p>How might Urban Company help customers choose the right home service when they need to book again?</p>
            <dl className="project-signals">
              <div><dt>Public reviews analyzed</dt><dd>1,500</dd></div>
              <div><dt>Repeat completion window</dt><dd>90 days</dd></div>
            </dl>
            <div className="portfolio-actions">
              <Link className="portfolio-button button-dark" href={urban.href}>Read case study <span aria-hidden="true">↗</span></Link>
              <a className="portfolio-text-link" href={urban.demo}>Try the demo <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="featured-media">
            <Image src="/work/urban-company-search.jpg" alt="Help Me Choose prototype service tiles for salon, AC repair, home cleaning, appliances, plumbing and pest control" width={848} height={391} sizes="(min-width: 900px) 540px, 92vw" priority />
            <figcaption>Help Me Choose · Prototype service discovery</figcaption>
          </figure>
        </article>

        <div className="project-grid">
          <article className="project-card">
            <p className="portfolio-kicker">NextLeap · Milestone 4</p>
            <h3>MF Facts</h3>
            <p>A facts-only mutual fund assistant for a Groww concept. It answers questions about three HDFC schemes using official source excerpts and dated citations.</p>
            <div className="portfolio-actions">
              <Link className="portfolio-text-link" href={mutualFunds.href}>Read case study <span aria-hidden="true">↗</span></Link>
              <a className="portfolio-text-link" href={mutualFunds.demo}>Open demo <span aria-hidden="true">↗</span></a>
              <a className="portfolio-text-link" href={mutualFunds.repo}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="project-card">
            <p className="portfolio-kicker">NextLeap · Milestones 1–3</p>
            <h3>ChatGPT Voice Input</h3>
            <p>Market research, user segmentation, and wireframes for a voice-input flow that gives mobile users more control over transcription corrections.</p>
            <div className="portfolio-actions">
              <Link className="portfolio-text-link" href={voice.href}>Read case study and milestone PDFs <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        </div>

        <section className="mt-12" aria-labelledby="independent-projects-title">
          <div className="work-heading">
            <h3 id="independent-projects-title">Independent projects</h3>
          </div>
          <div className="project-grid">
            <article className="project-card">
              <h4>TalentRank AI</h4>
              <p>Recruiters upload résumés and select a job description. TalentRank AI gives each résumé a match percentage, explains which requirements are met or missing, and suggests other suitable roles.</p>
              <div className="portfolio-actions">
                <a className="portfolio-text-link" href="https://github.com/VikasShrivastav057/Talentrank-ai" aria-label="TalentRank AI on GitHub">GitHub <span aria-hidden="true">↗</span></a>
                <a className="portfolio-text-link" href="https://talentrank-ai.vikas057.chatgpt.site/">Recruiter sign-in <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            <article className="project-card">
              <h4>PM Learning Lab</h4>
              <p>A self-paced course with 52 lessons and seven case studies covering product management, SQL, and project delivery.</p>
              <div className="portfolio-actions">
                <a className="portfolio-text-link" href="https://github.com/VikasShrivastav057/Product-Management" aria-label="Product Management on GitHub">GitHub <span aria-hidden="true">↗</span></a>
                <a className="portfolio-text-link" href="https://product-management-blush-psi.vercel.app/">Open course <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          </div>
        </section>
      </div>
    </section>
  );
}
