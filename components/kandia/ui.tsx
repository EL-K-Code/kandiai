export function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex items-center justify-center rounded-2xl bg-[#0F172A] font-black text-white ${
          small ? "h-11 w-11 text-lg" : "h-12 w-12 text-xl"
        }`}
      >
        K
      </div>

      <div>
        <h1
          className={
            small
              ? "text-xl font-black"
              : "text-2xl font-black tracking-tight"
          }
        >
          Kandia<span className="text-[#047857]">AI</span>
        </h1>
        <p className="text-xs font-semibold text-slate-500">
          Skill-to-Opportunity Engine
        </p>
      </div>
    </div>
  );
}

export function Badge({
  label,
  tone = "default",
}: {
  label: string;
  tone?: "default" | "green" | "dark" | "gold";
}) {
  const styles = {
    default: "border-slate-200 bg-white text-slate-700",
    green: "border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]",
    dark: "border-white/20 bg-white/10 text-white",
    gold: "border-[#FED7AA] bg-[#FFF7ED] text-[#D97706]",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-4 py-2 text-xs font-black ${styles[tone]}`}
    >
      {label}
    </span>
  );
}

export function JourneyStep({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A] text-sm font-black text-white">
        {number}
      </div>
      <p className="font-black text-slate-700">{title}</p>
    </div>
  );
}

export function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{title}</p>
      <p className="mt-3 text-4xl font-black tracking-tight text-[#0F172A]">
        {value}
      </p>
    </div>
  );
}

export function ActionItem({ tag, text }: { tag: string; text: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-black text-[#047857]">
        {tag}
      </span>
      <p className="mt-3 text-sm font-bold leading-6 text-slate-700">{text}</p>
    </div>
  );
}

export function SkillSignal({
  skill,
  count,
}: {
  skill: string;
  count: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white p-4">
      <p className="text-sm font-black text-slate-700">{skill}</p>
      <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#D97706]">
        {count}
      </span>
    </div>
  );
}