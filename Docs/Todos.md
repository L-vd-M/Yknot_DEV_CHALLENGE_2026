# Dev Challenge — Todo List

> **Option 1:** AI-Powered Daily Journal App
> Track progress by checking off `[ ]` → `[x]` as you complete each item.

---

## Day 1–2: Stack Setup, Journal UI & DB Schema

### Pre-Coding: Reference Walkthroughs
- [ ] Watch **Fiverr Clone** tutorial (Next.js + Convex + Shadcn) — [stack.convex.dev/fiverr-clone](https://stack.convex.dev/fiverr-clone) · Focus: Shadcn UI patterns, Convex schema structure
- [ ] Watch **Eraser Clone** tutorial (Next.js + Convex) — [stack.convex.dev/tubeGuruji-eraser-clone](https://stack.convex.dev/tubeGuruji-eraser-clone) · Focus: `useQuery` / `useMutation` wiring

> See `Personal_Docs_and_Resources/Example_Projects.md` for notes on what to look for in each video.

### Environment & Project Scaffold
- [ ] Verify Node v24.x and npm v11.x are active (`node -v && npm -v`)
- [ ] Scaffold Next.js app with TypeScript, Tailwind, ESLint, App Router, `src/` dir, and `@/*` alias
- [ ] Enter the project directory and open in VS Code
- [ ] Install recommended VS Code extensions (see Stack Setup Guide §8)
- [ ] Initialise git and make first commit (`git init`, `git add .`, `git commit`)
- [ ] Create `.env.local` with placeholder values (do NOT commit)
- [ ] Create `.env.example` with empty keys and commit it
- [ ] Verify `.env.local` is listed in `.gitignore`

### Shadcn UI
- [ ] Run `npx shadcn@latest init` — select **New York** style, **Zinc** colour, CSS variables **Yes**
- [ ] Add core components: `button card input dialog dropdown-menu textarea`

### Convex Backend
- [ ] Install Convex: `npm install convex`
- [ ] Run `npx convex dev` and log in with GitHub (creates dev instance)
- [ ] Define `journalEntries` table in `convex/schema.ts` with fields: `userId`, `content`, `createdAt`, `mood`, `moodScore`, `summary`, `tags`, `analysed`
- [ ] Add index `by_user` on `userId` in the schema
- [ ] Create `convex/journal.ts` with basic mutations: `createEntry`, `updateEntry`, `deleteEntry`
- [ ] Create `convex/journal.ts` queries: `listEntries` (by user), `getEntry` (by id)
- [ ] Test mutations and queries in the Convex dashboard

### Frontend — ConvexClientProvider
- [ ] Create `src/app/ConvexClientProvider.tsx` with `ConvexProvider` wrapping
- [ ] Wrap `{children}` in `src/app/layout.tsx` with `ConvexClientProvider`
- [ ] Add `NEXT_PUBLIC_CONVEX_URL` to `.env.local` (copy from Convex dashboard)

### Journal UI
- [ ] Build `EntryEditor` component — textarea + submit button (Shadcn `Textarea` + `Button`)
- [ ] Build `EntryCard` component — displays content, date, mood badge, AI summary
- [ ] Build `MoodBadge` component — colour-coded pill for mood label
- [ ] Build journal list page (`src/app/page.tsx`) — lists all entries using `useQuery`
- [ ] Build new entry page (`src/app/journal/new/page.tsx`) — uses `EntryEditor` with `useMutation`
- [ ] Build entry detail/edit page (`src/app/journal/[id]/page.tsx`) — edit and delete actions
- [ ] Implement delete confirmation dialog (Shadcn `Dialog`)
- [ ] Verify mobile responsiveness on all pages

---

## Day 3: OpenAI Integration & AI Summary

### OpenAI Setup
- [ ] Create an OpenAI account and obtain an API key
- [ ] Set spending limit ($5) in the OpenAI dashboard
- [ ] Store key in Convex: `npx convex env set OPENAI_API_KEY sk-...`
- [ ] Install OpenAI SDK: `npm install openai`

### Convex AI Action
- [ ] Create `analyseEntry` Convex action in `convex/journal.ts`
- [ ] Call `gpt-4o-mini` with a system prompt for mood, moodScore, summary, and tags
- [ ] Parse the JSON response safely (wrap in try/catch)
- [ ] Create `saveAnalysis` mutation to write results back to the entry record
- [ ] Call `analyseEntry` action from the frontend immediately after `createEntry`

### UI — AI Results Display
- [ ] Show a loading state on `EntryCard` while `analysed === false`
- [ ] Display AI summary, mood badge, and tags once analysis is complete
- [ ] Reactivity check — ensure UI updates without a page refresh (Convex subscription)

---

## Day 4: Cron Reminder, Environment Handling & Deployment

### Daily Reminder — Cron + Resend
- [ ] Sign up for [Resend](https://resend.com) and obtain an API key
- [ ] Install Resend SDK: `npm install resend`
- [ ] Store key in Convex: `npx convex env set RESEND_API_KEY re_...`
- [ ] Create `convex/notifications.ts` with `sendDailyReminder` internal action
- [ ] Implement logic: fetch users who have not journalled today, send reminder email
- [ ] Create `convex/crons.ts` and schedule `sendDailyReminder` daily at a fixed time
- [ ] Test cron manually by calling the action from the Convex dashboard
- [ ] Add `RESEND_API_KEY=` to `.env.example`

### Deployment — Vercel
- [ ] Push project to GitHub (new repo)
- [ ] Sign up / log in to [Vercel](https://vercel.com)
- [ ] Import GitHub repo into Vercel
- [ ] Set environment variables in Vercel dashboard: `NEXT_PUBLIC_CONVEX_URL`, `CONVEX_DEPLOY_KEY`, `OPENAI_API_KEY`, `RESEND_API_KEY`
- [ ] Set the build command to: `npx convex deploy --cmd 'npm run build'`
- [ ] Trigger a deployment and verify the live URL works
- [ ] Set a Vercel spending limit (Billing → Spend Management) if on Pro plan
- [ ] Test the live app end-to-end (create entry → AI analysis → check email reminder)

---

## Day 5: Polish, Cleanup & Final Deliverables

### Code Quality & Cleanup
- [ ] Review all components for consistent spacing and typography
- [ ] Extract any repeated logic into reusable hooks or utilities
- [ ] Remove all `console.log` and debug statements
- [ ] Run ESLint and fix all warnings: `npm run lint`
- [ ] Format entire codebase with Prettier: `npx prettier --write .`
- [ ] Check TypeScript for errors: `npx tsc --noEmit`

### UX Polish
- [ ] Add empty state UI when no journal entries exist
- [ ] Add error handling for failed AI analysis (show fallback message)
- [ ] Ensure all interactive elements have hover/focus states
- [ ] Verify the app looks good on mobile (responsive check)

### GitHub & README
- [ ] Write `README.md` covering: project summary, tech stack, local setup steps, env vars, deployment notes
- [ ] Review commit history — ensure commits are clear and descriptive
- [ ] Tag the final release: `git tag v1.0.0 && git push --tags`
- [ ] Confirm `Personal_Docs_and_Resources/` and `.env.local` are NOT in the repo

### Loom Walkthrough
- [ ] Record a short Loom video covering: local dev setup, creating an entry, AI analysis result, live deployed app

### Optional QA
- [ ] Write at least one basic unit test for a Convex query or mutation
- [ ] Or write one e2e test covering the create → analyse → display flow

---

## Stretch Goals (If Time Permits)

- [ ] Sentiment graph over time (Recharts or Chart.js — plot `moodScore` per day)
- [ ] Search across journal entries (Convex full-text search)
- [ ] Markdown support in the journal editor (e.g. `react-markdown` + `remark`)
- [ ] Tamagotchi-style companion — a character that visually reacts to mood trends over time
