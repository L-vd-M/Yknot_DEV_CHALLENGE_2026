# Convex + Next.js — Example Projects & Video Walkthroughs

These are full-stack video tutorials built on the exact same tech stack as this dev challenge (Next.js · Convex · TypeScript · TailwindCSS · Shadcn). Watching these is the fastest way to see real-world patterns before writing code.

---

## 1. Eraser.io App Clone

> **Source:** [stack.convex.dev/tubeGuruji-eraser-clone](https://stack.convex.dev/tubeGuruji-eraser-clone)
> **Author:** TubeGuruji
> **Tags:** Fullstack · Walkthrough

### Stack Used
- Next.js (App Router)
- TypeScript
- TailwindCSS
- Convex (database + real-time)

### What It Demonstrates
- Full-stack app scaffolding with Convex + Next.js from scratch
- Real-time collaborative features (Eraser.io is a diagramming/whiteboard tool)
- How to wire up a Convex backend to a Next.js frontend end-to-end
- Deployment workflow

### Why It's Relevant to This Project
- Covers the same scaffold and wiring steps as the journal app (Phases 1–5 in the Stack Setup Guide)
- Good reference for how to structure Convex queries, mutations, and the file layout
- Shows real-world use of `useQuery` and `useMutation` hooks in the App Router

---

## 2. Fiverr Clone

> **Source:** [stack.convex.dev/fiverr-clone](https://stack.convex.dev/fiverr-clone)
> **Author:** freeCodeCamp
> **Tags:** Walkthrough

### Stack Used
- Next.js (App Router)
- React
- TypeScript
- TailwindCSS
- **Shadcn UI** ← same as dev challenge
- Convex (database + real-time)

### What It Demonstrates
- Complete multi-page app with Convex as the backend
- Shadcn UI component usage in a real project (same component library used here)
- How to manage more complex Convex schemas with multiple related tables
- Auth integration patterns with Convex
- Deployment to production

### Why It's Relevant to This Project
- **Closest match to this project's stack** — uses Next.js + Convex + Shadcn together
- Great reference for UI patterns: lists, cards, forms with Shadcn components
- Shows how to handle multi-table schemas in Convex (useful for users + journal entries)
- freeCodeCamp video = thorough step-by-step explanation, good for checking understanding

---

## Suggested Viewing Order

| Step | Watch | Before Starting |
|---|---|---|
| 1 | **Fiverr Clone** | Day 1 scaffold + Shadcn setup (most aligned to this stack) |
| 2 | **Eraser Clone** | Day 2 Convex queries/mutations wiring |

> **Tip:** You don't need to follow either tutorial start-to-finish. Use them as reference when you get stuck on a specific step — e.g., skip to the part where they wire up `useQuery` or set up the Convex schema.
