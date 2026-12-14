export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap section split about">
      <div>
        <p className="eyebrow">About me</p>
        <h2 id="about-title">From hiring briefs to AI product management<span className="dot">.</span></h2>
      </div>
      <div className="prose">
        <p>When a client asks for a technical hire, my first question is what that person needs to deliver. I bring the same approach to AI business analysis. What decision does the user need to make, what evidence does the AI need and when should a person step in?</p>
        <p>For my graduation project in the NextLeap Product Manager Fellowship, I investigated why returning customers struggled to choose a home service. I built and tested an AI service guide that lets people describe the problem in their own words.</p>
        <p>My knowledge of Salesforce CRM helps me ask more precise questions about reporting roles. For example, does the team need someone to build a dashboard, or someone to connect Salesforce records and verify the numbers behind it?</p>
        <p>My prompt engineering work on MF Facts started with three decisions. When should the assistant cite a source, ask a follow-up question or decline a request? I used AI to help build and debug the prototype, then checked its responses against those rules.</p>
      </div>
    </section>
  );
}
