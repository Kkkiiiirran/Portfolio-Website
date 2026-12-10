# Image Requirements for Portfolio

Images live under `/public/projects/` (card + detail hero) and `/public/screenshots/` (detail gallery).

## Current project covers (`/public/projects/`)

| File | Project |
|------|---------|
| `referralops.jpg` | ReferralOps |
| `coding-agent.jpg` | Coding Agent (CursorCloneMini) |
| `ocr-translation.jpg` | Multilingual OCR + LLM Translation |
| `movielens.jpg` | MovieLens Hybrid Recommender |
| `contextual-trpc.jpg` | Contextual tRPC |
| `ai-fitness.jpg` | AI Fitness Trainer |
| `semantic-analysis.jpg` | Semantic Analysis Assistant |

## Screenshots (`/public/screenshots/`)

Named in `data/index.ts` per project (`referralops-1.jpg`, `coding-agent-1.jpg`, etc.). Replace these with real UI captures when you have them — generated covers are temporary stand-ins.

## Specs

- **Cover / hero**: 16:9, ~1200×675 or larger
- **Screenshots**: 16:9
- Prefer JPG/WebP under ~300KB

## How projects are added

1. Add a full object to `projects` in `data/index.ts` (same fields as existing: `slug`, `title`, `description`, `longDescription`, `category`, `stack`, `duration`, links, `image`, `problem`, `solution`, `architecture`, `challenges`, `results`, `screenshots`).
2. Drop cover image in `public/projects/` and screenshot paths in `public/screenshots/`.
3. Featured homepage shows `projects.slice(0, 3)` — keep the strongest three first.
