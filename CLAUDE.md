# StudySprint

A flashcard app with decks, cards, and study mode using Leitner boxes.

## Stack
Next.js (App Router, TypeScript), Tailwind CSS, Supabase Postgres, Vitest.
Deployed on Vercel. Package manager: npm. No AI or paid APIs.

## Commands
npm run dev
npm test
npm run lint
npm run build

## Rules
- Build one ticket at a time.
- Plan each ticket before coding.
- Write tests first for all logic.
- Never delete or weaken a test to make it pass.
- Secrets only from process.env. Never print or commit .env files.
- SUPABASE_SECRET_KEY is server-only.
- Validate card front and back: required, maximum 200 characters.
- Ask before adding new npm packages.
- Keep files under approximately 200 lines.
