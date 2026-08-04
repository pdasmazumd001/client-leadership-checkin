# Client Leadership Check-In

A Vercel-ready Next.js app for weekly client leadership status reports. Update JSON content each week and redeploy — or use the included AI prompt to generate updates automatically.

## What's included

- **Executive summary** with overall status (green / yellow / red)
- **Project timeline** with phase progress
- **Achievements** for the week
- **In-flight tasks** with owners, due dates, and status
- **Upcoming milestones**
- **Risk indicators** with mitigation plans
- **Next week focus** priorities
- **Week history** — navigate past reports via the week selector

## Quick start

```bash
cd ~/client-leadership-checkin
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Weekly update workflow

### Option A — AI-assisted (recommended)

1. Open `prompts/weekly-checkin.md`
2. Copy the prompt template and fill in your week's notes
3. Run it in Cursor — the agent updates `content/updates/{date}.json` and `content/index.json`
4. Commit and push — Vercel auto-deploys

### Option B — Manual edit

1. Copy last week's file: `content/updates/2026-08-04.json` → `content/updates/2026-08-11.json`
2. Update all fields for the new week
3. Add an entry to `content/index.json`
4. Commit and push

## Project configuration

Edit `content/project.json` once at project kickoff:

```json
{
  "clientName": "Your Client",
  "projectName": "Your Project",
  "engagementLead": "Your Name",
  "startDate": "2026-06-01",
  "targetEndDate": "2026-12-15"
}
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Deploy — no environment variables required

Each push to `main` triggers a new deployment with your latest weekly report.

## File structure

```
content/
  project.json          # Client & project metadata
  index.json            # Index of all weekly reports
  updates/
    2026-08-04.json     # One file per week (ISO date = Monday of report week)
prompts/
  weekly-checkin.md     # AI prompt for weekly updates
src/
  app/                  # Next.js pages
  components/           # Report UI components
  lib/                  # Types and data loaders
```

## Print / PDF

Use your browser's Print function (Cmd+P) — the layout is print-optimized with navigation hidden.
