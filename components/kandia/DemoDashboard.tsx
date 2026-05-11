"use client";

import { useState } from "react";
import { Badge, Logo } from "./ui";
import DashboardScreen from "./screens/DashboardScreen";
import CareerProfileScreen from "./screens/CareerProfileScreen";
import OpportunityHubScreen from "./screens/OpportunityHubScreen";
import GrowthPlanScreen from "./screens/GrowthPlanScreen";
import ApplicationStudioScreen from "./screens/ApplicationStudioScreen";
import InterviewArenaScreen from "./screens/InterviewArenaScreen";
import CohortIntelligenceScreen from "./screens/CohortIntelligenceScreen";

type Screen =
  | "dashboard"
  | "profile"
  | "opportunities"
  | "growth"
  | "studio"
  | "interview"
  | "cohort";

const screens: { id: Screen; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "profile", label: "Career Profile" },
  { id: "opportunities", label: "Opportunity Hub" },
  { id: "growth", label: "Growth Plan" },
  { id: "studio", label: "Application Studio" },
  { id: "interview", label: "Interview Arena" },
  { id: "cohort", label: "Cohort Intelligence" },
];

export default function DemoDashboard({ onBack }: { onBack: () => void }) {
  const [activeScreen, setActiveScreen] = useState<Screen>("dashboard");

  return (
    <main className="min-h-screen bg-[#F7F4ED] p-4 text-[#0F172A]">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
          <Logo small />

          <div className="mt-7 rounded-3xl bg-[#0F172A] p-5 text-white">
            <Badge label="Demo mode" tone="dark" />
            <p className="mt-3 text-sm leading-6 text-slate-300">
              No personal data required. Explore the full KandiaAI journey.
            </p>
          </div>

          <nav className="mt-7 space-y-2">
            {screens.map((screen) => (
              <button
                key={screen.id}
                onClick={() => setActiveScreen(screen.id)}
                className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-black transition ${
                  activeScreen === screen.id
                    ? "bg-[#0F172A] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {screen.label}
              </button>
            ))}
          </nav>

          <button
            onClick={onBack}
            className="mt-8 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black transition hover:bg-slate-50"
          >
            Back to landing
          </button>
        </aside>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          {activeScreen === "dashboard" && <DashboardScreen />}

          {activeScreen === "profile" && <CareerProfileScreen />}

          {activeScreen === "opportunities" && <OpportunityHubScreen />}  

          {activeScreen === "growth" && <GrowthPlanScreen />}

          {activeScreen === "studio" && <ApplicationStudioScreen />}

          {activeScreen === "interview" && <InterviewArenaScreen />}

          {activeScreen === "cohort" && <CohortIntelligenceScreen />}
        </section>
      </div>
    </main>
  );
}