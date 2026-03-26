# Full-Stack Setup Guide: Next.js + Convex + Shadcn on Ubuntu (Fish Shell)

> **My Setup:** Ubuntu · Fish shell · nvm managed via `nvm.fish` (jorgebucaran) · Node v24.14.1 LTS · npm 11.11.0

---

## 1. Do You Need a `.venv`?

No. `.venv` is Python-specific. For a Next.js (JavaScript/TypeScript) stack, isolation is handled automatically:

- **Dependencies** — All libraries (Next.js, Tailwind, Convex) install into a local `node_modules/` folder per project. Isolated by default.
- **Version Management** — Use `nvm` per project instead of a venv.

> **Already done on this machine:** `nvm.fish` (jorgebucaran/nvm.fish) is installed and Node v24.14.1 LTS is active. No further setup needed.

To verify at any time:

```fish
nvm ls
node -v   # Should show v24.x
npm -v    # Should show v11.x
```

---

## 2. Deployment: Vercel vs. Railway

For a **Next.js + Convex** app, **Vercel is the recommended choice**:

| Reason | Detail |
|---|---|
| Zero Config | Vercel (Next.js creators) auto-detects build settings |
| Convex Integration | Official Convex–Vercel integration deploys schema + functions automatically on build |
| Edge Caching | Better frontend asset delivery than a standard container |

**Use Railway instead if** you need persistent backend services alongside your app (e.g., a custom Python worker, Redis instance, or Docker container running 24/7). Since Convex handles the database, functions, and cron jobs here, Railway is not needed for this stack.

---

## 3. Best Practices for Easy Deployment

### A. Use Separate Convex Instances (Dev vs. Prod)

Never use your production database for local development.

| Environment | Command | Instance |
|---|---|---|
| Local | `npx convex dev` | Dev instance (auto-created) |
| Production | Managed from Convex Dashboard | Prod instance |

Vercel needs these env vars to connect:
- `CONVEX_DEPLOY_KEY`
- `NEXT_PUBLIC_CONVEX_URL`

### B. The Build Command Override

Configure `package.json` scripts now to avoid manual changes at deployment time:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "build:prod": "npx convex deploy --cmd 'npm run build'"
}
```

Use `build:prod` as the build command in your Vercel dashboard.

### C. Environment Variables — Type Safety

- Create `.env.local` for local secrets — **do NOT commit this to git**
- Create `.env.example` with empty values and **commit that** as a reminder:

```
NEXT_PUBLIC_CONVEX_URL=
```

### D. Shadcn Style Choice

When running `npx shadcn@latest init`, select:
- **Style:** New York
- **Base Color:** Zinc
- **CSS Variables:** Yes

This is the industry-standard clean look that scales well for production apps.

---

## Copy-Paste Setup Commands (Fish Shell)

Run these blocks one at a time in your fish terminal.

### Phase 1: Verify Node (Already Done)

```fish
# nvm.fish is already installed via fisher
# Node v24.14.1 LTS is already active — just verify:
node -v   # v24.x
npm -v    # v11.x
```

> **Note:** The traditional bash nvm (`curl | bash` + `source ~/.bashrc`) does **not** apply here.
> This machine uses `nvm.fish` (jorgebucaran/nvm.fish). To install a different Node version:
>
> ```fish
> nvm install 22        # install a specific version
> nvm use 22            # switch to it
> nvm use lts           # switch back to LTS
> ```

---

### Phase 2: Scaffold the Project

```fish
# Replace 'my-fullstack-app' with your actual project name
npx create-next-app@latest my-fullstack-app \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd my-fullstack-app
```

---

### Phase 3: Install & Configure Shadcn UI

```fish
# Run the Shadcn CLI
npx shadcn@latest init
```

When prompted, select:
- Style: **New York**
- Base Color: **Zinc**
- CSS Variables: **Yes**

```fish
# Add core UI components
npx shadcn@latest add button card input dialog dropdown-menu
```

---

### Phase 4: Initialize Convex Backend

> **Official Quickstart Reference:** [docs.convex.dev/quickstart/nextjs](https://docs.convex.dev/quickstart/nextjs)
>
> You can also use `npm create convex@latest` for a fully automated setup, but the manual steps below give you more control and are better suited to this project.

```fish
# Install the Convex package
npm install convex

# Start Convex dev — opens browser to log in with GitHub.
# This creates the convex/ folder and syncs functions to your dev deployment.
npx convex dev
```

> Keep `npx convex dev` running in one terminal throughout development — it continuously syncs your backend functions to the cloud.

#### (Optional) Seed Sample Data to Test Your Setup

In a second terminal, create a `sampleData.jsonl` file and import it to verify the connection works before writing any app code:

```fish
# Create sample data file
echo '{"text": "Buy groceries", "isCompleted": true}
{"text": "Go for a swim", "isCompleted": true}
{"text": "Integrate Convex", "isCompleted": false}' > sampleData.jsonl

