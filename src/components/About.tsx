export default function About() {
  const stats = [
    { value: "6+", label: "Years Experience in Technical Recruiting" },
    { value: "3+", label: "Years Experience in Requirement Gathering" },
  ];

  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              About Me
            </p>
            <h2 className="section-title mt-2">
            Passionate about building AI-powered products that solve real user problems.
            </h2>
            <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
              <p>
              Aspiring AI Product Manager with 6+ years of experience in Technical Recruiting, Business Analysis, and requirements gathering. Experienced in working with stakeholders, understanding business needs, and delivering user-focused, AI-driven product solutions.
              </p>
              <p>
              I'm a Technical Recruiter with a passion for finding the best candidates for the projects. While working as a Technical Recruiter, I have also worked on requirement gathering and product management.
              </p>
             </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="text-3xl font-bold text-brand-600">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <h3 className="font-semibold text-brand-900">What drives me</h3>
              <ul className="mt-3 space-y-2 text-sm text-brand-800">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  Building products that democratize access to AI
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  Data-informed decision making with user empathy
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  Cross-functional collaboration at scale
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
