# Dev Challenge Assignment

> **By:** Dewald Krynauw · **Date:** Oct 30, 2025

---

## Option 1 — AI-Powered Daily Journal App *(Selected)*

### Project Summary

Build a simple journaling app where users can:

- Write a daily entry
- Get an AI-generated summary, mood detection, or reflection
- Schedule a daily reminder via cron to prompt the user to journal

---

### Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js (App Router), TailwindCSS + Shadcn |
| **Backend** | Convex (Database, Functions, Cron Jobs) |
| **AI Integration** | OpenAI or equivalent (summarisation or mood classification) |
| **Tooling** | Cursor or GitHub Copilot (optional, developer's own use) |
| **Deployment** | Vercel (with environment variables) |

---

### Requirements

| Feature | What It Tests | Upskill Opportunity |
|---|---|---|
| 📝 Create / Edit / Delete journal entries | Convex DB & Types | Learn Convex schemas & type safety |
| 🎨 Tailwind + Shadcn UI for entry editor and list | UI skills, component structure, consistency, mobile responsiveness | Practice Tailwind typography, spacing, and Shadcn component reuse. Mobile responsiveness |
| ✨ AI summary of journal entry | OpenAI API integration | Prompt engineering basics, API handling |
| 🕒 Cron to remind user to write daily | Convex scheduler — Email or Push notification | Learn about background jobs and crons. Suggested: **Resend** (email reminders) or **OneSignal** (push notifications) |
| 🧪 GitHub repo with commits and README | Coding practice, Git hygiene | Emphasize commit clarity, writing project docs |
| 🚀 Deploy to Vercel with env vars | Deployment & environment handling | Real-world deployment practice |
| 🔍 Optional — basic unit test or e2e flow check | QA thinking | Intro to testing mindset |

---

### Evaluation Criteria

| Area | What to Look For |
|---|---|
| **Code Quality** | Clean, readable, modular code with Git history |
| **Design** | Sensible layout, consistent spacing/typography, good use of Shadcn |
| **AI Integration** | Functional use of OpenAI API with clear UX |
| **Dev Workflow** | Use of Cursor or AI assistance where appropriate, not overused |
| **Problem-Solving** | How unfamiliar tools (Convex, cron) are implemented |
| **Learning Mindset** | Do they ask good questions? Leave notes or TODOs if stuck? |
| **Deployment** | Can they go end-to-end and ship a working app? |

---

### Suggested Timeline

| Days | Focus |
|---|---|
| **Day 1–2** | Set up stack, create journal UI, basic DB schema |
| **Day 3** | Integrate OpenAI + basic AI summary |
| **Day 4** | Add cron + environment handling + test deployment |
| **Day 5** | Polish, cleanup, push to GitHub with README |

---

### Final Deliverables

- [ ] GitHub repo (with commits and README)
- [ ] Live Vercel app
- [ ] Short Loom / video walkthrough

---

### Bonus / Stretch Goals

- [ ] Sentiment graph over time
- [ ] Search across journal entries
- [ ] Markdown support in journal editor
- [ ] Tamagotchi-style companion that reacts to mood over time (gets sad or grows)

---

## Option 2 — "Are You Okay?" Wellness Check-In App

### Concept

A company wellness platform built around a daily end-of-day check-in. No AI — purely data-driven.

### Core Features

**Company & Group Structure**
- A company can register on the platform
- Supports groups/divisions that infinitely nest (e.g. Company → Division → Team → Sub-team)
- An individual belongs to one or more groups

**Daily Check-In Flow**
- Users receive a daily push notification or email reminder: *"Are you okay?"*
- Response is a simple **Red / Amber / Green** selection
- Optional personal note attached to the response
- Note can be made **public to the group** or kept private

**Dashboard**
- View your own sentiment history over time
- View group-level sentiment aggregation
- View organisation-wide health trends

---

### Tech Stack

Same as Option 1, minus AI integration:

| Layer | Technology |
|---|---|
| **Frontend** | Next.js (App Router), TailwindCSS + Shadcn |
| **Backend** | Convex (Database, Functions, Cron Jobs) |
| **AI Integration** | *(Not required)* |
| **Tooling** | Cursor or GitHub Copilot (optional, developer's own use) |
| **Deployment** | Vercel (with environment variables) |

---

### Requirements

| Feature | What It Tests | Upskill Opportunity |
|---|---|---|
| 🏢 Company + nested group registration | Convex DB & recursive data structures | Learn Convex schemas, relational-style data modelling |
| 👤 User belongs to one or more groups | Convex DB & Types | Many-to-many relationships in Convex |
| 🎨 Tailwind + Shadcn UI for check-in and dashboard | UI skills, component structure, consistency, mobile responsiveness | Practice Tailwind typography, spacing, and Shadcn component reuse |
| 🔴🟡🟢 Daily Red / Amber / Green check-in with optional note | Core UX & DB writes | Simple form handling, Convex mutations |
| 🔒 Note visibility toggle (private vs. public to group) | Access control logic | Convex query filtering by permission |
| 📊 Dashboard — personal, group, and org sentiment over time | Data aggregation & visualisation | Charting libraries (e.g. Recharts), Convex queries |
| 🕒 Cron to send daily reminder | Convex scheduler — Email or Push notification | Background jobs and crons. Suggested: **Resend** (email) or **OneSignal** (push) |
| 🧪 GitHub repo with commits and README | Coding practice, Git hygiene | Commit clarity, writing project docs |
| 🚀 Deploy to Vercel with env vars | Deployment & environment handling | Real-world deployment practice |
| 🔍 Optional — basic unit test or e2e flow check | QA thinking | Intro to testing mindset |

---

### Evaluation Criteria

Same rubric as Option 1:

| Area | What to Look For |
|---|---|
| **Code Quality** | Clean, readable, modular code with Git history |
| **Design** | Sensible layout, consistent spacing/typography, good use of Shadcn |
| **Dev Workflow** | Use of Cursor or AI assistance where appropriate, not overused |
| **Problem-Solving** | How unfamiliar tools (Convex, nested data, cron) are implemented |
| **Learning Mindset** | Do they ask good questions? Leave notes or TODOs if stuck? |
| **Deployment** | Can they go end-to-end and ship a working app? |

---

### Suggested Timeline

| Days | Focus |
|---|---|
| **Day 1–2** | Set up stack, company/group/user schema, basic check-in UI |
| **Day 3** | Dashboard — personal and group sentiment views |
| **Day 4** | Add cron reminder + environment handling + test deployment |
| **Day 5** | Polish, cleanup, push to GitHub with README |

---

### Final Deliverables

- [ ] GitHub repo (with commits and README)
- [ ] Live Vercel app
- [ ] Short Loom / video walkthrough
