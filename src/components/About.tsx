export default function About() {
  return (
    <section id="about" className="section-padding border-y border-[#d8ddd0] bg-[#eef0e6]">
      <div className="section-container grid gap-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="portfolio-kicker">About me</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#162b29] sm:text-4xl">From gathering requirements to testing product ideas</h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-[#485a55] sm:text-lg">
          <p>In technical recruiting, I work with teams to understand what a project needs and translate those conversations into clear requirements.</p>
          <p>At NextLeap, I used those interviewing and synthesis skills to study customer behavior, define success metrics, and build prototypes people could try.</p>
        </div>
      </div>
    </section>
  );
}