# Import into a 'tasks' table
npx convex import --table tasks sampleData.jsonl
```

Then add a test query in `convex/tasks.ts`:

```ts
import { query } from "./_generated/server";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("tasks").collect();
  },
});
```

And verify it in `src/app/page.tsx`:

```tsx
"use client";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Home() {
  const tasks = useQuery(api.tasks.get);
  return (
    <main>
      {tasks?.map(({ _id, text }) => <div key={_id}>{text}</div>)}
    </main>
  );
}
```

Run `npm run dev` and open `http://localhost:3000` — you should see the three tasks listed. Once confirmed, delete `sampleData.jsonl` and replace `page.tsx` with your journal UI.

---

### Phase 5: Connect Frontend to Backend

> **Note:** Fish shell does **not** support bash `<<EOF` heredocs natively.
> Use one of these approaches instead:

**Option A — Write the file manually** in your editor (recommended).

**Option B — Use `printf` in fish:**

```fish
printf '"use client";\n\nimport { ReactNode } from "react";\nimport { ConvexProvider, ConvexReactClient } from "convex/react";\n\nconst convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);\n\nexport default function ConvexClientProvider({ children }: { children: ReactNode }) {\n  return <ConvexProvider client={convex}>{children}</ConvexProvider>;\n}\n' > src/app/ConvexClientProvider.tsx
```

**Content of `src/app/ConvexClientProvider.tsx`:**

```tsx
"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}
```

> **Note:** The official Convex quickstart uses a **named export** (`export function ConvexClientProvider`) rather than a default export. Use named export to stay consistent with the docs.

**Wire it up in `src/app/layout.tsx`:**

```tsx
import { ConvexClientProvider } from "./ConvexClientProvider";

// Inside the <body> tag:
<body className={`${geistSans.variable} antialiased`}>
  <ConvexClientProvider>
    {children}
  </ConvexClientProvider>
</body>
```

---

### Phase 6: Deployment Prep (Vercel)

```fish
# Create a safe environment example file (commit this to git)
echo "NEXT_PUBLIC_CONVEX_URL=" > .env.example

# Ensure .env.local is in .gitignore (should already be there by default)
grep ".env.local" .gitignore
```

