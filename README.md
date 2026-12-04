# O(better)

O(better) is a free, non-commercial Grind 75 practice app built for learning interview problem-solving in TypeScript, JavaScript, and Python. It provides original explanations, browser-based code execution, test results, local progress tracking, and light/dark themes.

The project is independently maintained and is not affiliated with LeetCode, the Tech Interview Handbook, or Vercel.

## Completed

- All 75 Grind 75 problems are available across Weeks 1–8.
- Every problem includes metadata, tests, explanations, and TypeScript and Python reference solutions.
- JavaScript and TypeScript run in a browser Worker with timeouts and syntax/error reporting.
- Python runs through Pyodide in a browser Worker.
- Practice pages support custom test cases, reference solutions, linked-list/tree adapters, and result comparisons.
- Progress is stored in browser `localStorage`.
- The homepage progress ring reflects solved progress across the full 75-problem set.
- Light and dark themes are available, with dark as the default.
- The credits and legal page documents the study list, trademarks, and open-source dependencies.
- `npm run verify:content` passes for all 75 problems in both languages.
- `npm run lint` and `npm run build` pass.
- The Playwright browser suite passes 7 tests covering the homepage, practice page, runners, custom tests, and adapters.

## Remaining

- Phase 3 practice tools: mock interview timer, progressive hints, spaced review, speed charts, visualizers, activity heatmap, command palette, and progress import/export.
- Deployment to Vercel and verification of the production Python runtime on desktop and mobile.
- Phase 4, if approved: an optional AI interviewer with server-side keys, rate limiting, spending controls, and privacy disclosures.

## Development

Requirements: Node.js 22 and Python 3.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run verify:content
npm run lint
npm run build
npm run test:e2e
```

## Credits

The Grind 75 list and study order come from [Yangshun Tay's Grind 75](https://www.techinterviewhandbook.org/grind75/), part of the [Tech Interview Handbook](https://github.com/yangshun/tech-interview-handbook). Problem summaries, explanations, solutions, and tests in this repository are written for this project.
