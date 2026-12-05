# CCDV-F Foundations Study Guide

Study notes and domain-weighted practice quizzes for the Claude Certified Developer – Foundations (CCDV-F) exam.

**Live site:** [https://claude-certified-dev.vercel.app/](https://claude-certified-dev.vercel.app/)

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output is written to `dist/`. Vercel uses the default Vite settings (`npm run build`, publish `dist`).

## Scripts

- `npm run verify:notes` — confirm all note sections cover the full markdown source
- `npm run generate:mcq` — regenerate the 300-question bank