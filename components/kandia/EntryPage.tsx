import { Badge, JourneyStep, Logo } from "./ui";

export default function EntryPage({
  onStartDemo,
}: {
  onStartDemo: () => void;
}) {
  return (
    <main className="min-h-screen bg-[#F7F4ED] text-[#0F172A]">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
        <header className="flex items-center justify-between">
          <Logo />

          <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-black shadow-sm transition hover:bg-slate-50">
            Sign in
          </button>
        </header>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge label="Premium product demo" tone="green" />

            <h2 className="mt-6 max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Build your profile. Read the market. Apply better.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              KandiaAI helps African talent transform real skills, projects and
              experiences into concrete professional opportunities through a
              living career profile, opportunity intelligence, growth plans,
              stronger applications and interview readiness.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onStartDemo}
                className="rounded-2xl bg-[#0F172A] px-6 py-4 text-sm font-black text-white shadow-sm transition hover:bg-slate-800"
              >
                Try demo without account
              </button>

              <button className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-black shadow-sm transition hover:bg-slate-50">
                Create account
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Badge label="African-first" />
              <Badge label="Low-bandwidth friendly" />
              <Badge label="No invented experience" />
              <Badge label="Human validation" />
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="rounded-[1.5rem] bg-[#0F172A] p-6 text-white">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-300">
                2-minute product journey
              </p>
              <h3 className="mt-4 text-3xl font-black">
                From skills to opportunities
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                The demo shows the full KandiaAI flow: profile, opportunities,
                skill gaps, growth plan, application and interview preparation.
              </p>
            </div>

            <div className="mt-5 grid gap-3">
              <JourneyStep number="1" title="Build Career Profile" />
              <JourneyStep number="2" title="Save Real Opportunities" />
              <JourneyStep number="3" title="Generate Growth Plan" />
              <JourneyStep number="4" title="Prepare Application" />
              <JourneyStep number="5" title="Practice Interview" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}