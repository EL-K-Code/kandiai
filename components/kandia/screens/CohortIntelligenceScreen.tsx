import { Badge, StatCard } from "../ui";

const cohortGaps = [
  {
    skill: "SQL",
    level: 64,
    priority: "High",
    recommendation: "Run a 2-week SQL clinic for data and business roles.",
  },
  {
    skill: "Interview English",
    level: 58,
    priority: "High",
    recommendation: "Organize spoken mock interviews in English.",
  },
  {
    skill: "Portfolio evidence",
    level: 55,
    priority: "High",
    recommendation: "Launch a portfolio proof sprint with GitHub/Notion links.",
  },
  {
    skill: "CV quantification",
    level: 52,
    priority: "Medium",
    recommendation: "Help learners rewrite project bullets with measurable impact.",
  },
  {
    skill: "Cloud basics",
    level: 47,
    priority: "Medium",
    recommendation: "Recommend beginner cloud resources for digital roles.",
  },
];

const workshops = [
  {
    title: "SQL Clinic",
    audience: "Data / finance / business candidates",
    impact: "Improve technical readiness for 64% of the cohort.",
  },
  {
    title: "Portfolio Proof Sprint",
    audience: "Final-year students and graduates",
    impact: "Help candidates convert projects into visible evidence.",
  },
  {
    title: "Spoken Interview Week",
    audience: "Candidates applying to international roles",
    impact: "Reduce hesitation words and improve answer structure.",
  },
];

const privacyRules = [
  "Institution sees only its own cohort.",
  "Data is aggregated by default.",
  "Private CVs are not exposed.",
  "Individual coaching requires candidate consent.",
];

const learners = [
  {
    name: "A. Komla",
    target: "Junior Data Analyst",
    readiness: "73%",
    status: "Interview prep",
  },
  {
    name: "M. Diop",
    target: "Business Analyst Intern",
    readiness: "68%",
    status: "Application ready",
  },
  {
    name: "S. Mensah",
    target: "AI Product Intern",
    readiness: "71%",
    status: "Growth plan",
  },
];

export default function CohortIntelligenceScreen() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
          Cohort Intelligence
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0F172A]">
          Institution insights without exposing private profiles.
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">
          KandiaAI helps universities, bootcamps, NGOs and youth programs follow
          employability progress at cohort level, identify common skill gaps and
          organize targeted workshops.
        </p>
      </div>

      <section className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
              Institution account
            </p>
            <h3 className="mt-2 text-2xl font-black text-[#0F172A]">
              Digital Talent Cohort · 2026
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Invite code:{" "}
              <span className="font-black text-[#0F172A]">KANDIA-2026</span>
            </p>
          </div>

          <Badge label="Aggregated by default" tone="green" />
        </div>
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <StatCard title="Learners" value="248" />
        <StatCard title="Opportunities saved" value="1,126" />
        <StatCard title="Applications ready" value="684" />
        <StatCard title="Interview practices" value="392" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Cohort skill gaps
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Skills most frequently missing across the institution’s cohort.
              </p>
            </div>

            <Badge label="Actionable insights" />
          </div>

          <div className="mt-6 space-y-4">
            {cohortGaps.map((gap) => (
              <article key={gap.skill} className="rounded-3xl bg-slate-50 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-black text-[#0F172A]">{gap.skill}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {gap.recommendation}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      gap.priority === "High"
                        ? "bg-[#FFF7ED] text-[#D97706]"
                        : "bg-[#ECFDF5] text-[#047857]"
                    }`}
                  >
                    {gap.priority}
                  </span>
                </div>

                <Progress label="Need support" value={gap.level} />
              </article>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-[2rem] bg-[#0F172A] p-6 text-white">
            <Badge label="Privacy-first" tone="dark" />

            <h3 className="mt-5 text-2xl font-black">Consent by design.</h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              KandiaAI gives institutions useful cohort-level insights without
              exposing private candidate data by default.
            </p>

            <div className="mt-6 space-y-3">
              {privacyRules.map((rule) => (
                <div
                  key={rule}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm font-bold"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-black text-[#0F172A]">
                    ✓
                  </span>
                  {rule}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-black text-[#0F172A]">
              Recommended workshops
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              KandiaAI turns cohort gaps into practical program actions.
            </p>

            <div className="mt-5 space-y-3">
              {workshops.map((workshop) => (
                <article
                  key={workshop.title}
                  className="rounded-2xl bg-slate-50 p-4"
                >
                  <h4 className="font-black text-[#0F172A]">
                    {workshop.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-500">
                    {workshop.audience}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">
                    {workshop.impact}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-2xl font-black text-[#0F172A]">
              Cohort learners preview
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Individual names are masked in the demo. Full individual coaching
              access requires candidate consent.
            </p>
          </div>

          <Badge label="Consent required" tone="green" />
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
          <div className="grid grid-cols-4 bg-[#F7F4ED] px-5 py-4 text-xs font-black uppercase tracking-wide text-slate-500">
            <div>Learner</div>
            <div>Target role</div>
            <div>Readiness</div>
            <div>Status</div>
          </div>

          {learners.map((learner) => (
            <div
              key={learner.name}
              className="grid grid-cols-4 border-t border-slate-200 px-5 py-4 text-sm"
            >
              <div className="font-black text-[#0F172A]">{learner.name}</div>
              <div className="font-semibold text-slate-600">
                {learner.target}
              </div>
              <div className="font-black text-[#047857]">
                {learner.readiness}
              </div>
              <div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">
                  {learner.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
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