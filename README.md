# Skill Tracker

A personal website for tracking learning consistency across two skill paths:

- **Backend Engineering Roadmap 2026** — 6-step path with curated learning resources per topic
- **40+ DSA Patterns** — 400+ LeetCode problems (Easy / Medium / Hard)

## Features

- Dashboard with streak counter, progress bars, and 90-day activity heatmap
- Check off topics, projects, and patterns as you complete them
- Expand backend topics for docs, courses, videos, and articles
- 400+ LeetCode problem links per DSA pattern with checkboxes
- Daily study session logging to build consistency
- All progress saved in browser localStorage (no server required)

## How to Run

Open `index.html` in any modern browser (double-click the file).

Or serve locally with Python:

```powershell
python -m http.server 8080
```

Then visit http://localhost:8080

## Files

| File | Purpose |
|------|---------|
| `index.html` | App shell and layout |
| `styles.css` | Dark theme UI |
| `backend-resources.js` | Docs, courses, videos & articles per backend topic |
| `leetcode-problems.js` | Core LeetCode problems per DSA pattern |
| `leetcode-bulk.js` | Extended problem bank (400+ total) |
| `data.js` | Roadmap structure and DSA pattern definitions |
| `app.js` | Progress tracking, streaks, localStorage |

## Usage Tips

1. **Backend + Resources** — expand each topic, study the links, check off when done
2. **DSA + LeetCode** — expand patterns, solve Easy → Medium → Hard
3. Log daily study sessions on the **Dashboard** to build your streak
