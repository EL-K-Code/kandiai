<div align="center">

# KandiaAI

### African-first career intelligence product demo

KandiaAI explores how AI can help African talent transform real skills, projects and experiences into stronger career decisions, applications and interview preparation — without inventing experience or removing human validation.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111111)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Status](https://img.shields.io/badge/Status-Interactive%20Product%20Demo-2E8B57)

</div>

---

## Product vision

Many talented candidates have valuable skills and projects but struggle to translate them into a coherent professional profile, identify the right opportunities or prepare strong applications.

KandiaAI is designed around a simple idea:

> build from verified experience, understand the market, identify realistic gaps and help the user make better career decisions.

The current repository contains a polished, interactive frontend demonstration of that journey.

---

## What the demo includes

The product experience is organized around seven screens:

| Screen | Purpose |
| --- | --- |
| Dashboard | Overview of profile progress, opportunities and next actions |
| Career Profile | Structured representation of skills, experience and projects |
| Opportunity Hub | Exploration and organization of relevant opportunities |
| Growth Plan | Identification of skill gaps and concrete development actions |
| Application Studio | Preparation of stronger, evidence-based applications |
| Interview Arena | Structured interview-preparation experience |
| Cohort Intelligence | Higher-level view designed for programs or talent cohorts |

The landing experience presents a five-step journey:

1. build a career profile;
2. save real opportunities;
3. generate a growth plan;
4. prepare an application;
5. practice for interviews.

---

## Product principles

KandiaAI is designed around four visible principles:

- **African-first** — the product framing starts from the realities and opportunities of African talent;
- **low-bandwidth friendly** — the experience should remain accessible in constrained environments;
- **no invented experience** — recommendations and application content should be grounded in real user evidence;
- **human validation** — AI assistance should support, not silently replace, user judgment.

---

## Current implementation

This repository currently provides a frontend product demonstration built with:

- Next.js 16;
- React 19;
- TypeScript;
- Tailwind CSS;
- reusable interface components;
- client-side navigation between product screens;
- a no-account demonstration mode.

The current implementation is intended to communicate the product concept and user journey. It is not yet a complete AI backend or production SaaS platform.

---

## Local development

### Requirements

- Node.js
- npm, pnpm, yarn or Bun

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Current boundaries

The following capabilities are part of the product direction but should not be assumed to be implemented in the current repository:

- user authentication and persistent accounts;
- live job or opportunity ingestion;
- LLM-based profile analysis;
- semantic opportunity matching;
- document or CV parsing;
- application generation;
- interview scoring;
- cohort analytics backed by real data;
- production data protection and authorization.

This distinction is intentional: the repository is a **product and interface prototype**, not a claim of a complete production AI platform.

---

## Recommended next engineering milestones

1. define typed domain models for profiles, opportunities and growth plans;
2. add a FastAPI or Next.js backend layer;
3. introduce authentication and database persistence;
4. build evidence-grounded profile extraction;
5. implement transparent opportunity matching;
6. add human approval before generated application content is accepted;
7. create evaluation datasets for match quality and factuality;
8. add automated frontend and end-to-end tests;
9. deploy a safe public demo with synthetic data.

---

## Relationship to JobCopilot

KandiaAI focuses on the broader career-development journey and product experience.

[JobCopilot](https://github.com/EL-K-Code/Job-Copilot) explores the agentic backend workflow for job analysis, semantic profile retrieval, tailored application drafting, Gmail integration and follow-up management.

Together, the projects represent two complementary perspectives:

- **KandiaAI** — product vision and career user experience;
- **JobCopilot** — applied LLM workflow and agent engineering.

---

## What this project demonstrates

- product thinking for an AI-enabled career platform;
- modern frontend development with Next.js and TypeScript;
- coherent multi-screen UX design;
- responsible AI principles expressed in the product itself;
- ability to translate a broad AI concept into a concrete interactive journey.

---

## Author

**Alex Komla LABOU**  
Applied AI and Machine Learning Engineer — Research-Oriented

- GitHub: [EL-K-Code](https://github.com/EL-K-Code)
- LinkedIn: [komla-alex-labou](https://www.linkedin.com/in/komla-alex-labou/)
