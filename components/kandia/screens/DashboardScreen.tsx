import { ActionItem, SkillSignal, StatCard } from "../ui";

export default function DashboardScreen() {
  return (
    <div>
      <div className="rounded-[2rem] bg-[#0F172A] p-8 text-white">
        <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black">
          Career cockpit
        </div>

        <h2 className="mt-6 max-w-3xl text-4xl font-black tracking-tight md:text-5xl">
          Your next best career move is ready.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
          KandiaAI has analyzed your career profile, your target role and your
          saved opportunities. Here is your readiness cockpit.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <StatCard title="Profile readiness" value="82%" />
        <StatCard title="Application quality" value="76%" />
        <StatCard title="Interview readiness" value="68%" />
        <StatCard title="Opportunity readiness" value="73%" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-xl font-black">Today’s career actions</h3>

          <div className="mt-4 space-y-3">
            <ActionItem
              tag="Profile"
              text="Add one measurable result to your Power BI project."
            />
            <ActionItem
              tag="Skill"
              text="Complete SQL joins practice for Data Analyst roles."
            />
            <ActionItem
              tag="Follow-up"
              text="Send a professional reminder to AfriCloud Systems."
            />
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-5">
          <h3 className="text-xl font-black">Market signals</h3>
          <p className="mt-2 text-sm text-slate-600">
            Skills repeated across saved opportunities.
          </p>

          <div className="mt-4 space-y-3">
            <SkillSignal skill="SQL" count="7 opportunities" />
            <SkillSignal
              skill="Business communication"
              count="6 opportunities"
            />
            <SkillSignal skill="Data storytelling" count="6 opportunities" />
            <SkillSignal skill="Power BI" count="5 opportunities" />
          </div>
        </div>
      </div>
    </div>
  );
}