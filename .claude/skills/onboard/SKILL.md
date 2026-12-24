---
name: onboard
description: Guided onboarding for the samuel-arenas-cv repo (Next.js 16, next-intl, pnpm). Use when a developer is new to this project, has just cloned it, or asks how to set it up, run it, or make a first change.
---

# Onboard a new developer

Guide the developer through the six steps below, in order. Use short, simple sentences.

Rules:

- Do one step at a time, and say which step it is, for example "Step 2 of 6".
- Run each command on its own, exactly as written.
- Report real results. If a command fails, show the error, help to fix it, and do not continue until it passes.
- Do not edit, commit or push project files. This is a tour, not a change.
- At each checkpoint, ask the question, then stop and wait for the developer's answer. Never answer for them, and do not show the expected answer first.

## Step 1: Check the tools

1. Run `node -v`. The project needs Node 24, the version CI uses. `.tool-versions` pins 24.20.0 for asdf users. If that version is missing, tell them to run `asdf install`. Developers without asdf must install Node 24 another way.
2. Run `pnpm -v`. Compare it with `packageManager` in `package.json`.
3. Run `pnpm install --frozen-lockfile`.

## Step 2: Get a clean baseline

Run these three commands, and report the result of each one:

1. `pnpm lint`
2. `pnpm typecheck`
3. `pnpm test`

Explain that these must pass before every commit.

## Step 3: Follow the data

Read these files, then explain in a few sentences how one data file feeds several outputs:

1. `src/data/types.ts`: the shape of the CV data. Point out the `en` and `es` pairs and the `YYYY-MM` dates.
2. `src/data/cv-data.ts`: the single source for CV content.
3. `src/app/llms.txt/route.ts`: builds `/llms.txt` from the same data.

Do not mention the PDFs yet. The checkpoint asks about them.

### Checkpoint 1

Ask: "You add one English achievement in `src/data/cv-data.ts`. What else must you do before you open a pull request?"

Stop and wait for the answer. A complete answer has these parts:

- Add the same achievement in Spanish. `src/data/cv-data.test.ts` checks that both languages have the same number.
- Run `pnpm lint`, `pnpm typecheck` and `pnpm test`.
- Run `pnpm pdf`, and check that both PDFs in `public/` have two pages.

Say what was right. For each missing part, explain it and name the file that shows it.

## Step 4: Follow a request

1. Read `src/app/page.tsx`, `src/i18n/routing.ts` and `src/app/[locale]/page.tsx`.
2. Explain that `/` always redirects to `/en`, that the locale comes from the URL, and how the page passes `locale` to each CV section. Mention that `middleware.ts` exists but does not run, and point to the gotcha in `CLAUDE.md`.
3. Ask the developer to run `pnpm dev` in another terminal and open http://localhost:3000/en and http://localhost:3000/es. Wait until they confirm that both pages work, or say that they want to skip this.

## Step 5: Learn the guards

Read `src/test/public-copy.ts` and `src/data/cv-data.test.ts`. Explain that these tests protect what the public site shows. Do not say how to fix a failure yet.

### Checkpoint 2

Ask: "A test says that your new text contains a forbidden term. What do you change, and why?"

Stop and wait for the answer. The expected answer is: change the text, not the list in `src/test/public-copy.ts`. The list keeps private terms out of every public page and file.

If the answer is different, explain why and point to `src/test/public-copy.ts`.

## Step 6: Close

Give a short summary:

- What passed, and anything that failed or was skipped.
- Which checkpoint topics to review, if any.
- What CI runs on each pull request, from `.github/workflows/ci.yml`: lint, typecheck, build, unit tests and end-to-end tests.
- Where to read more: `CLAUDE.md` for the conventions and `README.md` for the details.
