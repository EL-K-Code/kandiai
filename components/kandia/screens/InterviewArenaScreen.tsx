"use client";

import { useState } from "react";
import { Badge } from "../ui";

const interviewQuestions = [
  {
    type: "Motivation",
    question:
      "Why are you interested in the Junior Data Analyst role at Mansa Data Lab?",
    focus: "Role fit",
  },
  {
    type: "Project evidence",
    question:
      "Tell me about a data project where you created measurable impact.",
    focus: "STAR answer",
  },
  {
    type: "Technical",
    question:
      "How would you use SQL and Power BI to prepare a weekly business report?",
    focus: "Technical reasoning",
  },
  {
    type: "Communication",
    question:
      "How would you explain a dashboard insight to a non-technical manager?",
    focus: "Data storytelling",
  },
];

const speechMetrics = [
  { label: "Clarity", score: 74 },
  { label: "Structure", score: 82 },
  { label: "Evidence", score: 58 },
  { label: "Role alignment", score: 69 },
  { label: "Professional vocabulary", score: 71 },
  { label: "Confidence", score: 64 },
];

const fillerWords = [
  { word: "euh", count: 8, level: "High" },
  { word: "en fait", count: 6, level: "Medium" },
  { word: "genre", count: 4, level: "Medium" },
  { word: "voilà", count: 3, level: "Low" },
];

const improvementTips = [
  "Replace vague expressions with concrete evidence from your projects.",
  "Use the STAR method: Situation, Task, Action, Result.",
  "Reduce filler words such as “euh”, “en fait” and “genre”.",
  "Quantify your impact with numbers, tools or deliverables.",
  "Speak slower and pause instead of filling silence with hesitation words.",
];

export default function InterviewArenaScreen() {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
          Interview Arena
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0F172A]">
          Practice real spoken interviews.
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-500">
          KandiaAI simulates a job interview based on the active opportunity,
          listens to the candidate’s spoken answer, analyzes clarity, structure,
          evidence, vocabulary, hesitation words and gives improvement feedback.
        </p>
      </div>

      <section className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
              Active interview context
            </p>

            <h3 className="mt-2 text-2xl font-black text-[#0F172A]">
              Junior Data Analyst · Mansa Data Lab
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              Based on the active job, Smart Career Profile, generated CV
              content and application email.
            </p>
          </div>

          <Badge label="Spoken simulation" tone="green" />
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Interview questions
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                KandiaAI asks role-specific questions and evaluates the spoken
                answer.
              </p>
            </div>

            <Badge label="Job-specific" />
          </div>

          <div className="mt-6 space-y-4">
            {interviewQuestions.map((item, index) => (
              <article
                key={item.question}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0F172A] text-sm font-black text-white">
                    {index + 1}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-700">
                        {item.type}
                      </span>
                      <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#D97706]">
                        {item.focus}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-bold leading-7 text-slate-700">
                      {item.question}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-[#0F172A] p-6 text-white">
          <Badge label="Voice interview mode" tone="dark" />

          <h3 className="mt-5 text-3xl font-black">
            Speak your answer.
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-300">
            In the functional MVP, the candidate records an answer. KandiaAI
            transcribes it and provides feedback on both content and oral
            expression.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`flex h-28 w-28 items-center justify-center rounded-full text-sm font-black shadow-lg transition ${
                isRecording
                  ? "bg-[#D97706] text-white"
                  : "bg-white text-[#0F172A]"
              }`}
            >
              {isRecording ? "Recording..." : "Start mic"}
            </button>
          </div>

          <div className="mt-7 rounded-3xl bg-white/10 p-5">
            <p className="text-sm font-black text-white">Current question</p>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              Tell me about a data project where you created measurable impact.
            </p>
          </div>

          <button className="mt-6 w-full rounded-2xl bg-white px-4 py-4 text-sm font-black text-[#0F172A] transition hover:bg-slate-100">
            Analyze spoken answer
          </button>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-2xl font-black text-[#0F172A]">
                Transcript preview
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                KandiaAI converts the spoken answer into text for analysis.
              </p>
            </div>

            <Badge label="Speech-to-text" tone="green" />
          </div>

          <div className="mt-6 rounded-3xl bg-[#F7F4ED] p-5">
            <p className="text-sm leading-7 text-slate-700">
              “Euh, en fait, I worked on a Power BI dashboard project. The goal
              was to help users understand performance indicators. I used data
              cleaning and visualization, and genre, I tried to make the
              dashboard easier to understand. The result was a clearer report
              for decision-making.”
            </p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-black text-[#0F172A]">
            Speech feedback
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            KandiaAI evaluates not only what the candidate says, but also how
            clearly and professionally they express it.
          </p>

          <div className="mt-6 space-y-4">
            {speechMetrics.map((item) => (
              <Progress key={item.label} label={item.label} value={item.score} />
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-black text-[#0F172A]">
            Filler words detected
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            KandiaAI helps candidates reduce hesitation words and speak more
            professionally.
          </p>

          <div className="mt-6 space-y-3">
            {fillerWords.map((item) => (
              <div
                key={item.word}
                className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
              >
                <div>
                  <p className="font-black text-[#0F172A]">{item.word}</p>
                  <p className="text-sm text-slate-500">{item.count} times</p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-black ${
                    item.level === "High"
                      ? "bg-[#FFF7ED] text-[#D97706]"
                      : "bg-[#ECFDF5] text-[#047857]"
                  }`}
                >
                  {item.level}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-[#F7F4ED] p-6">
          <h3 className="text-2xl font-black text-[#0F172A]">
            Improvement plan
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            Practical coaching after the interview simulation.
          </p>

          <div className="mt-6 space-y-3">
            {improvementTips.map((tip, index) => (
              <div
                key={tip}
                className="flex items-start gap-3 rounded-2xl bg-white p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-xs font-black text-white">
                  {index + 1}
                </span>

                <p className="text-sm font-bold leading-6 text-slate-700">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-semibold text-slate-600">{label}</span>
        <span className="font-black text-[#0F172A]">{value}%</span>
      </div>

      <div className="h-2.5 rounded-full bg-slate-100">
        <div
          className="h-2.5 rounded-full bg-[#047857]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}