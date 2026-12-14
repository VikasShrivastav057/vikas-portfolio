export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap section split about">
      <div>
        <p className="eyebrow">About me</p>
        <h2 id="about-title">From hiring briefs to product decisions<span className="dot">.</span></h2>
      </div>
      <div className="prose">
        <p>When a client asks for a technical hire, my first question is what that person needs to deliver. The answer often changes which skills are essential and what I ask in the interview.</p>
        <p>I brought the same habit to the NextLeap Product Manager Fellowship. For my graduation project, I looked at why someone might need another home service yet struggle to pick a package. That led me to prototype a guide and test it with returning customers.</p>
        <p>My knowledge of Salesforce CRM helps me ask more precise questions about reporting roles. For example, does the team need someone to build a dashboard, or someone to connect Salesforce records and verify the numbers behind it?</p>
        <p>I use AI to help build and debug prototypes. For MF Facts, I defined when the assistant should answer from a source, ask for clarification or decline a request.</p>
      </div>
    </section>
  );
}
