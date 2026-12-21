# HELIUM STEP 2B: Figma export cache (design assets only; no app code changes)

Read `HELIUM_RULES.md` and `docs\PROJECT_CONTEXT.md` first (D-71, D-82).

## Why
Your Figma seat is a View seat on the Student tier, which may have a monthly MCP call limit (U-38). Steps 6 to 9 need many frames. Cache everything now, so a limit cannot block later steps and so each later step works from files.

## Scope
Figma file `Mini-Project-2026` (U8upXAL2gOWUaiU2XtOiq7). Write only inside `design-assets\figma-export\` and `docs\BUILD_LOG.md`. Do NOT touch `frontend\`, `backend\` or any app code. Do not change the Figma file.

## Tasks
1. **Inventory first (cheap calls).** Using metadata/structure calls, list all 14 pages and every top-level frame with its node id, name, size and parent page. Write `manifest.json` and a readable `FRAME_INDEX.md` (page, frame name, node id, size). Flag frames that look like duplicates or drafts. Compare against the screens in `docs\UI_DESIGN_SPEC.md` (S00 to S29, phase tabs, states, client views, overlays) and list screens that have no frame.
2. **Prioritise.** Export in this order, finishing each group before the next:
   A. Foundation Board, component sets (page 02), shell frames (already used in step 2; export again only if not cached).
   B. Dashboards and module screens needed for step 6: S00, S06, S07, S08, S09, S10 (all seven phases, all tabs and variants), S19, S20, S01, S02, S25, S29, and the client-view and state variants.
   C. Step 7 screens: S22 notifications, S23 search, S27 audit log, S28 settings, S24 generate document dialog, approval, reject and conflict dialogs.
   D. Steps 8 and 9: S21 Copilot (all variants), S26 templates, S18 viewer and compare, upload and editor related frames.
3. **For every frame, save into `design-assets\figma-export\<page>\<frame-name>\`:**
   - `design-context.*`: the full output of the design-context call (code or structured layout), unaltered.
   - `metadata.json`: node tree with ids, auto layout, sizes, variable bindings if returned.
   - `screenshot.png` (cross-check only).
   - Referenced variables or tokens, merged into `design-assets\figma-export\variables.json` (do not duplicate `tokens.css`; report any difference between the two).
4. **Assets.** Download every referenced icon and image as SVG or PNG into `design-assets\figma-export\assets\` with stable names. No temporary Figma URLs may remain in any saved file (search and report).
5. **Call log.** Keep `design-assets\figma-export\CALL_LOG.md`: each Figma MCP call (tool, node, success or error, any rate-limit or quota message). If you are rate limited or hit a quota, STOP immediately, record exactly where you stopped (the last completed frame), and report. Do not retry in a loop.
6. **Verification.** Produce a table: frame, design-context saved (y/n), metadata (y/n), screenshot (y/n), assets complete (y/n). Count totals. Verify that no file is empty (size > 0) and that JSON files parse.
7. Create `docs\BUILD_LOG.md` if absent and add entries for steps 1, 2 and 2B.

## Acceptance criteria
- A1. `manifest.json` and `FRAME_INDEX.md` list every page and frame, with node ids.
- A2. Groups A and B are 100% exported (design context, metadata, screenshot, assets) or the call log shows the quota message that stopped you.
- A3. Groups C and D are exported as far as the limit allows; the remainder is listed with node ids.
- A4. All saved JSON parses; no zero-byte files; no temporary Figma URLs in saved files.
- A5. `CALL_LOG.md` is complete and honest.
- A6. No change anywhere outside `design-assets\figma-export\` and `docs\BUILD_LOG.md` (show `git status` if the repo is initialised, otherwise a folder diff).
- A7. The report lists screens from `UI_DESIGN_SPEC.md` that have no Figma frame, and any frame whose content contradicts the knowledge base (for example "Result Analysis Portal" content, 5-status chips).

## Report
Use the mandatory report format from `HELIUM_RULES.md`, plus the frame table from task 6. End with "Step 2B complete. Waiting for approval."
