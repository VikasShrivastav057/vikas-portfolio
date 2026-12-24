import { certifications, education, experience, siteConfig } from "@/lib/data";
import { DownloadResume, External } from "./Links";

export default function Resume() {
  return (
    <>
      <section id="resume" className="wrap section split resume" aria-labelledby="resume-title">
        <div>
          <h2 id="resume-title">Experience<span className="dot">.</span></h2>
          <DownloadResume />
        </div>
        <div>
          <ol className="timeline">
            {experience.map(job => (
              <li key={job.company}>
                <div><h3>{job.company}</h3><span>{job.period}</span></div>
                <p className="job-role">{job.role}</p>
                {job.highlights.length > 0 && <ul>{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>}
              </li>
            ))}
          </ol>
          <div className="education">
            <h3>Education</h3>
            {education.map(({ degree, school, year }) => <p key={school}>{degree} · {school}, {year}</p>)}
          </div>
        </div>
      </section>
      <section id="certifications" className="wrap section credentials" aria-labelledby="certifications-title">
        <h2 id="certifications-title">Certifications<span className="dot">.</span></h2>
        <p className="lead"><strong>Top Fellow · NextLeap Product Manager Fellowship</strong></p>
        <p>Original fellowship milestones and graduation work, plus supporting PRDs, UX teardowns, wireframes, case studies and AI-assisted documentation.</p>
        <p><External href={siteConfig.nextleapPortfolio}>View my official NextLeap portfolio</External></p>
        <ul>
          {certifications.map(certificate => (
            <li key={certificate.file}>
              <External className="credential" href={"/certificates/" + certificate.file}>
                <span><strong>{certificate.title}</strong><small>{certificate.issuer}</small></span>
                <span className="format">PDF</span>
              </External>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

