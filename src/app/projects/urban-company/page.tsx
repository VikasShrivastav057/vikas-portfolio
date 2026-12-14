import Image from "next/image";
import PortfolioStudy, { Flow, Reading, Resources, type Chapter } from "@/components/PortfolioStudy";
import { urban } from "@/lib/nextleap";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(urban.href, "Urban Company · Help Me Choose",
  "An independent NextLeap case study on 90-day repeat bookings, customer research, service selection and the Help Me Choose MVP.");

const chapters: Chapter[] = [
  {
    id: "goal", label: "The 90-day goal", title: "The next job might be different",
    body: <>
      <p>One customer had booked an AC service. The next time they needed help, it was for home cleaning. There were so many partial cleaning packages that the customer struggled to choose and did not book again.</p>
      <p>A shortcut to the last booking would have brought that person straight back to AC service. I wanted to test whether we could help someone with a new need find the right package while keeping prices and professional policies fixed.</p>
      <Reading title="What counts as a repeat?"><p>Start with each customer’s first eligible core service completed in the cohort month. Follow that customer for 90 days and count a second qualifying completion in any category once. Exclude InstaHelp from the starting cohort and exclude redos, warranty visits and refunded bookings from repeats.</p></Reading>
    </>,
  },
  {
    id: "discovery", label: "Review analysis", title: "What 1,500 public reviews could tell me",
    body: <>
      <p>In Discovery Studio, I used AI-assisted labels to organize Google Play feedback by issue, category and point in the journey. I could trace a theme back to a review and check the text behind it.</p>
      <div className="figures">
        <div><strong>197</strong>Support</div>
        <div><strong>168</strong>Availability</div>
        <div><strong>127</strong>Service quality</div>
      </div>
      <p>Reviews can carry multiple labels. Support appeared most often. People who leave quietly are harder to see, and review text alone cannot establish a completed booking or its date.</p>
      <p>My initial blind label check agreed on 16 of 19 comparable items. The later 20/20 comparison followed corrections after seeing model labels. I kept the original result as the independent check.</p>
      <Resources links={[["Open Discovery Studio", urban.engine], ["AI evidence log", urban.log]]} />
    </>,
  },
  {
    id: "research", label: "Survey & interviews", title: "When did choosing become hard?",
    body: <>
      <p>Of 20 survey entries, 16 reported a completed service. Thirteen had a full 90-day window and a definite answer. <strong>Four of 13 (30.8%)</strong> said they booked again within that window. This was a small self-reported sample. Only transaction data could establish a baseline for repeat completions.</p>
      <p>In a separate question with no time limit, four of the nine non-repeat respondents later chose Urban Company for a similar job. Three chose a local provider, one contacted the same professional directly and one used another platform.</p>
      <p>Five of 12 interview records described difficulty choosing, with one approximate recency date. Some people had an urgent need or had lost trust after a poor service. Others had no second need. I focused on returning customers who knew what they wanted done but could not map it to a package.</p>
      <Reading title="Adarsh · illustrative persona"><p>Adarsh wants a clean kitchen and has no idea which add-ons cover the cabinets. He needs a plain-language explanation of what each package includes before he can compare prices.</p></Reading>
      <Resources links={[["Read anonymized research", urban.research]]} />
    </>,
  },
  {
    id: "priorities", label: "Prioritization", title: "Why I started with a guide",
    body: <>
      <p>A local provider can ask a follow-up question. The catalogue assumes the customer already knows the service name. I chose one part of that gap I could test in a prototype and estimated impact and effort before building.</p>
      <div className="choices">
        <div><h3>Help Me Choose</h3><small>High impact · Medium effort</small><p>Start here. A description works even when the next job is in a different category.</p></div>
        <div><h3>Book Again</h3><small>Medium impact · Low effort</small><p>Keep a shortcut for customers who want the same service.</p></div>
        <div><h3>Compare packages</h3><small>Medium impact · Medium effort</small><p>Offer this once the customer has two or three plausible choices.</p></div>
        <div><h3>Personalized home</h3><small>Uncertain impact · High effort</small><p>Defer it. The last booking is a weak signal for a new household problem.</p></div>
      </div>
    </>,
  },
  {
    id: "prototype", label: "Prototype", title: "From a request to a booking preview",
    body: <>
      <Flow steps={["Describe the job", "Clarify or match", "Compare scope", "Preview a slot"]} />
      <p>Try “My AC is not cooling.” A routine cleaning may sound relevant, but the symptom calls for diagnosis. The guide uses a service catalogue with language matching, including common Hindi and Hinglish phrasing. When the request is unclear, it can ask a question or withhold a suggestion.</p>
      <figure className="example-screens">
        <Image src="/work/urban-company-search.jpg" width={848} height={391} alt="Six categories in the earlier service picker, including AC repair and home cleaning" sizes="(min-width: 760px) 440px, 85vw" />
        <Image src="/work/urban-company-results.jpg" width={430} height={296} alt="Earlier tap-through result with a starting price and a prompt to confirm the repair variant" sizes="(min-width: 760px) 250px, 65vw" />
        <figcaption>Early screens for browsing categories and checking the scope of a repair.</figcaption>
      </figure>
      <p>The current prototype keeps the same guide across 194 city entries. Prices and durations come from local snapshots. Missing values are flagged. The last step simulates scheduling and payment, with a link to Urban Company for current details and actual booking.</p>
      <Resources links={[["Try Help Me Choose", urban.demo], ["City regression tests", urban.repo + "/blob/main/tests/test_city_service_guide.py"]]} />
    </>,
  },
  {
    id: "testing", label: "What changed", title: "A repair request exposed a gap",
    body: <>
      <p>Six of seven participants initially reported a suitable recommendation. A washing-machine repair request failed. I revised the repair routing, clarified scope and made inspection charges easier to distinguish from the final repair cost.</p>
      <p>All seven reported a suitable match in their latest session. Three fit the narrower target segment. Sessions spanned different prototype versions, so the retest supports that particular fix and leaves the effect on retention open.</p>
    </>,
  },
  {
    id: "measurement", label: "Success metrics", title: "Would the guide change repeat completion?",
    body: <>
      <p>I would randomly assign eligible customers after their first qualifying completion to manual browsing or browsing with the guide available. Follow both groups for the full 90 days and include everyone assigned, even if they never open the guide.</p>
      <Reading title="Proposed target · 10% relative lift">
        <p>Divide customers with another qualifying completion within 90 days by all eligible customers in each group. Compare that rate with the control. Retention impact is still unmeasured.</p>
      </Reading>
      <h3>Where the rate could change</h3>
      <Flow steps={["Return to the app", "Start a booking", "Confirm a slot", "Complete service"]} />
      <p>For the in-app journey, measure each step as a share of customers reaching the previous one in the same cohort and window. Compare across categories and check whether the guide helps with unfamiliar services.</p>
      <ul>
        <li><strong>Decision quality.</strong> Target at least 90% correct recommendations and 85% suitable selections, with 30% lower median decision time.</li>
        <li><strong>Restraint.</strong> Target at least 95% correct next actions, at most 5% unnecessary suggestions and zero unsupported factual claims in the audit.</li>
        <li><strong>Next test.</strong> Check no-need cases and unavailable listings, then watch cancellations and complaints alongside repeat completions.</li>
      </ul>
    </>,
  },
  {
    id: "materials", label: "Project materials", title: "Explore the project",
    body: <>
      <p>The graduation deck documents an earlier Delhi NCR checkout. The current prototype extends the same booking preview to other cities.</p>
      <Reading title="AI Product Management &amp; Technical Handbook"><p>An AI-assisted, source-audited companion to this case study covering review extraction, the actual recommendation architecture, evaluation, deployment and a separate vector-RAG learning tutorial. It distinguishes verified implementation from reconstructed code and proposed improvements.</p><Resources links={[["Read the technical handbook", "/resources/urban-company-ai-pm-handbook.html"]]} /></Reading>
      <Resources links={[["Graduation deck (Canva)", urban.deck], ["Source code", urban.repo], ["Research notes", urban.research], ["Test history", urban.log]]} />
    </>,
  },
];

export default function UrbanCase() {
  return <PortfolioStudy category="NextLeap graduation project · Independent study of Urban Company"
    title="Help Me Choose"
    introduction="Could simpler service selection help more customers complete a second booking within 90 days? I tested a guide that starts with a household problem."
    role="I investigated repeat needs, prioritized selection friction and used AI-assisted development to build and refine the prototype. This was independent fellowship work."
    evidence="1,500 public reviews, 20 survey entries, 12 interview records and seven reported prototype tests. Retention lift remains a hypothesis."
    links={[["Try the live MVP", urban.demo], ["Explore the research dashboard", urban.engine], ["Read the technical handbook", "/resources/urban-company-ai-pm-handbook.html"]]} chapters={chapters} />;
}