Update `package.json` manually to add the production build command (see [Section 3B](#b-the-build-command-override) above).

---

## Ready to Code

| Task | Location |
|---|---|
| Frontend pages | `src/app/page.tsx` |
| Backend schema | `convex/schema.ts` |
| Backend functions | `convex/myFunctions.ts` |
| Run locally | Two terminals: `npx convex dev` + `npm run dev` |

---

## 4. Vercel Spending Limits

### What's Available

Vercel's **Spend Management** feature lets you set hard caps and alert thresholds so you never receive a surprise bill.

| Plan | What you can do |
|---|---|
| **Hobby (Free)** | Usage is capped by fixed limits — no billing, no overages possible |
| **Pro ($20/mo)** | Set a monthly spend cap + email alerts at custom thresholds |
| **Enterprise** | Granular per-resource budget controls |

For a dev challenge, the **Hobby plan** is sufficient — it has hard limits built in with no credit card overage risk.

### How to Set a Spend Cap (Pro Plan)

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Open **Settings → Billing**
3. Scroll to **Spend Management**
4. Set a **Monthly Spend Limit** (e.g., $10) — Vercel will pause additional usage once this is hit
5. Set an **Alert Threshold** (e.g., 80% of your cap) — you receive an email warning before hitting the limit

### Practical Settings for This Project

```
Monthly Spend Limit:  $5–$10
Alert at:             $3 (60–70% of cap)
```

> **Tip:** Even on the Pro plan, you can stay within the free tier allowances (100GB bandwidth, 6000 build minutes/month) for a small app. The spend cap is a safety net, not a day-to-day cost.

### `.env.example` — Add Vercel-specific vars

When deploying, Vercel needs these set in the dashboard under **Project → Settings → Environment Variables**:

```
NEXT_PUBLIC_CONVEX_URL=
CONVEX_DEPLOY_KEY=
OPENAI_API_KEY=
```

---

## 5. AI Integration — Analysing Journal Posts

### Architecture Overview

The cleanest pattern for this stack is to run AI calls inside a **Convex Action**. Actions are server-side functions that can call external APIs (like OpenAI), access secrets, and write results back to the database — all without exposing your API key to the client.

```
User submits journal post
        ↓
Convex mutation saves raw post to DB
        ↓
Convex Action calls OpenAI API
        ↓
OpenAI returns mood / summary / tags
        ↓
Convex mutation writes analysis back to the post record
        ↓
Frontend reactively updates (no polling needed)
```

### Recommended AI Provider

| Provider | Model | Best for | Cost (approx.) |
|---|---|---|---|
| **OpenAI** | `gpt-4o-mini` | Mood classification + summarisation | ~$0.15 / 1M input tokens |
| **OpenAI** | `gpt-4o` | Richer analysis, longer posts | ~$2.50 / 1M input tokens |
| **Anthropic** | `claude-haiku-3-5` | Fast, cheap, good at structured output | ~$0.80 / 1M input tokens |

**Start with `gpt-4o-mini`** — it's cheap enough that you won't burn through a budget and handles mood/sentiment tasks very well.

### Implementation

#### Step 1 — Store the API key in Convex

```fish
# In your terminal while npx convex dev is running:
npx convex env set OPENAI_API_KEY sk-...your-key-here...
```

Never put `OPENAI_API_KEY` in `.env.local` — it would only be accessible to Next.js server-side, not to Convex functions.

#### Step 2 — Install the OpenAI SDK

```fish
npm install openai
```

#### Step 3 — Define your schema (`convex/schema.ts`)

```ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  journalPosts: defineTable({
    userId: v.string(),
    content: v.string(),
    createdAt: v.number(),
    // AI analysis fields — populated after the action runs
    mood: v.optional(v.string()),           // e.g. "reflective", "anxious", "grateful"
    moodScore: v.optional(v.number()),      // -1.0 (negative) → 1.0 (positive)
    summary: v.optional(v.string()),        // 1–2 sentence AI summary
    tags: v.optional(v.array(v.string())), // e.g. ["work", "stress", "family"]
    analysed: v.boolean(),
  }),
});
```

#### Step 4 — Create the Convex Action (`convex/journal.ts`)

```ts
import { action, mutation, query } from "./_generated/server";
import { v } from "convex/values";
import OpenAI from "openai";

// Save a new post and trigger analysis
export const submitPost = mutation({
  args: { userId: v.string(), content: v.string() },
  handler: async (ctx, args) => {
    const postId = await ctx.db.insert("journalPosts", {
      userId: args.userId,
      content: args.content,
      createdAt: Date.now(),
      analysed: false,
    });
    return postId;
  },
});

// Convex Action — runs server-side, calls OpenAI
export const analysePost = action({
  args: { postId: v.id("journalPosts") },
  handler: async (ctx, args) => {
    const post = await ctx.runQuery(api.journal.getPost, { postId: args.postId });
    if (!post || post.analysed) return;

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a journalling assistant. Analyse the journal entry and return a JSON object with:
- mood: a single descriptive word (e.g. "anxious", "grateful", "reflective", "excited")
- moodScore: a float from -1.0 (very negative) to 1.0 (very positive)
- summary: a 1-2 sentence neutral summary of the entry
- tags: an array of 2-5 topic keywords (lowercase, e.g. ["work", "family", "stress"])
Respond ONLY with valid JSON.`,
        },
        { role: "user", content: post.content },
      ],
    });

    const raw = response.choices[0].message.content ?? "{}";
    const analysis = JSON.parse(raw);

    await ctx.runMutation(api.journal.saveAnalysis, {
      postId: args.postId,
      ...analysis,
    });
  },
});

// Write analysis back to the post
export const saveAnalysis = mutation({
  args: {
    postId: v.id("journalPosts"),
    mood: v.string(),
    moodScore: v.number(),
    summary: v.string(),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.postId, {
      mood: args.mood,
      moodScore: args.moodScore,
      summary: args.summary,
      tags: args.tags,
      analysed: true,
    });
  },
});

