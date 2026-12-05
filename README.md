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
- `npm run generate:mcq` — rebuild the 300-question bank from linked practice sources, filtered against `src/content/notes.md` (rejects generic LLM trivia, Kubernetes/LangGraph, etc.)
- `npm run verify:mcq` — fail if any question is outside notes/CCDV-F scope