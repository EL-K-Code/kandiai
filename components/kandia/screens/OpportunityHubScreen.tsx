import { Badge } from "../ui";

const savedOpportunities = [
  {
    title: "Junior Data Analyst",
    company: "Mansa Data Lab",
    source: "LinkedIn",
    location: "Dakar · Hybrid",
    score: "86%",
    status: "Interview",
    summary:
      "Dashboards, SQL reporting, Power BI, stakeholder communication and business insights.",
  },
  {
    title: "AI Product Intern",
    company: "AfriCloud Systems",
    source: "Email",
    location: "Remote",
    score: "78%",
    status: "Follow-up",
    summary:
      "AI workflow design, user testing, product documentation and automation prototypes.",
  },
  {
    title: "Business Data Intern",
    company: "GreenPay Africa",
    source: "WhatsApp",
    location: "Abidjan · On-site",
    score: "72%",
    status: "Applied",
    summary:
      "Business dashboards, operational data analysis and weekly performance reporting.",
  },
  {
    title: "Data for Impact Fellow",
    company: "Impact Lab Africa",
    source: "Telegram",
    location: "Lomé · Hybrid",
    score: "74%",
    status: "Prepare",
    summary:
      "Monitoring dashboards, data cleaning, social impact reporting and presentation.",
  },
];

const recurringSkills = [
  {
    skill: "SQL",
    count: "7 opportunities",
    priority: "High",
    reason: "Required for reporting, analytics and business data roles.",
  },
  {
    skill: "Business communication",
    count: "6 opportunities",
    priority: "High",
    reason: "Needed to explain insights to non-technical teams.",
  },
  {
    skill: "Data storytelling",
    count: "6 opportunities",
    priority: "High",
    reason: "Often mentioned for dashboard and reporting responsibilities.",
  },
  {
    skill: "Power BI",
    count: "5 opportunities",
    priority: "Medium",
    reason: "Strong signal for analytics and monitoring roles.",
  },
  {
    skill: "Cloud basics",
    count: "4 opportunities",
    priority: "Medium",
    reason: "Useful for modern data and AI product environments.",
  },
];

const sources = [
  "Paste text",
  "URL",
  "WhatsApp",
  "Email",
  "Telegram",
  "Manual",
];

export default function OpportunityHubScreen() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
          Opportunity Hub
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0F172A]">
          Capture real opportunities from anywhere.
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">
          KandiaAI is designed for African realities: opportunities can come
          from LinkedIn, WhatsApp groups, emails, Telegram channels, company
          websites, school announcements or informal recommendations.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge label="Add opportunity" tone="green" />
            <Badge label="No scraping required" />
          </div>

          <h3 className="mt-5 text-2xl font-black text-[#0F172A]">
            Paste an offer or opportunity.
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            In the V0, KandiaAI does not apply automatically and does not scrape
            LinkedIn. The candidate saves the opportunity, KandiaAI analyzes it,
            then the candidate applies on the original platform.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {sources.map((source, index) => (
              <button
                key={source}
                className={`rounded-2xl px-4 py-3 text-sm font-black transition ${
                  index === 0
                    ? "bg-[#0F172A] text-white hover:bg-slate-800"
                    : "border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50"
                }`}
              >
                {source}
              </button>
            ))}
          </div>

          <textarea
            className="mt-5 min-h-44 w-full rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 outline-none"
            defaultValue={`Junior Data Analyst Intern

We are looking for a junior data analyst to support dashboard development, SQL reporting, Power BI visualizations and business insight communication. The candidate should be comfortable with Excel, SQL basics, Python or Power BI, and able to explain findings clearly to non-technical stakeholders.`}
          />

          <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none"
              placeholder="Optional source link"
              defaultValue="https://linkedin.com/jobs/demo-opportunity"
            />

            <button className="rounded-2xl bg-[#0F172A] px-5 py-4 text-sm font-black text-white transition hover:bg-slate-800">
              Analyze & save
            </button>
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Saved opportunities
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                The candidate can save several opportunities and choose one
                active job for matching, application and interview prep.
              </p>
            </div>

            <div className="rounded-3xl bg-white px-5 py-4 text-center shadow-sm">
              <p className="text-4xl font-black text-[#0F172A]">4</p>
              <p className="text-xs font-bold text-slate-500">saved</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {savedOpportunities.map((job, index) => (
              <article
                key={job.title}
                className={`rounded-3xl border p-4 shadow-sm ${
                  index === 0
                    ? "border-[#0F172A] bg-[#0F172A] text-white"
                    : "border-slate-200 bg-white text-[#0F172A]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-black">{job.title}</h4>
                    <p
                      className={`mt-1 text-sm font-semibold ${
                        index === 0 ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {job.company} · {job.source}
                    </p>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        index === 0 ? "text-slate-400" : "text-slate-400"
                      }`}
                    >
                      {job.location}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      index === 0
                        ? "bg-white text-[#0F172A]"
                        : "bg-[#ECFDF5] text-[#047857]"
                    }`}
                  >
                    {job.score}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm leading-6 ${
                    index === 0 ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {job.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      index === 0
                        ? "bg-white/10 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {job.status}
                  </span>

                  {index === 0 && (
                    <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#D97706]">
                      Active opportunity
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Saved Opportunities Intelligence
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                KandiaAI identifies the skills that appear repeatedly in the
                opportunities the user actually wants.
              </p>
            </div>

            <Badge label="Market signals" tone="green" />
          </div>

          <div className="mt-6 space-y-4">
            {recurringSkills.map((item) => (
              <div key={item.skill} className="rounded-3xl bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-black text-[#0F172A]">{item.skill}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.reason}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-700">
                      {item.count}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-black ${
                        item.priority === "High"
                          ? "bg-[#FFF7ED] text-[#D97706]"
                          : "bg-[#ECFDF5] text-[#047857]"
                      }`}
                    >
                      {item.priority} priority
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-[#0F172A] p-6 text-white">
          <Badge label="Active opportunity" tone="dark" />

          <h3 className="mt-5 text-3xl font-black">
            Junior Data Analyst · Mansa Data Lab
          </h3>

          <p className="mt-3 text-sm font-semibold text-slate-300">
            Dakar · Hybrid · Source: LinkedIn
          </p>

          <p className="mt-5 text-sm leading-7 text-slate-300">
            KandiaAI uses this active opportunity to generate the match score,
            application package and interview preparation. Other saved
            opportunities still influence the global Growth Plan.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-white/10 p-5">
              <p className="text-sm font-bold text-slate-300">Match score</p>
              <p className="mt-2 text-5xl font-black">86%</p>
            </div>

            <div className="rounded-3xl bg-white/10 p-5">
              <p className="text-sm font-bold text-slate-300">Next action</p>
              <p className="mt-2 text-lg font-black">
                Prepare application package
              </p>
            </div>
          </div>

          <button className="mt-7 w-full rounded-2xl bg-white px-4 py-4 text-sm font-black text-[#0F172A] transition hover:bg-slate-100">
            Open Application Studio
          </button>
        </section>
      </div>
    </div>
  );
}