// Fetch a single post (used inside the action)
export const getPost = query({
  args: { postId: v.id("journalPosts") },
  handler: async (ctx, args) => ctx.db.get(args.postId),
});
```

#### Step 5 — Call from the Frontend

```tsx
import { useMutation, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";

export function JournalForm() {
  const submitPost = useMutation(api.journal.submitPost);
  const analysePost = useAction(api.journal.analysePost);

  async function handleSubmit(content: string) {
    const postId = await submitPost({ userId: "user_123", content });
    // Trigger analysis right after saving — non-blocking
    analysePost({ postId });
  }

  // ...
}
```

### Cost Estimate for the Dev Challenge

A typical journal entry is ~200 words (~300 tokens). At `gpt-4o-mini` pricing:

| Volume | Estimated Cost |
|---|---|
| 100 entries | ~$0.05 |
| 1,000 entries | ~$0.50 |
| 10,000 entries | ~$5.00 |

Effectively free at dev/demo scale. Set an OpenAI usage limit ($5) in the [OpenAI dashboard](https://platform.openai.com/settings/organization/limits) as a safeguard.

---

## 6. `@convex-dev/agent` — The Official Convex AI Agent Component

> **Reference:** [convex.dev/components/agent](https://www.convex.dev/components/agent) · [Docs](https://docs.convex.dev/agents) · [GitHub](https://github.com/get-convex/agent)

### What It Is

`@convex-dev/agent` is Convex's official first-party component for building structured AI workflows. Rather than manually wiring up OpenAI calls, thread storage, and context management (as in Section 5 above), this component handles all of that for you out of the box.

### When to Use It vs. Raw OpenAI Calls

| Approach | Use When |
|---|---|
| **Raw OpenAI Action** (Section 5) | Simple one-shot analysis with no conversation history needed — e.g., "analyse this post and return JSON" |
| **`@convex-dev/agent`** | You need persistent threads, streaming responses, multi-turn conversation, context search, or usage tracking — e.g., a chat interface where the user can ask follow-up questions about their journal |

For this project, **start with the raw approach** (Section 5) for journal analysis. Upgrade to `@convex-dev/agent` if you add a conversational AI feature (e.g., "chat with your journal").

### Core Concepts

| Concept | Description |
|---|---|
| **Agent** | Encapsulates an LLM + system prompt + tools. One agent per use-case (e.g., `journalAnalysisAgent`, `moodCoachAgent`) |
| **Thread** | Persistent conversation history. Shared across users and agents. Survives page reloads |
| **Message** | Individual turns in a thread. Automatically included as context in each LLM call |
| **Workflow** | Multi-step, durable sequences spanning multiple agents — survives restarts |

### Key Features

- **Persistent threads** — conversation history stored in Convex, survives refreshes
- **Automatic context** — hybrid vector + text search retrieves relevant past messages per call
- **Streaming over websockets** — real-time text streaming to the client without HTTP streaming complexity
- **RAG support** — built-in for augmenting prompts from external sources or the RAG component
- **Usage tracking** — per-user, per-agent, per-model cost attribution (useful for billing or rate limiting)
- **Rate limiting** — integrates with the Convex Rate Limiter component
- **Agent playground** — UI in the Convex dashboard to iterate on prompts and inspect context

### Installation

```fish
npm install @convex-dev/agent
```

Then register it in your Convex project:

```ts
// convex/convex.config.ts
import { defineApp } from "convex/server";
import agent from "@convex-dev/agent/convex.config";

const app = defineApp();
app.use(agent);
export default app;
```

### Basic Setup for Journal Analysis with Conversation

```ts
// convex/journalAgent.ts
import { Agent } from "@convex-dev/agent";
import { components } from "./_generated/api";
import { openai } from "@ai-sdk/openai";   // Vercel AI SDK — works with @convex-dev/agent

export const journalAgent = new Agent(components.agent, {
  model: openai("gpt-4o-mini"),
  system: `You are a compassionate journalling assistant. When given a journal entry:
1. Identify the dominant mood (one word)
2. Assign a mood score from -1.0 (very negative) to 1.0 (very positive)
3. Write a 1-2 sentence neutral summary
4. Suggest 2-5 topic tags
Respond empathetically and concisely.`,
  maxTokens: 512,
});
```

```ts
// convex/journal.ts — using the agent in an action
import { action } from "./_generated/server";
import { v } from "convex/values";
import { journalAgent } from "./journalAgent";

export const analyseWithAgent = action({
  args: { userId: v.string(), postContent: v.string() },
  handler: async (ctx, args) => {
    // Create or reuse a thread per user
    const { threadId, thread } = await journalAgent.createThread(ctx, {
      userId: args.userId,
    });

    // Send the journal entry to the agent — response is persisted in the thread
    const { text } = await journalAgent.generateText(ctx, {
      threadId,
      prompt: args.postContent,
    });

    return { threadId, analysis: text };
  },
});
```

### Frontend — Streaming Response (Optional)

If you want the analysis to stream in word-by-word on the UI:

```tsx
import { useThreadMessages, toUIMessages } from "@convex-dev/agent/react";
import { api } from "@/convex/_generated/api";

export function AnalysisDisplay({ threadId }: { threadId: string }) {
  const messages = useThreadMessages(api.agent.listMessages, { threadId });

  return (
    <div>
      {toUIMessages(messages ?? []).map((msg) => (
        <p key={msg.key}>{msg.text}</p>
      ))}
    </div>
  );
}
```

### Environment Variables

```fish
# Set your OpenAI key in Convex (same as Section 5)
npx convex env set OPENAI_API_KEY sk-...your-key-here...
```

The component reads `OPENAI_API_KEY` automatically when using `@ai-sdk/openai`.

### Install the AI SDK (required by `@convex-dev/agent`)

```fish
npm install @ai-sdk/openai ai
```

### Explore the Example Locally

```fish
git clone https://github.com/get-convex/agent.git
cd agent
npm run setup
npm run dev
```

---

## 7. Assignment-Specific Implementation Notes

> Based on the Dev Challenge requirements — Option 1 (AI-Powered Daily Journal App)

### 7A. Convex Schema for Journal Entries

```ts
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  journalEntries: defineTable({
    userId: v.string(),
    content: v.string(),
    createdAt: v.number(),
    // AI fields — populated after analysis
    mood: v.optional(v.string()),
    moodScore: v.optional(v.number()),
    summary: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    analysed: v.boolean(),
  }).index("by_user", ["userId"]),
});
```

### 7B. Daily Reminder via Convex Cron

Convex's built-in scheduler makes cron jobs trivial — no external service needed.

```ts
// convex/crons.ts
import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

