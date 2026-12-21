# HELIUM STEP 5C: Typed response contracts and data-gap closure (before step 6)

Read `HELIUM_RULES.md`, `docs\PROJECT_CONTEXT.md` (D-79, D-91, D-96, D-99, D-100), `docs\API_CONTRACT.md` and the 5B report. Scope is small and strict: nothing outside the five parts below.

## Part 0: commits
Remove the stray `backend\seed\bundle\schema.js` (first confirm nothing imports it; the schema lives in `backend\src\seed\schema.ts`). Make local commits on `main`: one for step 5A files, one for step 5B files (split by path if practical; otherwise one commit with a clear message). **Do not push** (D-92 still open). Show `git log --oneline` and `git status`.

## Part 1: typed response schemas (blocking for step 6)
Today the read endpoints declare `z.record(z.unknown())` responses, so the generated frontend types are useless and the response layer cannot protect against leaks.
1. Replace every success response schema of all 29 read endpoints with an exact Zod DTO matching what the repository returns. Use string-literal unions for statuses, roles, visibility, severity and phases; ISO strings for dates; explicit `nullable`; a shared pagination envelope `{ items, nextCursor, reason? }`; the `permissions` object and `uiMode` where they exist.
2. Make Fastify serialise through these schemas (`fastify-type-provider-zod` serializer) so unknown fields are stripped and a wrong shape fails loudly in tests. This is also a leak guard.
3. Regenerate `openapi.json` and `frontend\src\api\schema.d.ts`; verify no success response in `schema.d.ts` is `Record<string, unknown>` or `unknown`. Keep endpoint URLs and behaviour unchanged.
4. Tests: a test that an extra internal-only field added to a repository result is stripped from the response; the existing 33 tests still pass; leakage results unchanged.
5. Update `docs\API_CONTRACT.md` with the final field lists per endpoint.

## Part 2: milestones from the knowledge base
The KB has a Master Project Timeline (PCW-TML-001, a "Milestones" section) and the `milestones` table is empty. Parse its milestone table(s) deterministically into the bundle (extend `src\seed\schema.ts`, the parser and the loader; link each milestone to a phase or release only when the KB states it). Then re-run `seed:parse`, `seed:load` twice and `seed:reconcile`: **all 89 existing checks must still pass**, plus new checks for the milestone count (state the expected count from the KB, with evidence). Update `KB_MAPPING.md`. `GET /phases/:id/milestones` and the project timeline return real rows; the "Timeline and milestones" tab data is the union of milestones, phase planned dates and releases, all computed, so the tab is never empty.

## Part 3: stakeholder inputs
Inspect the 11 `meeting_records` (and the 58 participants) and report how they map to the Analysis "Stakeholder inputs" tab (title, date, attendees, summary, visibility, linked requirement codes if the KB states them). Implement a read endpoint only for the part of the mapping that is deterministic (for example meetings explicitly tied to a module or to the Analysis phase). If meetings are not scoped to modules, expose the project-level ones and **do not** attribute them to modules by guessing; list the question for me. Respect visibility (client roles see shared meetings only).

## Part 4: other tabs reported "no data"
For Design gallery, Implementation items, Test runs and Environments: search the KB documents and Markdown for any real data (for example an environments table or test-run results) and report what exists and where. **Do not implement them in this step**; I decide from your findings.

## Part 5: tooling
Add ESLint (typescript-eslint, flat config) to backend and frontend with a pragmatic rule set (no mass rewrites). `npm run lint` must pass in both; if it needs more than about 20 minutes of fixes, report the blockers and defer. Add `connection_limit=5` guidance for the hosted `DATABASE_URL` to `.env.example` (comment only).

## Verification and acceptance
C1 commits made, nothing pushed, stray file gone. C2 no `Record<string, unknown>` or `unknown` success responses in the generated types; serializer strips unknown fields (test). C3 all earlier tests pass (33 plus new). C4 reconciliation still 89 of 89, plus milestone checks; loader still idempotent (run twice, show evidence). C5 stakeholder-input mapping reported with evidence; endpoint implemented only where deterministic. C6 findings for Part 4 reported. C7 lint passes or blockers listed. C8 no secrets in repo.

## Report
Mandatory format from `HELIUM_RULES.md`, plus a table of the 29 endpoints with their new DTO names, the milestone parse table (found, parsed, rejected), the meeting-to-tab mapping, and the Part 4 findings. Update `docs\BUILD_LOG.md`. End with "Step 05C complete. Waiting for approval."
