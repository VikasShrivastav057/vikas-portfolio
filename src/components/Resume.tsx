import { education, experience, siteConfig } from "@/lib/data";

export default function Resume() {
  return (
    <section id="resume" className="section-padding">
      <div className="section-container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Resume
            </p>
            <h2 className="section-title mt-2">Experience & Education</h2>
            <p className="section-subtitle">
              Technical recruiting, stakeholder collaboration, and requirements gathering.
            </p>
          </div>
          <a
            href={"mailto:" + siteConfig.email + "?subject=Resume%20request"}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-brand-600 px-6 py-3 text-sm font-semibold text-brand-600 transition-all hover:bg-brand-600 hover:text-white"
          >
            Request my résumé
          </a>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-5">
          {/* Experience */}
          <div className="lg:col-span-3">
            <h3 className="mb-8 text-lg font-semibold text-slate-900">
              Work Experience
            </h3>
            <div className="relative space-y-8 border-l-2 border-brand-200 pl-8">
              {experience.map((job) => (
                <div key={job.company} className="relative">
                  <div className="absolute -left-[calc(2rem+5px)] top-1.5 h-3 w-3 rounded-full border-2 border-brand-600 bg-white" />
                  <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h4 className="font-semibold text-slate-900">
                          {job.role}
                        </h4>
                        <p className="text-brand-600">{job.company}</p>
                      </div>
                      <span className="mt-1 text-sm font-medium text-slate-400 sm:mt-0">
                        {job.period}
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {job.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-2">
            <h3 className="mb-8 text-lg font-semibold text-slate-900">
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.school}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <p className="font-semibold text-slate-900">{edu.degree}</p>
                  <p className="mt-1 text-brand-600">{edu.school}</p>
                  <p className="mt-2 text-sm text-slate-400">{edu.year}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-brand-100 bg-brand-50 p-6">
              <h4 className="font-semibold text-brand-900">Certifications</h4>
              <ul className="mt-3 space-y-2 text-sm text-brand-800">
                <li>Certified Business Analyst Fundamental from Coursera</li>
                <li>Certified Business Analyst from ScrumStudy</li>
                <li>Certified AI Business Professional from HP</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
