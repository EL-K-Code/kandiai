import { Badge } from "../ui";

const evidenceItems = [
  {
    title: "Experiences",
    text: "Internships, jobs, volunteering, leadership and professional exposure.",
    items: ["WFP Data Assistant", "Student project lead", "Community volunteer"],
  },
  {
    title: "Projects",
    text: "Dashboards, notebooks, reports, applications and portfolio work.",
    items: ["Power BI dashboard", "Python analysis notebook", "JobCopilot prototype"],
  },
  {
    title: "Skills & tools",
    text: "Technical skills, business skills, languages and tools.",
    items: ["Python", "SQL", "Power BI", "Statistics", "French / English"],
  },
  {
    title: "Proof library",
    text: "GitHub links, portfolio links, certificates, reports and measurable results.",
    items: ["GitHub link", "Portfolio page", "Certificate", "Project report"],
  },
];

const profileSignals = [
  "Power BI dashboard",
  "Python notebooks",
  "GitHub portfolio",
  "Statistics",
  "French / English",
  "Academic projects",
];

export default function CareerProfileScreen() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
          Career Profile
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0F172A]">
          A living profile, not a static CV.
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">
          The CV is only a starting point. KandiaAI builds a full evidence-based
          career memory from projects, GitHub, portfolio links, certifications,
          experiences and achievements.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge label="Smart Career Profile" tone="green" />
            <Badge label="Source of truth" />
          </div>

          <h3 className="mt-5 text-2xl font-black text-[#0F172A]">
            Start from anything.
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Import a CV, paste LinkedIn content or build manually. Your profile
            stays editable and becomes the trusted source for applications,
            interviews and growth plans.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <button className="rounded-2xl bg-[#0F172A] px-4 py-3 text-sm font-black text-white transition hover:bg-slate-800">
              Import CV
            </button>

            <button className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black transition hover:bg-slate-50">
              Paste LinkedIn
            </button>

            <button className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black transition hover:bg-slate-50">
              Add manually
            </button>
          </div>

          <div className="mt-6 grid gap-4">
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none"
              placeholder="Professional headline"
              defaultValue="Data & AI talent building analytics products for impact"
            />

            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none"
              placeholder="Target role"
              defaultValue="Junior Data Analyst"
            />

            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none"
              placeholder="Location / mobility"
              defaultValue="Dakar / Remote"
            />

            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none"
              placeholder="GitHub or portfolio link"
              defaultValue="github.com/demo-profile"
            />
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Profile readiness
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                KandiaAI evaluates how complete and opportunity-ready your
                career profile is.
              </p>
            </div>

            <div className="rounded-3xl bg-white px-5 py-4 text-center shadow-sm">
              <p className="text-4xl font-black text-[#0F172A]">82%</p>
              <p className="text-xs font-bold text-slate-500">ready</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <ProfileProgress label="Core information" value={90} />
            <ProfileProgress label="Project evidence" value={78} />
            <ProfileProgress label="Measurable achievements" value={62} />
            <ProfileProgress label="Portfolio proof" value={70} />
          </div>

          <div className="mt-6 rounded-[1.5rem] bg-white p-5">
            <h4 className="font-black text-[#0F172A]">Detected strengths</h4>

            <div className="mt-4 flex flex-wrap gap-2">
              {profileSignals.map((signal) => (
                <Badge key={signal} label={signal} />
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {evidenceItems.map((item) => (
          <section
            key={item.title}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-xl font-black text-[#0F172A]">{item.title}</h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              {item.text}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {item.items.map((subItem) => (
                <span
                  key={subItem}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700"
                >
                  {subItem}
                </span>
              ))}
            </div>

            <button className="mt-5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black transition hover:bg-slate-50">
              Add / edit
            </button>
          </section>
        ))}
      </div>

      <div className="mt-6 rounded-[2rem] bg-[#0F172A] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-black">Truth-first generation</h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">
              KandiaAI only generates applications, pitches and interview
              answers from validated profile evidence. No invented experience.
            </p>
          </div>

          <Badge label="Integrity check ready" tone="dark" />
        </div>
      </div>
    </div>
  );
}

function ProfileProgress({ label, value }: { label: string; value: number }) {
  return (
    <div>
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