// Fires every day at 7 PM UTC
crons.daily(
  "daily-journal-reminder",
  { hourUTC: 19, minuteUTC: 0 },
  internal.notifications.sendDailyReminder
);

export default crons;
```

```ts
// convex/notifications.ts
import { internalAction } from "./_generated/server";

export const sendDailyReminder = internalAction({
  handler: async (ctx) => {
    // Fetch all users who haven't journalled today
    // Then send via Resend (email) or OneSignal (push)
  },
});
```

### 7C. Email Reminders — Resend

[Resend](https://resend.com) is the recommended email provider. It has a generous free tier (3,000 emails/month) and a clean API.

```fish
npm install resend
```

```ts
// convex/notifications.ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Inside your action:
await resend.emails.send({
  from: "journal@yourdomain.com",
  to: user.email,
  subject: "Time to journal ✍️",
  html: "<p>Hey! Don't forget your daily journal entry today.</p>",
});
```

```fish
# Store the API key in Convex
npx convex env set RESEND_API_KEY re_...your-key...
```

> **Free tier:** 3,000 emails/month · 100/day — more than enough for a dev challenge.

### 7D. Push Notifications — OneSignal (Alternative to Resend)

Use [OneSignal](https://onesignal.com) if you prefer browser push notifications instead of email.

```fish
npm install @onesignal/node-onesignal
```

```fish
npx convex env set ONESIGNAL_APP_ID your-app-id
npx convex env set ONESIGNAL_API_KEY your-api-key
```

> OneSignal's free tier supports unlimited web push notifications.

### 7E. Additional `.env.example` Variables

Update your `.env.example` to document all required keys:

```
NEXT_PUBLIC_CONVEX_URL=
CONVEX_DEPLOY_KEY=
OPENAI_API_KEY=
RESEND_API_KEY=
# ONESIGNAL_APP_ID=       # Only if using push notifications
# ONESIGNAL_API_KEY=      # Only if using push notifications
```

### 7F. Recommended Folder Structure

```
src/
  app/
    page.tsx                  # Journal list / home
    journal/
      new/page.tsx            # Write new entry
      [id]/page.tsx           # View / edit entry
    layout.tsx
  components/
    journal/
      EntryCard.tsx
      EntryEditor.tsx
      MoodBadge.tsx
    ui/                       # Shadcn components live here (auto-generated)
convex/
  schema.ts
  journal.ts                  # Mutations, queries, actions
  notifications.ts            # Reminder logic
  crons.ts                    # Cron schedule
  _generated/                 # Auto-generated — do not edit
