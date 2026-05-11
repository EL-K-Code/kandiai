import { Badge } from "../ui";

const packageItems = [
  {
    title: "Tailored CV content",
    description:
      "Optimized CV bullets based on the active opportunity and validated career evidence.",
    status: "Ready for review",
  },
  {
    title: "Cover letter",
    description:
      "A personalized motivation letter aligned with the job, company and candidate profile.",
    status: "Draft generated",
  },
  {
    title: "Application email",
    description:
      "A short, professional email the candidate can copy, edit and send manually.",
    status: "Ready",
  },
  {
    title: "LinkedIn message",
    description:
      "A concise message to contact a recruiter, alumni or employee professionally.",
    status: "Ready",
  },
  {
    title: "WhatsApp professional message",
    description:
      "A respectful short message for opportunities shared through WhatsApp or informal networks.",
    status: "Ready",
  },
  {
    title: "60-second pitch",
    description:
      "A short spoken pitch for interviews, networking calls and international programs.",
    status: "Needs practice",
  },
];

const pipeline = [
  "Saved",
  "Prepare",
  "Ready",
  "Applied",
  "Follow-up",
  "Interview",
  "Offer",
  "Rejected",
];

const qualityChecks = [
  "No invented experience",
  "Claims linked to profile evidence",
  "Human validation required",
  "Application adapted to active opportunity",
];

export default function ApplicationStudioScreen() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
          Application Studio
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0F172A]">
          KandiaAI prepares. You review and apply.
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">
          KandiaAI generates responsible application materials from the active
          opportunity and validated Smart Career Profile. The candidate always
          reviews and applies manually on LinkedIn, job boards or company
          websites.
        </p>
      </div>

      <section className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
              Active opportunity
            </p>
            <h3 className="mt-2 text-2xl font-black text-[#0F172A]">
              Junior Data Analyst · Mansa Data Lab
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Source: LinkedIn · Dakar · Hybrid · Match score: 86%
            </p>
          </div>

          <Badge label="86% match" tone="green" />
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Generated application package
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Each document is generated from the active job and validated
                candidate evidence.
              </p>
            </div>

            <Badge label="Human review required" />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {packageItems.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-black text-[#0F172A]">{item.title}</h4>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-700">
                    {item.status}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                <button className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black transition hover:bg-slate-50">
                  Open draft
                </button>
              </article>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-[2rem] bg-[#0F172A] p-6 text-white">
            <Badge label="Integrity check" tone="dark" />

            <h3 className="mt-5 text-2xl font-black">
              No invented experience detected.
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              KandiaAI checks that generated claims remain connected to the
              candidate&apos;s Smart Career Profile. The candidate validates
              before using the content.
            </p>

            <div className="mt-6 space-y-3">
              {qualityChecks.map((check) => (
                <div
                  key={check}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 text-sm font-bold"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-black text-[#0F172A]">
                    ✓
                  </span>
                  {check}
                </div>
              ))}
            </div>

            <button className="mt-6 w-full rounded-2xl bg-white px-4 py-4 text-sm font-black text-[#0F172A] transition hover:bg-slate-100">
              Mark package as ready
            </button>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-black text-[#0F172A]">
              Application Pipeline
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              The status can be changed by the candidate or suggested by
              KandiaAI and confirmed by the candidate.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {pipeline.map((status) => (
                <div
                  key={status}
                  className={`rounded-2xl p-3 text-center text-xs font-black ${
                    status === "Ready" || status === "Interview"
                      ? "bg-[#0F172A] text-white"
                      : "bg-slate-50 text-slate-600"
                  }`}
                >
                  {status}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="mt-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge label="Preview" tone="green" />

            <h3 className="mt-4 text-2xl font-black text-[#0F172A]">
              Example generated email
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              This is a sample preview. In the functional MVP, the candidate can
              edit, copy and mark the opportunity as applied.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F7F4ED] p-5">
            <p className="text-sm font-black text-[#0F172A]">
              Subject: Application — Junior Data Analyst
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              Dear Hiring Team,
              <br />
              <br />
              I am applying for the Junior Data Analyst position at Mansa Data
              Lab. My profile combines Power BI dashboarding, Python-based data
              analysis and experience turning data into actionable insights.
              I would be glad to contribute to your reporting and analytics
              projects.
              <br />
              <br />
              Best regards,
              <br />
              Komla
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-[#0F172A] px-4 py-3 text-sm font-black text-white">
                Copy email
              </button>

              <button className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black">
                Edit draft
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}