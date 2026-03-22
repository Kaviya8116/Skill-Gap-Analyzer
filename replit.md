# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.
This project is an **AI-Driven Personalized Skill Gap Analyzer** web application.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + TailwindCSS + shadcn/ui
- **AI**: OpenAI GPT via Replit AI Integrations
- **File parsing**: pdf-parse (PDF), mammoth (DOCX)

## Application Features

### Resume Analysis Pipeline
1. **Resume Upload** — PDF/DOCX via drag-and-drop (multer, multipart/form-data)
2. **Text Extraction** — pdf-parse (CJS, externalized in build) + mammoth
3. **NLP Parsing** — skill extraction, action verb detection, section identification
4. **Skill Matching** — TF-IDF-like cosine similarity scoring against job role requirements
5. **ATS Analysis** — keyword coverage, formatting checks, improvement suggestions
6. **Career Readiness Score** — composite 0-100 score (match + ATS + quality signals)
7. **AI Feedback** — GPT-5.2 generated personalized resume feedback
8. **Learning Roadmap** — curated resources for each missing skill

### Supported Job Roles (10)
Software Engineer, Data Analyst, Data Scientist, Frontend Developer, Backend Developer,
DevOps Engineer, ML Engineer, Product Manager, UI/UX Designer, Cybersecurity Analyst

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   │   └── src/
│   │       ├── lib/
│   │       │   ├── ai-feedback.ts     # OpenAI GPT resume feedback
│   │       │   └── ml/
│   │       │       ├── job-roles.ts          # Predefined job roles dataset
│   │       │       ├── skill-parser.ts       # NLP skill extraction + ATS
│   │       │       ├── text-extraction.ts    # PDF/DOCX text extraction
│   │       │       └── roadmap-generator.ts  # Learning resources database
│   │       └── routes/
│   │           ├── resume/index.ts    # POST /analyze, GET/DELETE /analyses
│   │           └── jobs.ts            # GET /jobs/roles
│   └── skill-gap-analyzer/ # React + Vite frontend
│       └── src/
│           ├── pages/
│           │   ├── home.tsx    # Upload + job role selection
│           │   ├── results.tsx # Analysis dashboard with charts
│           │   └── history.tsx # Past analyses list
│           └── components/
│               ├── layout.tsx      # Navigation layout
│               └── skill-gauge.tsx # Recharts donut gauge
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
│       └── src/schema/
│           └── resume-analyses.ts  # Main analysis results table
```

## Key Technical Notes

- **pdf-parse** is externalized in esbuild (`build.mjs`) to avoid bundling issues with its test file reference at module load time. It's loaded via `createRequire` in `text-extraction.ts`.
- **AI Integration**: Uses Replit AI Integrations proxy for OpenAI (no user API key required). Env vars: `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`.
- **Database**: Single table `resume_analyses` with JSONB columns for structured analysis data.

## API Endpoints

- `GET /api/jobs/roles` — List all 10 job roles
- `POST /api/resume/analyze` — Multipart form: `file` + `jobRole`, returns full analysis
- `GET /api/resume/analyses` — List past analyses (summary)
- `GET /api/resume/analyses/:id` — Get full analysis by ID
- `DELETE /api/resume/analyses/:id` — Delete an analysis

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client from OpenAPI spec
- `pnpm --filter @workspace/db run push` — apply DB schema changes