```

---

## 8. Recommended VS Code Extensions

### Essential — TypeScript & Autocompletion

| Extension | ID | Why |
|---|---|---|
| **ESLint** | `dbaeumer.vscode-eslint` | Inline linting as you type |
| **Prettier** | `esbenp.prettier-vscode` | Auto-format on save |
| **TypeScript Importer** | `pmneo.tsimporter` | Auto-imports TypeScript symbols as you type |
| **Path Intellisense** | `christian-kohler.path-intellisense` | Autocompletes file paths in imports |
| **Pretty TypeScript Errors** | `yoavbls.pretty-ts-errors` | Makes TypeScript errors human-readable |

---

#### ESLint
**ID:** `dbaeumer.vscode-eslint`

Integrates ESLint directly into VS Code. As you type, it underlines code that violates your project's linting rules (unused variables, incorrect hook usage, accessibility issues, etc.) and shows the exact rule name so you know what to fix. Works with the `eslint.config.js` / `.eslintrc` that Next.js generates automatically. Errors appear both inline and in the **Problems** panel.

---

#### Prettier — Code Formatter
**ID:** `esbenp.prettier-vscode`

Automatically reformats your code every time you save a file. Handles consistent indentation, quote style, trailing commas, and line length across TypeScript, TSX, CSS, JSON, and Markdown. Eliminates all manual formatting work. Configure it as the default formatter in VS Code settings and enable **Format on Save** — after that you never think about formatting again.

> **Setup tip:** Add a `.prettierrc` to your project root to pin settings (e.g. `"singleQuote": true`), so all contributors use the same style.

---

#### TypeScript Importer
**ID:** `pmneo.tsimporter`

Watches all TypeScript files in your project and builds an index of every exported symbol. When you start typing a component name, function, or type that exists somewhere in your codebase, it suggests an auto-import and adds the correct `import` statement at the top of the file automatically. Eliminates the manual step of writing import paths from memory.

---

#### Path Intellisense
**ID:** `christian-kohler.path-intellisense`

Provides autocomplete for file system paths inside string literals and import statements. When you type `"./` or `"@/`, it shows a dropdown of matching files and folders in your project. Prevents typos in import paths and works with the `@/*` alias configured by `create-next-app`.

---

#### Pretty TypeScript Errors
**ID:** `yoavbls.pretty-ts-errors`

TypeScript's raw error messages are notoriously verbose and hard to parse — especially for generic types and nested objects. This extension reformats those errors with syntax highlighting, indentation, and links to relevant type definitions, making it far faster to understand what went wrong. Particularly useful when working with Convex's generated types and Shadcn component props.

---

### Tailwind CSS

| Extension | ID | Why |
|---|---|---|
| **Tailwind CSS IntelliSense** | `bradlc.vscode-tailwindcss` | Autocomplete, hover previews, and linting for Tailwind classes — **essential** |

---

#### Tailwind CSS IntelliSense ⭐ Essential
**ID:** `bradlc.vscode-tailwindcss`

The single most important extension for Tailwind development. Provides:
- **Class autocomplete** — type `flex` and see all matching utilities with previews of what each does
- **Hover previews** — hover over any Tailwind class to see the exact CSS it generates
- **Linting** — flags invalid or conflicting class names
- **Sorting** — works with the Prettier Tailwind plugin to keep class order consistent

Without this, writing Tailwind is largely done from memory. With it, it feels like writing plain CSS with full IDE support.

---

### React / Next.js

| Extension | ID | Why |
|---|---|---|
| **ES7+ React/Redux/React-Native snippets** | `dsznajder.es7-react-js-snippets` | Type `rafce` → full functional component scaffold |
| **Auto Rename Tag** | `formulahendry.auto-rename-tag` | Renames matching JSX/HTML tag when you rename one end |
| **Auto Close Tag** | `formulahendry.auto-close-tag` | Auto-closes JSX/HTML tags |

---

#### ES7+ React/Redux/React-Native Snippets
**ID:** `dsznajder.es7-react-js-snippets`

A collection of keyboard shortcuts that expand into full code blocks. The most useful ones for this project:

| Shortcut | Expands to |
|---|---|
| `rafce` | Arrow function component with named export |
| `rafc` | Arrow function component (no export) |
| `useState` | `const [state, setState] = useState()` |
| `useEffect` | Full `useEffect` with dependency array |
| `imp` | `import X from 'X'` |

Saves significant time scaffolding new components.

---

#### Auto Rename Tag
**ID:** `formulahendry.auto-rename-tag`

When you rename an opening JSX/HTML tag (e.g. change `<div>` to `<section>`), the matching closing tag is updated simultaneously. Prevents the common mistake of updating one end of a tag pair and leaving the other mismatched — which causes runtime errors in JSX.

---

#### Auto Close Tag
**ID:** `formulahendry.auto-close-tag`

Automatically inserts the closing tag as soon as you finish typing an opening tag. When you type `<Card>`, it immediately outputs `<Card></Card>` with your cursor positioned between them, ready to add children. Speeds up writing JSX considerably.

---

### Convex

| Extension | ID | Why |
|---|---|---|
| **Convex** | `convex.convex-official` | Syntax highlighting and Convex function awareness |

---

#### Convex
**ID:** `convex.convex-official`

The official VS Code extension from the Convex team. Provides:
- **Syntax highlighting** for Convex schema validators (`v.string()`, `v.id()`, etc.)
- **Type awareness** for Convex-specific APIs (`query`, `mutation`, `action`, `internalAction`)
- **Dashboard shortcut** — open your Convex dashboard directly from the editor
- Integrates with the auto-generated types in `convex/_generated/` so your IDE understands the full type chain from schema → function → frontend hook

---

### AI Autocompletion

| Extension | ID | Why |
|---|---|---|
| **GitHub Copilot** | `github.copilot` | In-line AI code completion (already in use) |
| **GitHub Copilot Chat** | `github.copilot-chat` | Ask questions about your code inline |

---

#### GitHub Copilot ⭐ (Already in use)
**ID:** `github.copilot`

AI-powered inline code completion. Watches what you're typing and suggests completions — ranging from finishing the current line to generating entire functions based on comments or context. For this project it is especially useful for:
- Boilerplate Convex query/mutation/action handlers
- Repetitive Tailwind layout patterns
- TypeScript type definitions

Suggestions appear as grey ghost text — press `Tab` to accept or `Esc` to dismiss.

---

#### GitHub Copilot Chat
**ID:** `github.copilot-chat`

Adds a chat panel to VS Code where you can ask questions about your code, request refactors, get explanations of errors, or ask it to generate a whole function from a plain-English description. Unlike the inline completions, this is conversational — you can give context, iterate on the answer, and ask follow-up questions. Useful for: debugging Convex action logic, understanding TypeScript errors, and getting quick Next.js routing patterns.

---

### Git & Productivity

| Extension | ID | Why |
|---|---|---|
| **GitLens** | `eamodio.gitlens` | Inline git blame, history, and diff in the editor |
| **Error Lens** | `usernamehw.errorlens` | Displays errors and warnings inline next to the code |
| **Better Comments** | `aaron-bond.better-comments` | Colour-codes TODO, FIXME, and note comments |

---

#### GitLens
**ID:** `eamodio.gitlens`

Supercharges VS Code's built-in git support. Key features:
- **Inline blame** — shows who last changed each line and when, directly in the editor gutter
- **File history** — see every commit that touched the current file
- **Line history** — see every commit that changed the specific line your cursor is on
- **Diff view** — compare any two commits side-by-side
- **Commit graph** — visual branch/merge history in the Source Control panel

Invaluable for understanding why code was written a certain way and for reviewing your own commit history during the dev challenge.

---

#### Error Lens
**ID:** `usernamehw.errorlens`

Moves error and warning messages from the Problems panel directly inline with the code that caused them. Instead of hovering over a red underline to see the message, the full error text appears on the same line in a muted red/yellow colour. Makes it impossible to miss errors as you type — you see the exact message immediately without any extra interaction.

---

#### Better Comments
**ID:** `aaron-bond.better-comments`

Colour-codes comment prefixes to make different types of notes visually distinct:

| Prefix | Colour | Use for |
|---|---|---|
| `// !` | Red | Important warnings / breaking notes |
| `// ?` | Blue | Questions / things to investigate |
| `// TODO:` | Orange | Tasks left to complete |
| `// * ` | Green | Highlighted information |
| `// FIXME:` | Red | Known bugs to fix |

Makes TODO lists inside code far easier to scan. Pairs well with the Todos.md task tracking in this project.

---

### Install All at Once (fish terminal)

```fish
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension pmneo.tsimporter
code --install-extension christian-kohler.path-intellisense
code --install-extension yoavbls.pretty-ts-errors
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension formulahendry.auto-rename-tag
code --install-extension convex.convex-official
code --install-extension eamodio.gitlens
code --install-extension usernamehw.errorlens
code --install-extension aaron-bond.better-comments
code --install-extension formulahendry.auto-close-tag
```

> **Top priority if you install only two:** `bradlc.vscode-tailwindcss` (Tailwind autocomplete) and `yoavbls.pretty-ts-errors` (readable TS errors). These have the highest day-to-day impact for this stack.

---

## 9. Next.js + Convex + Vercel — Full Flow Reference

> **Source:** [Google AI Overview — Next.js + Convex + Vercel setup and deployment](https://share.google/aimode/4HFDLreWhORaWxvon)

This section summarises the complete local → GitHub → Vercel deployment pipeline, the data flow between the three services, and the core Convex patterns: mutations, schema, indexes, and search.

---

### 9A. How the Three Services Interact

| Component | Primary Responsibility |
|---|---|
| **Next.js** | Initiates Queries (read) and Mutations (write). Subscribes to data via `useQuery` for instant reactive UI updates |
| **Convex** | Stores relational data and executes server-side logic. Maintains a WebSocket connection to push data changes to the client immediately |
| **Vercel** | Serves static assets and Edge functions. During build, uses `CONVEX_DEPLOY_KEY` to sync `/convex` functions to the production cloud |

**Real-time Reactivity:** Unlike REST APIs, Convex *pushes* data to Next.js. When a mutation changes the database, all active `useQuery` hooks update automatically without a page refresh.

**Atomic Deployments:** By running `npx convex deploy` as part of the build command, the backend schema is always updated *before* the new frontend goes live — the two are never out of sync.

---

### 9B. Complete Local Setup → Vercel Deployment Checklist

#### Step 1 — Create the Next.js app

```fish
npx create-next-app@latest my-app
cd my-app
```

#### Step 2 — Install and initialise Convex

```fish
npm install convex
npx convex dev
```

> `npx convex dev` logs you in via GitHub, creates the project, generates the `convex/` folder, and writes `.env.local` with your dev deployment URL automatically.

#### Step 3 — Wire up `ConvexClientProvider` (see Phase 5 above)

#### Step 4 — Push to GitHub

```fish
git init
git add .
git commit -m "Initial commit"
# Then link and push to your remote repo
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

#### Step 5 — Get your Convex Production Deploy Key

1. Go to [dashboard.convex.dev](https://dashboard.convex.dev)
2. Open your project → **Settings → Deployment Settings → General**
3. Generate a **Production Deploy Key** and copy it

#### Step 6 — Deploy on Vercel

1. Log into [vercel.com](https://vercel.com) and import your GitHub repo
2. Under **Environment Variables**, add:
   - `CONVEX_DEPLOY_KEY` = your production deploy key
3. Under **Build & Development Settings**, toggle **Override** on the Build Command and set:

```
npx convex deploy --cmd 'npm run build'
```

4. Click **Deploy**

> After this, any push to `main` automatically redeploys both your Convex backend functions and the Next.js frontend.

---

### 9C. Convex Function Types

| Function Type | Primary Purpose | Side Effects? |
|---|---|---|
| **Query** | Reads data — pure and deterministic. Automatically reactive via `useQuery` | ❌ No |
| **Mutation** | Writes/modifies data — transactional and atomic | ❌ No |
| **Action** | Calls external APIs (e.g. OpenAI, Resend, Stripe) | ✅ Yes |

---

### 9D. Mutations — Writing Data

Mutations run as a single atomic transaction. If any part fails, nothing is committed. Convex automatically retries if a conflict occurs.

#### Backend — Define the mutation (`convex/messages.ts`)

```ts
import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const send = mutation({
  args: { text: v.string() },
  handler: async (ctx, args) => {
    const messageId = await ctx.db.insert("messages", {
      text: args.text,
      timestamp: Date.now(),
    });
    return messageId;
  },
});
```

#### Frontend — Call the mutation from a Client Component

```tsx
"use client";
import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

export default function MessageForm() {
  const [text, setText] = useState("");
  const sendMessage = useMutation(api.messages.send);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendMessage({ text });
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Send</button>
    </form>
  );
}
```

**Flow:** Submit → Convex writes to DB atomically → all active `useQuery` hooks receive the update via WebSocket → UI updates instantly without a refresh.

---

### 9E. Schema Definition (`convex/schema.ts`)

Defining a schema enables runtime validation and end-to-end TypeScript type safety. Convex allows schemaless development early on, but adding `schema.ts` switches it to strict validation mode.

```ts
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  messages: defineTable({
    text: v.string(),
    authorId: v.id("users"),        // Foreign key to users table
    isEdited: v.optional(v.boolean()),
  }),

  users: defineTable({
    name: v.string(),
    email: v.string(),
  }).index("by_email", ["email"]),  // Index for fast email lookups
});
```

**Automatic fields:** Convex adds `_id` (unique document ID) and `_creationTime` (Unix timestamp) to every record automatically — you don't define them.

**Schema evolution:** Update `schema.ts` and `npx convex dev` syncs it automatically. No SQL migrations needed.

#### Convex Validators (`v.*`)

| Validator | Description |
|---|---|
| `v.string()` | Standard text field |
| `v.number()` | IEEE-754 floating point |
| `v.boolean()` | True/false |
| `v.id("table")` | Reference (foreign key) to a document in another table |
| `v.optional(...)` | Marks a field as optional (equivalent to `?` in TypeScript) |
| `v.union(...)` | Field can match one of multiple types |
| `v.array(v.string())` | Array of a type |

---

### 9F. Indexes and Full-Text Search

#### Database Indexes — Exact Matches & Sorting

Unlike SQL, Convex does **not** use a query planner. You must explicitly call `.withIndex()` to use an index — this ensures predictable, fast performance.

**1. Define in schema:**

```ts
// convex/schema.ts
messages: defineTable({
  text: v.string(),
  authorId: v.id("users"),
}).index("by_author", ["authorId"]),
```

**2. Use in a query:**

```ts
// convex/messages.ts
export const getByAuthor = query({
  args: { authorId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_author", (q) => q.eq("authorId", args.authorId))
      .collect();
  },
});
```

> **Prefix rule:** For a multi-field index `["a", "b"]`, you must filter by `a` before `b`.
> **Auto sort:** Every index implicitly ends with `_creationTime` as a tie-breaker.

#### Full-Text Search — Keyword & Fuzzy Matching

**1. Define search index in schema:**

```ts
// convex/schema.ts
messages: defineTable({
  text: v.string(),
  channelId: v.id("channels"),
}).searchIndex("search_body", {
  searchField: "text",
  filterFields: ["channelId"],
}),
```

**2. Execute a search query:**

```ts
// convex/messages.ts
export const searchMessages = query({
  args: { query: v.string(), channelId: v.id("channels") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withSearchIndex("search_body", (q) =>
        q.search("text", args.query).eq("channelId", args.channelId)
      )
      .collect();
  },
});
```

#### Index vs. Search Index — When to Use Which

| Feature | Database Index | Search Index |
|---|---|---|
| **Best for** | Exact matches, ranges, sorting | Keyword matching and fuzzy discovery |
| **Query logic** | `.eq()`, `.gt()`, `.lt()` | `.search(field, "term")` |
| **Performance** | Extremely fast lookups | Optimised for text relevance |
| **Example use** | "All entries by this user" | "Search journal entries for 'anxiety'" |
