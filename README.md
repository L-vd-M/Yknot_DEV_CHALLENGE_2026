# Yknot Blockchain Solutions — Dev Challenge 2026

> Candidate: Lourens  
> Assigned by: Dewald Krynauw  
> Selected Option: **Option 1 — AI-Powered Daily Journal App**

## Repository Structure

This workspace is organised as two separate, independent git repositories:

```
Dev_Challenge/
├── .git/                             # Outer repo (docs + project tracking)
├── .gitignore                        # Excludes Code/ (has its own repo)
├── README.md                         # This file
│
├── Docs/                             # Project docs (tracked in outer repo)
│   ├── Proposed_Tech_Stack.md
│   └── Todos.md
│
├── Personal_Docs_and_Resources/      # Personal reference notes (tracked in outer repo)
│   ├── Stack_Setup_Guide.md
│   ├── Dev_Challenge_Assignment.md
│   ├── Example_Projects.md
│   └── CONVEX_notes.md
│
└── Code/
    └── AI-Powered_Daily_Journal_App/ # ← Separate git repo (the actual application)
        └── .git/
```

### Why Two Repos?

| Repo | Purpose |
|---|---|
| **Outer repo** (`Dev_Challenge/`) | Version control for all documentation, planning, and reference material |
| **App repo** (`AI-Powered_Daily_Journal_App/`) | Version control for the actual application codebase — submitted as the deliverable |

---

## Pushing to GitHub

### Outer repo (docs & planning)

```fish
cd /home/lourens/Documents/Yknot_Blockchain_Solutions/2026/Dev_Challenge
git remote add origin https://github.com/<username>/<outer-repo>.git
git push -u origin main
```

### App sub-repo (the application codebase)

```fish
cd Code/AI-Powered_Daily_Journal_App
git remote add origin https://github.com/<username>/ai-journal-app.git
git push -u origin main
```

> Replace `<username>` with your GitHub username and `<outer-repo>` / `ai-journal-app` with your chosen repo names before running.

---

## Quick Links

| Resource | Path |
|---|---|
| Tech Stack | [Docs/Proposed_Tech_Stack.md](Docs/Proposed_Tech_Stack.md) |
| Task Checklist | [Docs/Todos.md](Docs/Todos.md) |
| Setup Guide (personal) | [Personal_Docs_and_Resources/Stack_Setup_Guide.md](Personal_Docs_and_Resources/Stack_Setup_Guide.md) |
| Assignment Brief | [Personal_Docs_and_Resources/Dev_Challenge_Assignment.md](Personal_Docs_and_Resources/Dev_Challenge_Assignment.md) |
| App README | [Code/AI-Powered_Daily_Journal_App/README.md](Code/AI-Powered_Daily_Journal_App/README.md) |
