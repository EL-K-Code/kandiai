import { Badge } from "../ui";

const priorityGaps = [
  {
    skill: "SQL proof",
    demand: "7 opportunities",
    current: "Missing / weak proof",
    goal: "Proven",
    progress: 32,
    action: "Complete 20 SQL queries and publish a mini-project on GitHub.",
  },
  {
    skill: "Data storytelling",
    demand: "6 opportunities",
    current: "In progress",
    goal: "Proven",
    progress: 45,
    action: "Transform one dashboard into a one-page business insight note.",
  },
  {
    skill: "Business communication",
    demand: "6 opportunities",
    current: "In progress",
    goal: "Proven",
    progress: 52,
    action: "Write a short executive summary for one analytics project.",
  },
  {
    skill: "English interview",
    demand: "4 opportunities",
    current: "In progress",
    goal: "Practiced",
    progress: 40,
    action: "Prepare 5 STAR answers in English for the active opportunity.",
  },
];

const planItems = [
  {
    period: "Today",
    title: "Add one proof to your profile",
    category: "Portfolio proof",
    text: "Attach a GitHub, dashboard, report or screenshot proving one analytics project.",
  },
  {
    period: "Week 1",
    title: "SQL Sprint",
    category: "Skill sprint",
    text: "Watch one selected SQL resource, complete 20 queries and save your SQL file as proof.",
  },
  {
    period: "Week 2",
    title: "Dashboard storytelling",
    category: "Business communication",
    text: "Take one Power BI dashboard and write a short business recommendation from it.",
  },
  {
    period: "Week 3",
    title: "Portfolio case study",
    category: "Career proof",
    text: "Publish one case study: problem, method, tools, result and link.",
  },
  {
    period: "Week 4",
    title: "Interview readiness",
    category: "Interview",
    text: "Prepare 5 STAR answers based on the active job and your validated profile evidence.",
  },
];

const resources = [
  {
    skill: "SQL",
    type: "YouTube + practice",
    resource: "SQL basics for data analysts",
    proof: "20 SQL queries on a sample dataset",
  },
  {
    skill: "Power BI",
    type: "Mini-project",
    resource: "Dashboard improvement checklist",
    proof: "Before/after dashboard screenshot",
  },
  {
    skill: "Data storytelling",
    type: "Template",
    resource: "One-page business insight note",
    proof: "PDF or portfolio note",
  },
  {
    skill: "Interview English",
    type: "Practice",
    resource: "Tell me about yourself + STAR answers",
    proof: "5 written answers reviewed by KandiaAI",
  },
];

export default function GrowthPlanScreen() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
          Growth Plan
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0F172A]">
          Your plan adapts to the opportunities you actually target.
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">
          KandiaAI does not recommend generic courses. The plan is generated
          from your Career Profile, your Target Role and the opportunities you
          saved.
        </p>
      </div>

      <section className="rounded-[2rem] bg-[#0F172A] p-6 text-white">
        <div className="grid gap-3 text-center md:grid-cols-5">
          <Equation label="Career Profile" />
          <Equation label="Target Role" />
          <Equation label="Saved Opportunities" />
          <Equation label="Skill Gap Intelligence" />
          <Equation label="Career Growth Plan" strong />
        </div>

        <p className="mt-5 text-center text-sm leading-7 text-slate-300">
          The goal is not only to learn. The goal is to learn, practice, prove
          and become more credible for real opportunities.
        </p>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Priority skill gaps
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Skills are prioritized by how often they appear in saved
                opportunities.
              </p>
            </div>

            <Badge label="Skill Gap Intelligence" tone="green" />
          </div>

          <div className="mt-6 space-y-4">
            {priorityGaps.map((gap) => (
              <article key={gap.skill} className="rounded-3xl bg-slate-50 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-black text-[#0F172A]">{gap.skill}</h4>
                    <p className="mt-1 text-sm text-slate-500">
                      Demand signal: {gap.demand}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-700">
                      {gap.current}
                    </span>
                    <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-black text-[#047857]">
                      Goal: {gap.goal}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {gap.action}
                </p>

                <Progress label="Progress to proof" value={gap.progress} />
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                30-day Career Growth Plan
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Weekly actions connected to real opportunities.
              </p>
            </div>

            <div className="rounded-3xl bg-white px-5 py-4 text-center shadow-sm">
              <p className="text-4xl font-black text-[#0F172A]">30</p>
              <p className="text-xs font-bold text-slate-500">days</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {planItems.map((item) => (
              <article key={item.period} className="rounded-3xl bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge label={item.period} />
                  <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#D97706]">
                    {item.category}
                  </span>
                </div>

                <h4 className="mt-3 font-black text-[#0F172A]">{item.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-2xl font-black text-[#0F172A]">
              Recommended resources and proof tasks
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              In the V0, KandiaAI can recommend selected YouTube resources,
              official documentation, simple exercises and mini-projects. Each
              resource must lead to proof.
            </p>
          </div>

          <Badge label="Learn → Practice → Prove" tone="green" />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {resources.map((resource) => (
            <article
              key={resource.skill}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-black text-[#0F172A]">{resource.skill}</h4>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-700">
                  {resource.type}
                </span>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Resource: <span className="font-bold">{resource.resource}</span>
              </p>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Proof to add: <span className="font-bold">{resource.proof}</span>
              </p>

              <button className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black transition hover:bg-slate-50">
                Open resource
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Equation({ label, strong = false }: { label: string; strong?: boolean }) {
  return (
    <div
      className={`rounded-2xl px-4 py-5 text-sm font-black ${
        strong ? "bg-white text-[#0F172A]" : "bg-white/10 text-white"
      }`}
    >
      {label}
    </div>
  );
}

function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div className="mt-4">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-semibold text-slate-600">{label}</span>
        <span className="font-black text-[#0F172A]">{value}%</span>
      </div>

      <div className="h-2.5 rounded-full bg-white">
        <div
          className="h-2.5 rounded-full bg-[#047857]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}