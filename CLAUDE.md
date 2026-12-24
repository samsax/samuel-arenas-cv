@AGENTS.md

# samuel-arenas-cv

Bilingual CV and portfolio site. Next.js 16 (App Router), next-intl, Tailwind CSS, TypeScript, pnpm.

## Commands

| Task | Command |
|---|---|
| Install dependencies | `pnpm install --frozen-lockfile` |
| Start the dev server (http://localhost:3000) | `pnpm dev` |
| Lint | `pnpm lint` |
| Type check | `pnpm typecheck` |
| Run all unit tests (Vitest) | `pnpm test` |
| Run one test file | `pnpm test src/data/cv-data.test.ts` |
| Production build | `pnpm build` |
| Build, then run the end-to-end tests (Playwright) | `pnpm e2e` |
| Build, then reprint both PDFs | `pnpm pdf` |

- Run `pnpm lint`, `pnpm typecheck` and `pnpm test` before every commit.
- Use pnpm only. Do not use npm or yarn.
- Change dependencies with `pnpm add` or `pnpm remove`. Never edit `pnpm-lock.yaml` by hand.

## Architecture

- `src/app/[locale]/`: the pages, one route tree for `en` and `es`. The locale comes from the URL. `src/app/page.tsx` redirects `/` to `/en`, and `src/i18n/routing.ts` lists the locales.
- `src/data/`: the content. `cv-data.ts` is the single source for the CV, `projects.ts` for the projects page, and `types.ts` has the types.
- `src/components/`: components grouped by area (`cv/`, `projects/`, `layout/`, `ui/`). CV sections receive a `locale` prop.
- `src/lib/`: helpers for dates, numbers, metadata and Schema.org JSON-LD.
- `src/messages/`: interface text for next-intl, in `en.json` and `es.json`.
- `src/app/llms.txt/route.ts`: builds `/llms.txt` from the same data as the pages.
- `public/*.pdf`: the CV in both languages, printed from the built site by `scripts/generate-pdfs.mjs`.

## Conventions

- Put CV content in `src/data/cv-data.ts`, never inside a component.
- Write all public text in both `en` and `es`. Keep the same number of achievements per employer and the same keys in both message files. The Spanish wording may be shorter.
- Store CV dates as `YYYY-MM` strings, and show them with `formatMonthYear` from `src/lib/format-date.ts`.
- Put each test next to the code it covers, as `*.test.ts` or `*.test.tsx`. Start component tests with `// @vitest-environment jsdom`, because the default environment is Node.
- Import from `src/` with the `@/` alias, for example `@/data/cv-data`.

## Gotchas

- **PDFs go stale.** After any change to `src/data/cv-data.ts`, run `pnpm pdf`, then open both PDFs and confirm that each has two pages. Do not edit the PDFs by hand.
- **Forbidden terms.** Tests fail when public text contains a term from `src/test/public-copy.ts`. Fix the text. Do not remove the term from the list.
- **Node version.** Use Node 24, the version CI uses. `.tool-versions` pins 24.20.0 for asdf users. If `pnpm` is not found, check `node -v` first.
- **`middleware.ts` does not run.** The build manifest lists no middleware, probably because the file is in the project root and the app is in `src/`. So `/` always goes to `/en`, whatever the browser language. Next.js 16 also deprecates this file name in favor of `proxy`. Do not move or rename it as part of other work, because that can turn on locale detection.
