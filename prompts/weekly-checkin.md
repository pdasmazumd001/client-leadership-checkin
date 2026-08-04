# Weekly Leadership Check-In — Update Prompt

Use this prompt each week in Cursor (or any AI assistant) to generate the next leadership check-in. Paste your notes, Jira exports, or meeting summaries after the prompt.

---

## Prompt

You are preparing a weekly leadership check-in report for a client engagement. Update the project data files for the week of **{WEEK_OF}** (Week **{WEEK_NUMBER}**).

### Context files to read first
- `content/project.json` — client and project metadata
- `content/updates/{PREVIOUS_WEEK}.json` — last week's report (carry forward in-flight tasks and update status)
- `content/index.json` — list of all weekly reports

### My notes for this week
```
{PASTE YOUR NOTES HERE — accomplishments, blockers, meeting outcomes, Jira status, etc.}
```

### Instructions
1. Create `content/updates/{WEEK_OF}.json` following the exact schema in the previous week's file.
2. Update `content/index.json` to add the new week entry (keep sorted by date, newest first).
3. Set `overallStatus` to:
   - **green** — on track, no material risks
   - **yellow** — minor delays or risks with mitigation in place
   - **red** — significant risk to timeline or deliverables
4. For **timeline**: update `progressPercent` for in-progress phases; keep phase dates unless formally changed.
5. For **achievements**: list only net-new accomplishments from this week (3–5 items max).
6. For **inFlightTasks**: carry forward open items, update status/notes, add new tasks, mark completed items as `complete` or remove them.
7. For **upcomingMilestones**: refresh status (`upcoming`, `at_risk`, `completed`) based on current trajectory.
8. For **risks**: include only active risks (`low`, `medium`, `high`). Remove resolved risks. Each risk must have a mitigation plan and owner.
9. Write a concise **executiveSummary** (2–3 sentences) suitable for C-level readers.
10. Add **nextWeekFocus** — 3–5 bullet priorities for the coming week.

### Tone
Professional, factual, leadership-ready. Lead with outcomes and decisions needed, not activity logs.

### Output
After updating the JSON files, give me a brief summary of what changed and any items that need client leadership decision.

---

## Quick copy template

Replace the placeholders and paste into Cursor:

```
Update the weekly leadership check-in for week of 2026-08-11 (Week 11).

Read content/project.json and content/updates/2026-08-04.json first.

My notes this week:
- [achievement or progress item]
- [blocker or risk]
- [upcoming milestone update]

Create content/updates/2026-08-11.json and update content/index.json.
```

---

## JSON schema reference

See `content/updates/2026-08-04.json` for the canonical example. Key fields:

| Field | Description |
|-------|-------------|
| `weekOf` | ISO date (Monday of the report week) |
| `weekNumber` | Engagement week number |
| `overallStatus` | `green` \| `yellow` \| `red` |
| `executiveSummary` | 2–3 sentence leadership summary |
| `timeline[]` | Phase name, dates, status, progress % |
| `achievements[]` | This week's wins |
| `inFlightTasks[]` | Active work with owner, due date, status |
| `upcomingMilestones[]` | Next major deliverables |
| `risks[]` | Active risks with level, mitigation, owner |
| `nextWeekFocus[]` | Priorities for next week |
