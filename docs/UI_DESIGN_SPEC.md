# UI_DESIGN_SPEC.md — Figma-Optimised Design Specification

| | |
|---|---|
| Version | v0.1 — draft for the user's approval |
| Date | 2026-12-08 |
| Audience | The Figma agent (you paste prompts from this file, one at a time) and the team |
| Companion files | `UI_SPEC.md` (unchanged; structural reference), `ARCHITECTURE.md`, `MOCK_DATA_SPEC.md` |
| Visual reference | **Foundation Board** (pic 1 style, built in Stage 1) plus reference screens pic 2 and pic 3 |
| Status | Nothing has been designed in Figma yet. This file needs approval first. |

**Why this file exists.** `UI_SPEC.md` is a reference for people. Figma agents work best with small, self-contained prompts that share one visual system. This file turns the same requirements into ordered stages and small tasks, each with exactly the information the agent needs, so it has nothing to invent.

---

## 0. How to use this file

1. **One task = one prompt.** Never paste two tasks together. Never ask for "the whole app".
2. **Every prompt is built the same way:**

   | Part | What | When |
   |---|---|---|
   | 1 | Global Context Block (section 2) | Always, first |
   | 2 | Attached image of the Foundation Board | From Stage 2 onward |
   | 3 | Sample Data Sheet sections (Appendix A) | Only when the task says **Needs SDS**, and **only the sections listed for that task** in the table at the start of Appendix A, never the whole appendix |
   | 4 | Any sections the task says to **Attach** (for example the token tables) | When listed |
   | 5 | The task block itself | Always, last |

3. **Follow the order** in Appendix C. A task may only start when everything in its **Depends on** line is finished and checked.
4. **After each task**, tick its checklist. If something is wrong, use a repair prompt from Appendix B before moving on. Do not let errors carry forward.
5. **Missing information is a placeholder, never an invention.** The Global Context Block tells the agent to write "TBD" instead of making things up.
6. **Teammates** work in the same Figma file. Ahmed builds Stages 0 to 3. Others start screens only after task T3.3 is checked, so everyone reuses the same components.
7. **Each task block** has: Goal · Depends on · Output (frame name and size) · Layout · Content · Interactions · States · Checklist · Do not.

**Naming rules (so the exported CSS is readable)**

| Item | Rule | Example |
|---|---|---|
| Pages | `NN Name` | `05 Module and Phase` |
| Screen frames | `Sxx Name / width` | `S09 Module overview / 1440` |
| Components | `Group/Name/Variant` | `Button/Primary/Hover` |
| Layers | kebab-case, describes the role, never "Frame 123" | `module-header`, `phase-stepper` |
| Variables | `group/name` | `color/ink`, `space/16` |

---

## 1. Changes compared with earlier documents

`UI_SPEC.md` stays as it is. Where the two files disagree on **appearance**, this file wins. Structure (screens, tabs, states) in `UI_SPEC.md` still applies.

| Topic | Earlier | Now (this file) |
|---|---|---|
| Colour direction | Light cream (D-15) | White and grey editorial palette from the Foundation Board; green accent. Needs recording as a new decision that supersedes D-15 |
| Fonts | Inter or Source Sans | **Newsreader** (headings) + **Inter** (UI) |
| AI surfaces | Purple accent | Grey surface with a small "AI" label |
| In progress status | Blue | Black, half-filled icon |
| Minimum text size | 12 | 12 (the 11 in the reference becomes 12) |
| Sidebar width / top bar | 280 / 56 | 240 / 72 |
| Sidebar content | Project switcher, tree, footer links | Category names as small uppercase group labels, modules as rows (as in pics 2 and 3) |
| Home dashboard | Not defined | **New screen S00**, shown after login across all projects. S05 "My projects" is merged into it |
| "Project Home" | Ambiguous | Means S06 Project dashboard |
| Alerts access | Bell in top bar and footer link | Top bar only, with a count |
| Sample content | ShopSphere (in `MOCK_DATA_SPEC.md`) | Result Analysis Portal (Appendix A). `MOCK_DATA_SPEC.md` should be aligned after approval |

---

## 2. Global Context Block (paste at the start of every prompt)

```
PRODUCT: SDLC Command Center. A desktop web app where a software delivery team and its clients follow a project's progress through 7 SDLC phases: Planning, Analysis, Design, Development, Testing, Deployment, Maintenance. Every module of a project has its own 7 phases. It is NOT a task board, Kanban or sprint tool.

STYLE: Copy the attached Foundation Board exactly. Editorial, quiet, white page, black ink, restrained green accent. No gradients, no decorative shadows, no illustrations, no emoji, no purple or blue.

FONTS: Newsreader (headings, card titles, wordmark) and Inter (all other text). Nothing else.

COLOURS (use Figma variables only, never raw hex): page #FFFFFF, section #F7F7F7, hover #F0F0F0, ink #000000, secondary text #454545, border #E6E6E6, input border #8A8A8A, success #5A8A6E (text #3F6F55, tint #EAF2ED), warning #C9873B (text #8F5A12, tint #FBF1E2), danger #C0444A (text #B03A40, tint #F8E7E8).

SIZES: 8px spacing grid (8, 16, 24, 32, 48). Controls 40px high, radius 8. Cards radius 12. Dialogs radius 16. Page margin 48. Borders 1px. Frame 1440x900 unless told otherwise. Sidebar 240 wide, top bar 72 high.

TEXT: Newsreader 600 at 64, 48, 40, 32, 24. Inter at 24, 20, 16, 14, 12. 12 is the minimum size.

RULES: Auto layout everywhere. Layer names in kebab-case. No absolute positioning except badges and overlays. Every colour, text style, radius and spacing value comes from the file's variables and styles. Status is never shown by colour alone: always icon plus label. Icons: Lucide, 20px, 1.5px stroke. All text must have contrast of at least 4.5:1.

CONTENT: Use only the text given in the task or in the Sample Data Sheet. Never invent names, numbers or labels. If something is missing, write "TBD". Footer text on full screens: "SDLC Command Center" on the left and "Concept · Sample data" on the right.
```

---

## 3. Design tokens (single source of truth)

### 3.1 Colour variables

| Variable | CSS name | Hex | Use |
|---|---|---|---|
| color/page | `--color-page` | `#FFFFFF` | Page and card background |
| color/section | `--color-section` | `#F7F7F7` | Section background, cards on page, table header |
| color/hover | `--color-hover` | `#F0F0F0` | Hover and selected row background |
| color/ink | `--color-ink` | `#000000` | Primary text, primary buttons, focus ring |
| color/ink-hover | `--color-ink-hover` | `#222222` | Primary button hover |
| color/secondary | `--color-secondary` | `#454545` | Secondary text and icons |
| color/border | `--color-border` | `#E6E6E6` | Dividers and card borders (decorative only) |
| color/border-input | `--color-border-input` | `#8A8A8A` | Input, select and checkbox borders |
| color/disabled | `--color-disabled` | `#8A8A8A` | Disabled text and icons |
| color/neutral-tint | `--color-neutral-tint` | `#EDEDED` | Neutral chip background |
| color/success | `--color-success` | `#5A8A6E` | Fills, dots, selected borders; text only at 24px or larger |
| color/success-text | `--color-success-text` | `#3F6F55` | Small success text |
| color/success-tint | `--color-success-tint` | `#EAF2ED` | Success chip background |
| color/warning | `--color-warning` | `#C9873B` | Fills and dots |
| color/warning-text | `--color-warning-text` | `#8F5A12` | Warning text |
| color/warning-tint | `--color-warning-tint` | `#FBF1E2` | Warning chip background |
| color/danger | `--color-danger` | `#C0444A` | Fills, danger button, error borders |
| color/danger-hover | `--color-danger-hover` | `#A83A40` | Danger button hover |
| color/danger-text | `--color-danger-text` | `#B03A40` | Small danger text |
| color/danger-tint | `--color-danger-tint` | `#F8E7E8` | Danger chip background |
| color/button-secondary | `--color-button-secondary` | `#E6E6E6` | Secondary button background |
| color/button-secondary-hover | `--color-button-secondary-hover` | `#D9D9D9` | Secondary button hover |
| color/scrim | `--color-scrim` | `rgba(0,0,0,0.4)` | Behind dialogs and slide-overs |

Verified contrast: ink on page 21:1, secondary on page 9.6:1, success text on success tint 5.1:1, warning text on warning tint 5.2:1, danger text on danger tint 5.0:1, white on danger button 5.0:1, input border on page 3.45:1, success border on page 4.0:1.

### 3.2 Text styles

| Style | Font | Size / line | Weight | Use |
|---|---|---|---|---|
| display | Newsreader | 64 / 72 | 600 | Login hero only |
| h1 | Newsreader | 48 / 56 | 600 | Dashboard and list page titles |
| h2 | Newsreader | 40 / 48 | 600 | Module and phase titles |
| h3 | Newsreader | 32 / 40 | 600 | Dialog titles, large panel headings |
| title-24 | Newsreader | 24 / 32 | 600 | Card titles, wordmark |
| ui-24 | Inter | 24 / 32 | 500 | Big numbers in stat cards |
| ui-20 | Inter | 20 / 28 | 500 | Section headings inside cards |
| ui-16 | Inter | 16 / 24 | 400 and 500 | Body text, controls, labels |
| ui-14 | Inter | 14 / 20 | 400 and 500 | Secondary text, tables, helper text |
| ui-12 | Inter | 12 / 16 | 500 | Chips, captions; group labels in uppercase with +0.04em spacing |

Use Inter's tabular numbers for keys and figures (for example `REQ-12`, `62%`). No other font.

### 3.3 Spacing, shape, depth, layout

| Token | Value |
|---|---|
| space | 4 (inside chips only), 8, 16, 24, 32, 48 |
| radius/control | 8 |
| radius/card | 12 |
| radius/dialog | 16 |
| radius/chip | 999 |
| border/default | 1px `color/border`, inside stroke |
| border/dashed | 1px dashed `color/border` (for "Add" tiles) |
| border/selected | 2px inside stroke `color/success` (hover and selected cards and rows) |
| focus/ring | 2px `color/ink`, 2px offset (a white gap, so it shows on dark buttons) |
| elevation | **None.** Overlays are separated by the scrim and a 1px border |
| Frame | 1440 × 900 (design target) |
| Sidebar | 240 (collapsed: 72, icons only) |
| Top bar | 72 high, 1px bottom border |
| Page margin | 48 on both sides |
| Grid | 12 columns, 24 gutter |
| Right rail | 320 |
| Slide-over | 440 (Copilot), 560 (item detail) |
| Dialog | 560 (forms), 720 (large) |

### 3.4 Icons and status vocabulary

Icons are Lucide, 20px (16px inside chips), 1.5px stroke, colour inherits from text.

| Status | Icon | Label | Text colour | Chip background | Sidebar dot |
|---|---|---|---|---|---|
| Not started | `circle` | Not started | secondary | neutral-tint | hollow, 1px border-input |
| In progress | custom half-filled circle (left half ink) | In progress | ink | hover | filled ink |
| In review | `hourglass` | In review | warning-text | warning-tint | warning |
| Blocked | `octagon-alert` | Blocked | danger-text | danger-tint | danger |
| Completed | `circle-check` | Completed | success-text | success-tint | success |
| Delayed (derived flag) | `clock` | Delayed | warning-text | warning-tint | – |
| At risk (derived flag) | `triangle-alert` | At risk | danger-text | danger-tint | – |
| Not applicable | `circle-dashed` | Not applicable | secondary | neutral-tint, dashed border | – |
| Severity Low / Medium / High | `info` / `triangle-alert` / `octagon-alert` | Low / Medium / High | secondary / warning-text / danger-text | neutral / warning / danger tint | – |
| Visibility Internal / Shared | `eye-off` / `eye` | Internal / Shared | secondary / success-text | neutral / success tint | – |
| AI label | none | AI | ink | section, 1px border | – |

Progress fill is ink; at 100% it turns success. Selection is a green 2px border; keyboard focus is the ink ring.

### 3.5 Export rules (for the CSS of all layers)

1. Colours, text, radius and spacing reference variables and styles, never raw values. Variable names map to the CSS names above (`color/ink` → `--color-ink`; `space/16` → `--space-16`).
2. Auto layout on every frame so spacing exports as `gap` and `padding`.
3. Constraints and fixed widths only where this file states them.
4. Layer names follow the naming rules in section 0.
5. Later we map the CSS variables to Tailwind. Do not add tokens that are not in this section.

---

# STAGE 0 — File setup

### T0.1 Pages and cover
**Depends on:** nothing · **Needs SDS:** no · **Attach:** nothing

```text
TASK: Prepare the file structure only.
Create these pages in this order: 00 Cover, 01 Foundations, 02 Components, 03 Shell, 04 Dashboards, 05 Module and Phase, 06 Global screens, 07 Auth and Admin, 08 States, 09 Flows.
On page 00 Cover, add one frame 1440x900, white background. Centre: "SDLC Command Center" (Newsreader 600, 64) and below it "Concept · Sample data" (Inter 14, secondary).
Do nothing else.
```
**Checklist:** ten pages exist in order · cover has only the two text lines.

---

# STAGE 1 — Foundations

### T1.1 Variables and text styles
**Depends on:** T0.1 · **Needs SDS:** no · **Attach:** tables 3.1, 3.2, 3.3

```text
TASK: Create the design variables and text styles from the attached tables. Do not draw any screens.
1. One variable collection named "Tokens" with one mode named "Light".
2. Colour variables: every row of table 3.1, named exactly as in the "Variable" column (for example color/ink).
3. Number variables: space/4, space/8, space/16, space/24, space/32, space/48; radius/control 8, radius/card 12, radius/dialog 16, radius/chip 999.
4. Text styles: every row of table 3.2, named exactly as in the "Style" column. Fonts: Newsreader and Inter. If a font is missing, stop and tell me.
5. Put a visual list of all variables and styles on page 01 Foundations in a frame named "Token reference / 1440". Show each swatch with name and hex; each text style with its name and size.
Do not add any value that is not in the tables.
```
**Checklist:** all 23 colour variables present, names and hex match · all ten text styles present · Newsreader and Inter both load · no extra colours.

### T1.2 Foundation Board
**Depends on:** T1.1 · **Needs SDS:** no · **Attach:** section 3.4 (status vocabulary)

```text
TASK: Build one reference frame called "Foundation Board / 1440" on page 01 Foundations. Width 1440, height grows with content, white background, 48px margins, 48px gap between sections. Use only the file's variables and text styles. This frame becomes the visual reference for every later task, so follow the layout exactly.

HEADER: eyebrow "SDLC COMMAND CENTER / 2026" (ui-12, uppercase, success-text). Title "Every phase, in plain sight." (h1, 48). Line under it: "An editorial foundation for a project workspace. Quiet surfaces. Confident typography. Purposeful colour." (ui-16, secondary).

SECTION 01 "Colour & restraint" (heading h3 with number "01" before it): a row of 8 swatches, each 120x64, radius 8: Page, Section, Ink, Secondary, Border, Success, Warning, Danger, with name and hex below. Second row, smaller, titled "Accessible text and form colours": success-text, warning-text, danger-text, input border, and the three tints.

SECTION 02 "An editorial voice": left: "Newsreader" large (h1) and "Modules, thoughtfully organised." (h3), caption "Headings / 64 · 48 · 40 · 32 · 24". Right: "Inter keeps the details clear." (ui-24) and "Follow phases, approvals and risks at a glance." (ui-16), caption "UI / 24 · 20 · 16 · 14 · 12".

SECTION 03 "The working essentials": four buttons Primary, Secondary, Ghost, Danger (40px high). Below, one chip for each status in the attached table. Below, two inputs: text field with placeholder "Module name" and search field with icon and placeholder "Search modules...".

SECTION 04 "A clear path into the data": two module cards side by side and one dashed add tile. Card 1 default (section background). Card 2 hover (page background, 2px success border). Card content: title "Batch fetch" (title-24), chip "In progress" top right, description "Collects examination results for a batch." (ui-14), bottom left two figures "60%" (ui-24) with label "Progress" and "3 of 7" with label "Phases done" (ui-14 secondary), arrow icon bottom right. Add tile: dashed border, plus icon, "Add a module" (ui-16, 500), "Create a new workspace area." (ui-14).

SECTION 05 "Built for focus": one line: "8px spacing rhythm · 8px controls · 12px cards · 48px page margins · 1px borders · No decorative shadows".

SECTION 06 "A considered creation flow": left, a dialog 560 wide, radius 16, 1px border: title "Add module" (h3), close icon top right, line "Create a new workspace area for phases and deliverables." Fields: "Module name *" input (placeholder "e.g. Student lookup", helper "Use a short, clear name."); "Category" select (value "Operations") and "Owner" select (value "Assign later") side by side; "Description (optional)" textarea. Footer: "Fields marked * are required." then Ghost "Cancel" and Primary "Create module". Right, titled "Validation, without friction." (h3): label "Module name *", input with value "Batch fetch", danger border, error message under it "A module with this name already exists. Choose a different name." (danger-text, ui-14, with icon), then text "Name is required and must be unique in the project. Keep what the user typed if saving fails, and show the error beside the field." (ui-16).

DO NOT: add shadows, gradients, images, extra colours, extra sections, or any text not listed.
```
**Checklist:** looks like the reference (white page, serif headings, black primary button, green only as accent) · all statuses shown with icon and label · error field uses danger border plus text · no shadows · every colour and style is a variable. **Then export this frame as an image: you attach it to all later tasks.**

---

# STAGE 2 — Core components
Build each on page 02 Components as a component set with variants. Every task here uses only tokens from section 3. Attach the Foundation Board image to each.

### T2.1 Buttons
**Depends on:** T1.2 · **Needs SDS:** no

```text
TASK: Build the Button component set in a frame "Components / Buttons".
Variants: Type = Primary, Secondary, Ghost, Danger. Size = M (40px high, padding 16, text ui-16 weight 500) and S (32px high, padding 12, text ui-14 weight 500). State = Default, Hover, Focus, Disabled, Loading. Option: leading icon (Lucide, 20px or 16px). Also icon-only buttons 40x40 and 32x32 for Secondary and Ghost.
Colours: Primary = ink background, page text; hover ink-hover. Secondary = button-secondary background, ink text; hover button-secondary-hover. Ghost = no background, ink text; hover hover-colour background. Danger = danger background, page text; hover danger-hover. Disabled = hover-colour background, disabled-colour text (all types). Focus = the focus ring from the tokens. Loading = label replaced by a 16px spinner, same width.
Radius 8. Do not add shadows or other types.
```
**Checklist:** 4 types × 2 sizes × 5 states present · loading keeps its width · focus ring visible on Primary.

### T2.2 Chips and badges
**Depends on:** T1.2 · **Needs SDS:** no · **Attach:** section 3.4

```text
TASK: Build chip components in "Components / Chips".
All chips: 24px high, radius 999, horizontal padding 8, icon 16px plus 4px gap, text ui-12 weight 500.
1. Status chip: variants for Not started, In progress, In review, Blocked, Completed, Delayed, At risk, Not applicable, exactly as in the attached table (icon, label, text colour, background).
2. Severity chip: Low, Medium, High.
3. Visibility chip: Internal, Shared.
4. Role chip (neutral-tint background, secondary text): Platform Admin, Project Manager, Developer, Tester/QA, Designer, Client Approver, Client Viewer.
5. Coverage chip: Covered (success), Gap (danger), Not due yet (neutral), N/A (neutral).
6. Criterion type chip, outlined: Manual, Approval, Derived.
7. Count badge: 20px circle, number ui-12. Variants: alert (danger-tint background, danger-text) and neutral.
8. AI label: "AI", ink text, section background, 1px border, radius 6.
Show every variant on one sheet, labelled.
```
**Checklist:** every chip has an icon or a text label (status never colour only) · AI label is grey, not coloured.

### T2.3 Form controls
**Depends on:** T2.1 · **Needs SDS:** no

```text
TASK: Build form controls in "Components / Forms".
Common: label above (ui-16 weight 500, required marker "*"), helper text below (ui-14 secondary), error text below (ui-14 danger-text with an alert icon). Controls 40px high, radius 8, 1px border-input colour, text ui-16, placeholder secondary.
Components: Text input; Search input (Lucide search icon at left); Select (chevron at right); Textarea (96px minimum height); Checkbox (20px, radius 4); Radio (20px); Toggle (40x24); Date field (calendar icon at right); File drop zone (dashed border, upload icon, text "Drag a file here or browse", caption "PDF, DOCX, Markdown, image or ZIP. Up to 25 MB."); Segmented control with two options "Internal" and "Client-visible".
States for each: Default, Hover, Focus (ink ring), Filled, Error (danger border, error text), Disabled (disabled colour), Read-only.
```
**Checklist:** borders are the darker input colour · error shows border plus text plus icon · focus ring visible on every control.

### T2.4 Navigation components
**Depends on:** T2.2 · **Needs SDS:** no

```text
TASK: Build navigation components in "Components / Navigation".
1. Sidebar item: 40px high, radius 8, padding 12, text ui-16. States: Default (ink text), Hover (hover background), Selected (hover background plus an 8px success dot at the right), With alert badge (count badge before the dot), With status dot (dot colours: not started hollow, in progress ink, in review warning, blocked danger, completed success). Collapsed version: icon only, 40x40.
2. Sidebar group label: ui-12, uppercase, secondary, +0.04em letter spacing, 32px space above, 8 below.
3. Breadcrumb: items ui-16; earlier items secondary, last item ink; chevron separators.
4. Tab (underline): 48px high, ui-14 weight 500; selected = ink text with 2px ink underline; others secondary; optional count badge.
5. Phase stepper chip: height 72, padding 12, radius 12, 1px border. Content: row 1 status icon and phase number; row 2 phase name (ui-14 weight 500); row 3 percentage (ui-12 secondary). States: Default, Hover (section background), Selected (2px success border). Also an "Overview" chip of the same size with the Lucide layout-dashboard icon and no percentage.
6. Menu item: 40px high, icon optional, hover background.
Show a phase stepper row of 8 chips (Overview plus the seven phases: Planning, Analysis, Design, Development, Testing, Deployment, Maintenance).
```
**Checklist:** selected sidebar item has grey background plus green dot · stepper selected state uses green border, not a fill.

### T2.5 Progress components
**Depends on:** T2.2 · **Needs SDS:** no

```text
TASK: Build progress components in "Components / Progress".
1. Progress bar: 8px high, radius 999, track border-colour, fill ink; at 100% the fill is success. Variants: bar only; bar with percentage at the right (ui-14).
2. Progress ring: sizes 56 and 96, stroke 6 (56) and 8 (96), same colours, percentage in the centre (ui-16 weight 500).
3. Criteria counter: text "4 of 6 criteria met" (ui-14) above a progress bar.
4. Grid cell for a module-by-phase grid: 64x44, radius 8, 1px border, status icon (16px) and percentage (ui-12). Variants: one per status, plus Selected (2px success border) and Not started (no percentage, "–").
5. Mini phase bar: seven segments of 8px height in a row (gap 2), each coloured by status (not started = border colour, in progress = ink, in review = warning, blocked = danger, completed = success).
```
**Checklist:** nothing relies on colour alone in the grid cell (icon present) · ring text readable at 56.

### T2.6 Summary cards
**Depends on:** T2.2, T2.5 · **Needs SDS:** no

```text
TASK: Build summary cards in "Components / Cards".
1. Stat card: padding 24, radius 12, 1px border, page background. Label (ui-14 secondary), big number (ui-24), optional caption (ui-12 secondary). Variants: default, with icon top right, with bar.
2. Module card: padding 24, radius 12. Title (title-24), status chip top right, description (ui-14, 2 lines max), bottom row: two figures (value ui-24, label ui-14 secondary) and an arrow icon at the right. Variants: Default (section background, 1px border), Hover and Selected (page background, 2px success border).
3. Project card: like the module card but with the client name (ui-12 secondary) under the title, a progress bar with percentage, "10 modules" figure, a role chip, and optional Delayed or At risk chip. Same three states.
4. Add tile: same size as a module card, dashed border, plus icon, "Add a module" (ui-16 weight 500) and "Create a new workspace area." (ui-14 secondary). Variant text for projects: "Add a project" and "Start a new engagement."
No shadows. Cards never use colour fills other than section or page.
```
**Checklist:** card hover changes only background and border · add tile is dashed.

### T2.7 Work cards
**Depends on:** T2.6 · **Needs SDS:** no

```text
TASK: Build work item components in "Components / Work items".
1. Alert card: radius 12, 1px border, padding 16. Severity chip, title (ui-16 weight 500), affected item chips (ui-12), age text (ui-12 secondary), small "Internal" visibility chip. Variants: Open, Acknowledged, Snoozed, Resolved (resolved is muted).
2. Document card: thumbnail 96x72 (radius 8, section background, file-type icon in the centre), name (ui-16 weight 500), line "v3 · Approved" using a status chip, visibility chip, uploader and date (ui-12 secondary), kebab menu icon.
3. Approval card: header "Approval requested" or "Acknowledgment requested", what is approved (document name and version), requester and date, approver rows with decision chips, buttons area. Variants: Pending, Approved, Rejected (with comment text), Invalidated (warning tint banner at top: "Approval invalidated: the document was edited").
4. Activity row (event feed): 32px avatar, one sentence (ui-14), time (ui-12 secondary).
5. Milestone row: date block, title (ui-16), status chip, "Delayed" flag variant.
6. Deadline row: date, title, module name (ui-12 secondary).
```
**Checklist:** resolved alert looks muted but readable · invalidated approval has an icon and text, not only colour.

### T2.8 Comments and citations
**Depends on:** T2.3, T2.2 · **Needs SDS:** no

```text
TASK: Build collaboration components in "Components / Comments".
1. Comment: avatar 32, name (ui-14 weight 500), role chip, time (ui-12 secondary), body (ui-16), visibility chip, actions row (Reply, Edit, Resolve) in ui-14 Ghost style. Replies indented 40px with a 1px left border. Variants: Default, Edited, Resolved (muted), Deleted ("This comment was deleted.").
2. Mention highlight: "@name" in ink weight 500 on hover-colour background, radius 4.
3. Composer: textarea, the Internal / Client-visible segmented control, "@" mention button, Primary button "Post". Variant with mention list popover (4 people rows).
4. Citation chip (used by Copilot): radius 8, 1px border, icon for source type, short title (ui-12), max width 200 with ellipsis. States Default, Hover.
```
**Checklist:** visibility is visible on every comment and in the composer.

### T2.9 Tables and lists
**Depends on:** T2.2, T2.3 · **Needs SDS:** no

```text
TASK: Build table components in "Components / Tables".
Table: header row on section background, ui-12 uppercase secondary, 40px high; body rows 48px high, ui-14, 1px bottom border; row states Default, Hover (hover colour), Selected (2px success border on the row's left edge plus hover background), Focus (ink ring). Sortable header with arrow icon (states: none, ascending, descending). Cell types: text, key (tabular numbers), chip, avatar plus name, progress bar, date, icon button.
Toolbar above a table: search input, two filter selects, an optional toggle ("Gaps only"), primary button at the right, and a count text "6 requirements" (ui-14 secondary).
Footer: count text left, Secondary button "Load more" centre.
Empty row variant: centred icon, line "Nothing here yet." and a Secondary button.
```
**Checklist:** header on section background, rows separated by 1px lines, no zebra striping.

### T2.10 Overlays
**Depends on:** T2.1, T2.3 · **Needs SDS:** no

```text
TASK: Build overlay components in "Components / Overlays". No shadows; overlays sit on a scrim and have a 1px border.
1. Dialog: 560 wide and 720 wide variants, radius 16, padding 32, title (h3), close icon, body area, footer with buttons right-aligned. Variants: form, confirmation (title, text, Ghost + Primary), destructive confirmation (Danger button).
2. Slide-over panel: full height, 440 and 560 wide, 1px left border, header with title, close icon and optional expand icon, scrollable body, optional footer.
3. Popover and dropdown menu: radius 12, 1px border, padding 8, menu items 40px.
4. Tooltip: ink background, page text, ui-12, radius 6, max width 240.
5. Toast: 360 wide, radius 12, 1px border, page background, icon, one line of text, optional "Undo" Ghost button. Variants: Success, Error, Info.
6. Banner (full width of content): radius 12, padding 16, icon, text, optional action. Variants: Info (section background), Warning (warning tint), Danger (danger tint), Preview (section background with the AI label and text "Sample answers. AI is not connected yet.").
```
**Checklist:** no shadows anywhere · every banner has an icon.

### T2.11 Feedback states
**Depends on:** T2.1, T2.2 · **Needs SDS:** no

```text
TASK: Build state components in "Components / States".
1. Skeleton blocks on hover-colour: text line, title line, card, table row (no animation shown, just the static shape).
2. Empty state: 48px icon in a circle (section background), title (ui-20), one line (ui-14 secondary), optional Secondary button. Example text: "No test cases yet." and "Link tests to requirements to see coverage."
3. Error state: alert icon, "Something went wrong." line, "Try again" Secondary button, small text "Request ID: TBD".
4. Permission-denied: lock icon, "You don't have access to this.", "Ask a project manager if you need it.", Ghost button "Go back".
5. Offline or stale banner: "Showing saved data. Last updated 10 minutes ago." with Ghost button "Retry".
6. Conflict dialog: "Someone else changed this.", text "Reload to see their changes or review the differences.", buttons "Review differences" (Secondary) and "Reload" (Primary).
7. Archived banner: "This module is archived and read-only." with Ghost "Restore" (project managers only).
```
**Checklist:** permission-denied message names nothing about the hidden item.

### T2.12 People and files
**Depends on:** T2.2 · **Needs SDS:** no

```text
TASK: Build people and file components in "Components / People and files".
1. Avatar: circle, sizes 24, 32, 40, initials (ui-12 / ui-14 / ui-16 weight 500) on border-colour background, ink text. Variant "Former member" (dashed border).
2. Avatar group: up to 4 avatars overlapping by 8px plus a "+3" circle.
3. Member row: avatar 40, name (ui-16 weight 500), role chip, phase involvement text (ui-14 secondary).
4. File thumbnail variants (96x72): image, PDF, DOCX, Markdown, ZIP, Figma link, environment link (icons only, section background).
5. Upload row: file icon, file name, size, progress bar, cancel icon; variants Uploading, Failed (danger text, Retry), Done.
```
**Checklist:** every file type has a distinct icon plus label.

---

# STAGE 3 — App shell

### T3.1 Sidebar
**Depends on:** T2.4, T2.12 · **Needs SDS:** yes

```text
TASK: Build the sidebar as a component on page 03 Shell, frame "Sidebar / Project / 240x900". Width 240, page background, 1px right border, padding 24 horizontal.
Top: wordmark "SDLC Command Center" (title-24, success colour, may wrap to two lines) with caption "PROJECT WORKSPACE" (ui-12 uppercase secondary) below.
Project switcher: a bordered 56px button, radius 8: "Result Analysis Portal" (ui-14 weight 500), caption "Westbridge Institute of Technology" (ui-12 secondary), chevron.
Two rows with icons: "Project dashboard" (layout-dashboard) and "Project workspace" (folder).
Then three groups using the group-label and sidebar-item components, with the modules, status dots and alert badges from the Sample Data Sheet (module list, current status dots, alert badges). Selected row: "Batch fetch".
Bottom, pinned: rows "Document library" (files icon) and "Settings" (settings icon), a 1px divider, then the user block: avatar "AM", "Aarav Mehta" (ui-14 weight 500), "Platform Admin" (ui-12 secondary), chevron.
Make a second variant "Sidebar / Home" where the project switcher and the structure are replaced by one group label "PROJECTS" and four project rows (from the Sample Data Sheet), with "Home" (home icon) selected at the top.
Do not show the seven phases in the sidebar. Do not add items that are not listed.
```
**Checklist:** groups are Workspace, Operations, Administration with the 10 modules from the sheet · five alert badges shown · no phases in the sidebar · bottom block pinned.

### T3.2 Top bar
**Depends on:** T2.4, T2.1 · **Needs SDS:** yes

```text
TASK: Build the top bar on page 03 Shell, frame "Top bar / 1200x72" (the width of the area right of the sidebar). 72px high, page background, 1px bottom border, padding 48 horizontal.
Left: breadcrumb "Result Analysis Portal  ›  Operations  ›  Batch fetch".
Right, in a row with 16px gaps: text "Team view" (ui-14 secondary); a Ghost icon button for search; an alerts button (bell icon) with a count badge "5"; a Secondary button "Copilot" with an icon and the AI label; a notifications button (inbox icon) with a small success dot.
Variant "Client view": the text reads "Client view", and there is no alerts button and no notifications dot.
Variant "Home": breadcrumb "Home" only.
```
**Checklist:** the Copilot button carries the grey "AI" label, no purple · top bar is exactly 72px.

### T3.3 App shell frame
**Depends on:** T3.1, T3.2 · **Needs SDS:** yes

```text
TASK: Assemble the app shell as frame "S-shell / 1440" on page 03 Shell, 1440x900. Left: the Sidebar (Project variant). Top right: the Top bar. The workspace area below the top bar is empty with 48px margins and a thin guide outline labelled "Workspace" (use a dashed border, ui-12 secondary label). At the bottom of the workspace area, the footer line: "SDLC Command Center" on the left and "Concept · Sample data" on the right (ui-14 secondary).
Create the same frame with the Home variants of sidebar and top bar named "S-shell / Home / 1440".
Do not add content to the workspace.
```
**Checklist:** compare with reference pics 2 and 3 for proportions · all layers use auto layout · **after this task is checked, teammates may start screens**.

### T3.4 Responsive shell
**Depends on:** T3.3 · **Needs SDS:** yes

```text
TASK: Create two more shell frames: "S-shell / 1280" (1280x800) and "S-shell / 1024" (1024x768).
At 1280 the layout is the same as 1440, with a right area that can hold a 320 rail (draw it as a dashed outline labelled "Right rail"). At 1024 the sidebar is collapsed to 72px: wordmark replaced by a small "S" mark in Newsreader, only icons for the two top rows, group labels replaced by thin dividers, module rows shown as 40x40 icon-only items with the first letter of the module name inside a circle, status dots kept. Include a tooltip example on the selected item showing "Batch fetch".
```
**Checklist:** collapsed sidebar is 72px · tooltip shown.

---

# STAGE 4 — Dashboards and the module workspace
Every task attaches the Foundation Board image and uses the shell and components from Stages 2 and 3. All need the Sample Data Sheet (SDS). Frames go on page 04 Dashboards or 05 Module and Phase as stated.

### T4.1 Home dashboard (S00)
**Depends on:** T3.3 · **Needs SDS:** yes · **Page:** 04 Dashboards

```text
TASK: Design "S00 Home dashboard / 1440" using the "S-shell / Home" frame (Home sidebar and Home top bar).
Workspace, top to bottom:
1. Header: h1 "Home". Under it, ui-16 secondary: "Everything that needs attention, across your projects." At the right: Primary button "Add project" and below it ui-14 secondary text "4 projects · 38 modules".
2. Four stat cards in a row: "Approvals waiting" 3; "Open alerts" 7; "Due in 14 days" 5; "Modules blocked" 1.
3. Two columns (8 and 4 of 12). Left: a card "Needs attention" with five rows (icon, sentence, project name in ui-12 secondary, status or severity chip) using SDS table A7 "Home attention list"; under it a section "Your projects" with the four project cards from SDS A7 in two columns plus one dashed "Add a project" tile. Right: card "Upcoming deadlines" (4 deadline rows from SDS A4) and card "Recent activity" (4 activity rows from SDS A4).
Interactions (annotate only): clicking a project card opens the Project dashboard; clicking an attention row opens that item; "Add project" opens a dialog.
States: also create "S00 Home / empty" (empty state "No projects yet." and "Ask an administrator to add you to a project.") and "S00 Home / loading" (skeleton blocks).
DO NOT: show the seven phases, add widgets not listed, or add charts.
```
**Checklist:** stat numbers match the sheet · four project cards plus the add tile · sidebar is the Home variant.

### T4.2 Project dashboard: header, stats and grid (S06, part 1)
**Depends on:** T3.3, T2.5 · **Needs SDS:** yes · **Page:** 04 Dashboards

```text
TASK: Design the first half of "S06 Project dashboard / 1440" using the "S-shell / 1440" frame, with "Project dashboard" selected in the sidebar and the breadcrumb "Result Analysis Portal".
1. Header: h1 "Result Analysis Portal"; subtitle "Westbridge Institute of Technology · 10 modules · 3 categories"; right: Primary button "Add module" and ui-14 secondary "52% overall".
2. Four stat cards: "Overall progress" 52% (with progress bar); "Modules at risk" 2; "Approvals waiting" 2; "Open alerts" 5.
3. Left column (8 of 12): a card titled "Modules by phase" (ui-20). Inside, a grid: first column module names (ui-14); then seven columns with headers Plan, Analysis, Design, Dev, Test, Deploy, Maint (ui-12 uppercase). Rows grouped under three category labels (Workspace, Operations, Administration, ui-12 uppercase) using the ten modules and the cell values in SDS A3. Each cell is the grid-cell component. Below the grid, a legend with the status icons and labels.
Leave the right column (4 of 12) empty with a dashed outline labelled "Side column".
Interactions (annotate): clicking a cell opens that module's phase; clicking a module name opens the module overview.
```
**Checklist:** 10 rows × 7 cells with icon and percentage · numbers match SDS A3 · legend present.

### T4.3 Project dashboard: side column (S06, part 2)
**Depends on:** T4.2, T2.7 · **Needs SDS:** yes · **Page:** 04 Dashboards

```text
TASK: In frame "S06 Project dashboard / 1440" replace the dashed side column with three cards stacked with 24px gaps:
1. "Alerts" (ui-20) with a link "View all 5" at the right; the top three alerts from SDS A4 as compact alert rows (severity chip, title, module name), sorted High first.
2. "Upcoming deadlines": four deadline rows from SDS A4.
3. "Recent activity": five activity rows from SDS A4.
Then create "S06 Project dashboard / client view": same frame for a Client Viewer. Remove the Alerts card and the "Add module" button; the stat card "Open alerts" is removed and "Approvals waiting" stays; top bar variant "Client view". Keep everything else.
```
**Checklist:** client view contains no alert information · team view shows five alerts count in header stats.

### T4.4 Category dashboard (S08)
**Depends on:** T4.2 · **Needs SDS:** yes · **Page:** 04 Dashboards

```text
TASK: Design "S08 Category dashboard / 1440" on the shell. Breadcrumb "Result Analysis Portal › Operations". Header: h1 "Operations"; subtitle "5 modules · 1 blocked · 1 delayed".
Main card "Modules" with a table (table components): columns Module, Status (status chip), Progress (progress bar with %), Phases (mini phase bar), Owner (avatar plus name), Next deadline, Alerts (count badge). Five rows for the Operations modules from SDS A2 and A3.
Under it two cards side by side: "Blocked and delayed" (Student database blocked; Intelligence delayed, with a one-line reason each) and "Upcoming deadlines" (from SDS A4, only Operations modules).
In the sidebar the group label "OPERATIONS" is shown as the active group label (ink text, no selected row).
```
**Checklist:** table has mini phase bars · "Blocked and delayed" has exactly the two modules.

### T4.5 Module overview: header and phase stepper (S09, part 1)
**Depends on:** T3.3, T2.4 · **Needs SDS:** yes · **Page:** 05 Module and Phase

```text
TASK: Design the top of "S09 Module overview / 1440" on the shell, with "Batch fetch" selected in the sidebar and breadcrumb "Result Analysis Portal › Operations › Batch fetch".
Header: h2 "Batch fetch"; ui-16 secondary description "Collects examination results for a batch and stores them for analysis."; a meta row (ui-14): category "Operations", owner avatar and "Rohan Das", "Planned end Dec 29", chip "Iteration 1". At the right: a progress ring (56) showing 60%, status chip "In progress", Secondary button "Edit module" and a kebab icon button.
Under it the phase stepper: the Overview chip (selected) and seven phase chips with the statuses and percentages in SDS A5: Planning Completed 100%, Analysis Completed 100%, Design Completed 100%, Development In progress 62%, Testing Not started, Deployment Not started, Maintenance Not started ("Not live").
Leave the body empty with a dashed outline labelled "Body".
DO NOT: put the phases in the sidebar.
```
**Checklist:** the ring says 60% · eight stepper chips, Overview selected.

### T4.6 Module overview: main column (S09, part 2)
**Depends on:** T4.5, T2.7 · **Needs SDS:** yes · **Page:** 05 Module and Phase

```text
TASK: In "S09 Module overview / 1440" fill the left column (8 of 12) with four cards, 24px gaps:
1. "Needs attention": three rows from SDS A5 (an alert, an overdue activity, a note about no approvals waiting), each with an icon, sentence and chip.
2. "Phase progress": seven rows, each with status icon, phase name, status chip, progress bar with %, and "Planned Dec 1 – Dec 18" style dates from SDS A5.
3. "Pending activities": five rows from SDS A5 with assignee avatar, due date and status chip; the overdue one has a danger-text due date plus a clock icon.
4. "Milestones and deadlines": four milestone rows from SDS A5.
Each card has a ui-20 heading and, where useful, a Ghost "View all" link at the right.
```
**Checklist:** exactly four cards, content matches SDS A5.

### T4.7 Module overview: side column and assembly (S09, part 3)
**Depends on:** T4.6 · **Needs SDS:** yes · **Page:** 05 Module and Phase

```text
TASK: In "S09 Module overview / 1440" fill the right column (4 of 12) with five cards, 24px gaps:
1. "Summary": key-value rows (ui-14): Category, Owner, Planned start, Planned end, Iteration, Visibility.
2. "Members": five member rows from SDS A5.
3. "Dependencies": two groups, "Depends on" and "Required by", each module as a row with a status chip.
4. "Documents": three compact document cards from SDS A5.
5. "Recent activity": five activity rows.
Then create the variants: "S09 Module overview / client view" (hide Needs attention alerts, Summary visibility row, internal documents, Members limited to people the client can see; top bar Client view), "S09 Module overview / loading" (skeleton blocks per card), "S09 Module overview / archived" (archived banner on top, buttons disabled).
```
**Checklist:** client variant shows no internal items · loading variant shows skeletons per card.

### T4.8 Phase workspace shell (S10 pattern)
**Depends on:** T4.5, T2.10 · **Needs SDS:** yes · **Page:** 05 Module and Phase

```text
TASK: Design "S10 Phase workspace shell / 1440" for module "Master data", phase Analysis.
Top: compact module header (h3 "Master data", status chip "In progress", ring 56 "28%"), then the phase stepper with Analysis selected.
Phase header (card, section background): left: title "Analysis (Requirements Gathering)" (ui-20), status chip "In progress", a progress bar with the text "4 of 6 criteria met", then a meta row (ui-14): owner "Meera Iyer", "Planned Nov 10 – Dec 12". Right: one action button.
Tab bar (underline tabs): Overview, Stakeholder inputs, Requirements register, SRS, Activities, Exit criteria, Discussion, Approvals, History. Selected: Overview.
Body (8 of 12) empty dashed outline "Tab content"; right rail 320: cards "Members" (3 rows), "Dependencies" (1 row), "Key dates" (3 rows), "Alerts" (empty text "No open alerts for this phase.").
Create variants of the phase header's action button: Not started = Primary "Start phase"; In progress = Primary "Request approval" disabled with tooltip "Complete all required criteria first"; In review = Secondary "Withdraw request"; Completed = Secondary "Reopen phase".
Create banner variants above the tab bar: none; Pending ("Awaiting approval from Prof. Anil Kulkarni. Requested Dec 6."); Invalidated (warning: "Approval invalidated. The SRS was edited after approval. Review and request approval again.").
```
**Checklist:** 9 tabs · four button variants · both banner variants carry icon and text.

### T4.9 Project workspace (S07)
**Depends on:** T3.3 · **Needs SDS:** yes · **Page:** 04 Dashboards

```text
TASK: Design "S07 Project workspace / 1440" on the shell, "Project workspace" selected in the sidebar. Header h1 "Project workspace"; subtitle "Shared across all modules."
Cards: "Project planning" (status chip "Completed", criteria counter "7 of 7 criteria met", Secondary button "Open planning"); "Shared documents" with four document cards: "Feasibility report" v2 Approved, "Master SRS" v3 Approved, "System architecture" v1 Approved, "Budget sheet" v1 Draft with the Internal chip; "Releases" list: "v0.9 · Staging · Completed", "v1.0 · Production · Planned Dec 29".
Client variant: hide the Budget sheet and the Internal chip.
```
**Checklist:** budget visible only in the team view.

---

# STAGE 5 — The Analysis phase in full detail
This stage designs one phase completely. It sets the pattern for all other phases. Module: **Master data**, phase: **Analysis**. Frames go on page 05 Module and Phase, each built on "S10 Phase workspace shell / 1440" with the named tab selected. All need the SDS (A6).

### 5.0 Tab layout recipes (reference, not a prompt)

| ID | Recipe | Layout |
|---|---|---|
| P-OV | Overview tab | Four stat cards (progress, criteria met, activities done, planned end); card "Objectives"; card "Needs attention"; card "Key deliverables" |
| P-REG | Register | Toolbar, table, row click opens a 560 slide-over, footer with count and "Load more" |
| P-DOC | Document | Left list of document cards (4 cols), right viewer pane (8 cols) with version list and actions |
| P-GAL | Gallery | Three-column grid of thumbnails with type chip and version |
| P-CHK | Checklist | Rows with checkbox or lock icon, title, type chip, who and when |
| P-ACT | Activities | Table with inline "Add activity" row at the top |
| P-THR | Discussion | Thread list and composer at the bottom |
| P-APP | Approvals | Current approval card, then history list |
| P-HIS | History | Vertical timeline grouped by day |
| P-FRM | Structured sections | Stacked cards, each with a heading and labelled fields or text blocks |
| P-ENV | Environments | Cards per environment with URL, status and a preview area |
| P-MTX | Matrix | Rows of requirements, columns of counts, with coverage chips |
| P-TLN | Timeline list | Rows with date, title, status chip |

### T5.1 Overview tab (P-OV)
**Depends on:** T4.8 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / Overview / 1440". Tab Overview selected. Body: four stat cards ("Progress" 70%, "Criteria met" 4 of 6, "Activities done" 3 of 5, "Planned end" Dec 12); card "Objectives" with three bullet lines from SDS A6; card "Needs attention" with two rows from SDS A6; card "Key deliverables" with two document cards (SRS draft v2, Stakeholder notes).
```

### T5.2 Stakeholder inputs
**Depends on:** T4.8 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / Stakeholder inputs / 1440". Toolbar with search and Primary "Add input". A list of three input cards from SDS A6 (title, date, who attended as an avatar group, a two-line summary, visibility chip Internal or Shared, linked requirements as small key chips). Footer count "3 inputs".
```

### T5.3 Requirements register (P-REG)
**Depends on:** T4.8, T2.9 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / Requirements register / 1440". Toolbar: search "Search requirements...", select "All priorities", select "All statuses", toggle "Gaps only", Primary "Add requirement", count "6 requirements". Table columns: Key (REQ-01), Title, Priority, Status (Draft, In review, Approved), Acceptance criteria (Yes or No with icon), Source, Linked design, Linked tests, Coverage. Six rows from SDS A6. Linked design and tests show "–" and Coverage shows the chip "Not due yet".
Also create "S10 Analysis / Requirement detail / 1440": same frame with row REQ-03 selected and a 560 slide-over open: title "REQ-03", status chips, description, acceptance criteria (empty with a warning "No acceptance criteria yet"), tabs inside: Details, Links, Versions, Comments; footer buttons "Save" and "Cancel".
```

### T5.4 SRS (P-DOC)
**Depends on:** T4.8, T2.7 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / SRS / 1440". Left (4 cols): document cards "SRS — Master data" v2 In progress with Internal chip, "Use cases" v1. Right (8 cols): viewer pane for the first document: header with name, version chip "v2", status chip, buttons "Download", "Upload new version" (Secondary), "Request approval" (Primary, disabled with tooltip "Complete all required criteria first"). A preview area showing a page-like document with a small label "Preview (approximate)" and a sample heading and paragraphs of grey lines. Under it a "Versions" list: v2 (Dec 4, Meera Iyer, "Added import requirements"), v1 (Nov 20, Meera Iyer, "First draft"), each with Open and Download actions.
Create a variant "S10 Analysis / SRS / approved" where v2 is Approved and a variant "S10 Analysis / SRS / invalidated" with the warning banner and the status "In review".
```

### T5.5 Activities (P-ACT)
**Depends on:** T4.8, T2.9 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / Activities / 1440". Table with an inline row at the top: input "Add an activity..." and Primary button "Add". Columns: Activity, Assignee (avatar + name), Due date, Status (chip: Not started, In progress, Blocked, Done), Checklist ("2 of 4"). Five rows from SDS A6. One row is overdue (danger-text date with clock icon). Include one expanded row showing a checklist of four items with checkboxes.
```

### T5.6 Exit criteria (P-CHK)
**Depends on:** T4.8, T2.2 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / Exit criteria / 1440". Header line "4 of 6 criteria met" with a progress bar, and buttons "Add criterion" (Secondary) and a note that only project managers can edit. Six rows from SDS A6 (title, type chip Manual or Approval, "Required" tag, who met it and when, or "Not met"). Manual rows have a checkbox; approval rows show a lock icon with the text "Met automatically when approved". Include one row with an "Override" Ghost button and, in a second variant, the override dialog (reason required).
```

### T5.7 Discussion (P-THR)
**Depends on:** T4.8, T2.8 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / Discussion / 1440". Filter segmented control "All / Internal / Client-visible". Three threads from SDS A6 using the comment component (one with two replies, one resolved, one client-visible with a visibility chip). Composer at the bottom with the Internal / Client-visible control and Primary "Post". A second variant shows the mention list open.
```

### T5.8 Approvals (P-APP)
**Depends on:** T4.8, T2.7 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / Approvals / 1440", three variants named "/ default", "/ pending", "/ invalidated".
Default: empty current-approval area "No approval requested yet." with Primary "Request approval" (disabled with tooltip). Below, a "History" section with the text "No decisions yet."
Pending (as seen by the approver): approval card "Approval requested: SRS v2" with requester, date, approver row for Prof. Anil Kulkarni with chip "Pending", and buttons "Approve" (Primary) and "Reject" (Secondary). Add a dialog frame "S10 Analysis / Reject dialog" with a required comment field and buttons "Cancel" and "Reject".
Invalidated: approval card with the invalidated banner and a history row "Approval invalidated: SRS edited (v2 to v3), Dec 6, reason recorded".
```

### T5.9 History (P-HIS)
**Depends on:** T4.8, T2.7 · **Needs SDS:** yes

```text
TASK: Frame "S10 Analysis / History / 1440". Vertical timeline grouped by day ("Dec 8", "Dec 7", "Dec 4", "Dec 3", earlier days). Each event: avatar, one sentence, time, and a small visibility chip. Eight events from SDS A6. A filter select "All events" at the top right.
```
**Stage 5 checklist (all tasks):** same shell and header on every frame · all content from the sheet · no new components invented · tabs match the nine names · client-visible and internal always labelled.

---

# STAGE 6 — The other six phases (by recipe)
Use one prompt template per tab. Paste the Global Context Block, Foundation Board image, SDS, then this template with the row from the table filled in. Each frame goes on page 05 Module and Phase, named "S{phase number} {Phase} / {Tab} / 1440".

### T6.0 Template

```text
TASK: Design the tab "{TAB}" of the "{PHASE}" phase for module "{MODULE}".
Start from "S10 Phase workspace shell / 1440" with the {PHASE} phase selected in the stepper and the tabs listed in the row below, "{TAB}" selected. Use layout recipe {RECIPE} exactly as in section 5.0 and the same components as the Analysis tabs. Fill it with the columns/fields and sample rows given. Use no other content. Keep chips, dates and avatars consistent with the Sample Data Sheet.
COLUMNS / FIELDS: {COLUMNS}
SAMPLE ROWS: {ROWS}
```

### T6.1 Tab map
Phase tab sets (in order). **Planning** (module Batch fetch): Overview, Scope and goals, Timeline and milestones, Budget, Feasibility, Resources, Activities, Exit criteria, Deliverables, Discussion, Approvals, History. **Design** (module Exports): Overview, Design gallery, Architecture and data design, Design elements and traceability, Activities, Exit criteria, Discussion, Approvals, History. **Development** (module Batch fetch): Overview, Implementation, Code and builds, Dev environment, Activities, Exit criteria, Discussion, History. **Testing** (module Data browser): Overview, Test plan and cases, Test runs and reports, Defects, Coverage matrix, UAT, Activities, Exit criteria, Discussion, Approvals, History. **Deployment** (module Dashboard): Overview, Releases, Deployment checklist, Environments, Release notes, Exit criteria, Discussion, Approvals, History. **Maintenance** (module Dashboard): Overview, Incidents, Change requests, Monitoring and health, Release history, Discussion, History.
Tabs named Overview, Activities, Exit criteria, Discussion, Approvals, History reuse tasks T5.1 and T5.5 to T5.9 with that phase's own data (recipes P-OV, P-ACT, P-CHK, P-THR, P-APP, P-HIS).

| Phase | Tab | Recipe | Columns / fields | Sample rows |
|---|---|---|---|---|
| Planning | Scope and goals | P-FRM | Cards: Scope statement; Goals and success criteria; Assumptions and constraints | "In scope: fetching results by batch and storing them." / "Goal: a faculty member gets a batch in under 5 minutes." / "Assumes the university results site stays reachable." |
| Planning | Timeline and milestones | P-TLN | Date, Milestone, Status | Oct 30 Planning complete (Completed); Dec 18 Development complete (In progress); Dec 19 Testing starts (Not started); Dec 24 UAT sign-off; Dec 29 Release v1.0 |
| Planning | Budget (Internal) | P-FRM | Banner "Internal only. Hidden from client users."; fields Estimated effort, Contingency, Notes | 120 person-hours; 15%; "Review after Testing." |
| Planning | Feasibility | P-DOC | Document list and viewer | "Feasibility report" v2 Approved |
| Planning | Resources | P-FRM | Member rows with allocation | Rohan Das 60%; Kavya Rao 20%; Sana Khan 30% |
| Planning | Deliverables | P-DOC | Document list | Project plan v1; Scope statement v1 |
| Design | Design gallery | P-GAL | Thumbnail, name, type chip, version, status | "Export screen" Figma link v2; "Export dialog" image v3; "Data flow" image v1; "Layout spec" PDF v1 |
| Design | Architecture and data design | P-DOC | Document list and viewer | "Design document" v2 In review with invalidation banner; "ER diagram" image v1 |
| Design | Design elements and traceability | P-REG | Key, Title, Satisfies, Implemented by, Status | DES-01 Export dialog / REQ-42 / – / Approved; DES-02 File format picker / REQ-43 / – / Approved; DES-03 Download history / REQ-45 / – / In review |
| Development | Implementation | P-REG | Key, Item, Design, Owner, Status | IMP-01 Fetch by USN range / DES-01 / Rohan Das / Completed; IMP-02 Retry failed fetches / DES-02 / Rohan Das / In progress; IMP-03 Fetch history log / DES-03 / Rohan Das / Not started |
| Development | Code and builds | P-REG | Reference, Type, Title, Status, Updated; label "Sample data until integrations are connected" | PR #14 Pull request "Add retry logic" Open, idle 6 days; Build #212 Build "main" Failing, 3 runs |
| Development | Dev environment | P-ENV | Card with URL, last checked, embeddable status, preview area | "Development" https://dev.example.test, checked 10 min ago; preview area with the fallback message "This site does not allow embedding. Open in new tab." |
| Testing | Test plan and cases | P-REG | Key, Title, Requirement, Last result, Owner | TC-01 Open the department list / REQ-11 / Passed / Sana Khan; TC-02 Filter by status / REQ-12 / Passed; TC-03 Search by USN / REQ-13 / Failed |
| Testing | Test runs and reports | P-DOC | Run list and report viewer | "Test run 3, Dec 5: 24 passed, 2 failed"; "Test report" PDF v1 |
| Testing | Defects (Internal) | P-REG | Key, Title, Severity, Status, Linked test; Internal banner | DEF-04 Search ignores lowercase USN / High / Open / TC-03; DEF-05 Filter resets on reload / Low / Fixed / TC-02 |
| Testing | Coverage matrix | P-MTX | Requirement, Test cases, Passed, Failed, Coverage chip | REQ-11 / 2 / 2 / 0 / Covered; REQ-12 / 1 / 1 / 0 / Covered; REQ-13 / 1 / 0 / 1 / Covered; REQ-14 / 0 / – / – / Gap; REQ-15 / 0 / – / – / Gap |
| Testing | UAT | P-APP | Approval card "UAT sign-off requested" plus scenario checklist | Approver Prof. Anil Kulkarni Pending; scenarios "Browse departments", "Search a student", "Export a batch" |
| Deployment | Releases | P-REG | Version, Date, Environment, Status | v0.8 / Dec 1 / Production / Completed; v0.7 / Nov 20 / Staging / Completed |
| Deployment | Deployment checklist | P-CHK | Items with checkbox | Staging verified; Rollback plan documented; Release notes published; Production release recorded |
| Deployment | Environments | P-ENV | Three cards: Development, Staging, Production | Staging https://staging.example.test; Production https://app.example.test; one preview area with a working page placeholder |
| Deployment | Release notes | P-DOC | Document list and viewer | "Release notes v0.8" Approved |
| Maintenance | Incidents | P-REG | Key, Title, Severity, Status, Reported | INC-01 Chart not loading in Safari / High / Open / Dec 6; INC-02 Slow load on large batches / Medium / Resolved / Nov 28 |
| Maintenance | Change requests | P-REG | Key, Title, Status, Requested by, Action | CR-01 Add a semester filter / Approved / Neha Joshi / Primary button "Start new iteration"; CR-02 Show trend line / Proposed / Meera Iyer |
| Maintenance | Monitoring and health | P-FRM | Stat cards plus link list | "Uptime, 30 days" 99.2%; "Open incidents" 1; link rows "Monitoring dashboard (external link)" |
| Maintenance | Release history | P-REG | As Releases | v0.8, v0.7 |

**Checklist for each Stage 6 frame:** recipe layout identical to the Analysis equivalent · content only from the row · internal banner present where marked.

---

# STAGE 7 — Global screens and overlays
Frames go on page 06 Global screens. All need the SDS.

### T7.1 Alerts (S19) and alert detail
**Depends on:** T4.3, T2.7 · **Needs SDS:** yes

```text
TASK: Design "S19 Alerts / 1440" on the shell, breadcrumb "Result Analysis Portal › Alerts". Header h1 "Alerts"; subtitle "Problems found by the project rules." Filter bar: search, selects "All severities", "All statuses", "All modules", "All rules", toggle "Assigned to me", count "5 alerts". Below, five alert cards from SDS A4, High first.
Then "S19 Alert detail / 1440": same screen with a 560 slide-over for the first alert. Slide-over content: severity chip, title "Exports: SRS edited after design was approved"; "What happened" "SRS v3 for Exports was edited on Dec 6, after the design was approved on Dec 1."; "Affected items" chips "SRS v3", "Design document v2", "DES-01"; "Why it matters" "The approved design may no longer match the requirements."; "Recommended next step" "Review the changes and request design approval again."; "First detected Dec 6 · Last checked 10 minutes ago"; a grey card with the AI label and the text "AI explanation coming soon"; buttons Acknowledge, Snooze, Assign, Resolve (Secondary) and "Share with client" (Ghost); a comments area.
Also "S19 Alerts / client view": a client sees only one shared alert, with redacted text "A delay may affect the Exports design review." and no internal item names; top bar Client view.
```
**Checklist:** five cards, severity icons plus labels · AI slot is grey with the AI label · client alert shows no internal names.

### T7.2 Document Library (S20)
**Depends on:** T3.3, T2.9, T2.7 · **Needs SDS:** yes

```text
TASK: Design "S20 Document Library / 1440". Header h1 "Document library"; subtitle "Every document in this project." Toolbar: search, selects "All types", "All phases", "All modules", "All statuses", "All origins", Primary "Upload". Table columns: Name (thumbnail 40x30 and name), Type, Module, Phase, Version, Status (chip), Visibility (chip), Updated. Six rows: "SRS — Batch fetch" v3 Approved Shared; "Design document" (Batch fetch) v2 Approved Shared; "Fetch flow" image v1 Internal; "Master SRS" (project) v3 Approved Shared; "Budget sheet" (project) v1 Draft Internal; "Test report" (Data browser) v1 In review Internal. Footer "6 documents" and "Load more".
Variant "S20 Document Library / client view": Internal documents removed (3 rows), no Upload button, no Visibility column.
```

### T7.3 Document viewer and compare (S18)
**Depends on:** T2.10, T2.7 · **Needs SDS:** yes

```text
TASK: Design two full-width viewer frames.
"S18 Viewer / Image compare / 1440": header with file name "Export dialog", version chips "v2" and "v3", buttons "Download" and "Close". Body: an image area with a vertical slider handle comparing v2 (left) and v3 (right), labels "v2" and "v3" at the bottom corners; underneath, a version list. Add the label "Compare is a later feature" in ui-12 secondary.
"S18 Viewer / Text diff / 1440": two columns "v2" and "v3" of "Release notes" text with removed lines in danger tint and added lines in success tint, each also marked with a "−" or "+" in front (not colour alone), plus "Previous change" and "Next change" buttons.
```

### T7.4 Copilot slide-over (S21)
**Depends on:** T2.8, T2.10 · **Needs SDS:** yes

```text
TASK: Design "S21 Copilot / 1440": the Module overview (S09 body, dimmed by the scrim) with a 440 slide-over open from the right.
Slide-over: header "Copilot" with the AI label, a history icon button and a close icon. A scope chip "This module: Batch fetch" with a dropdown to widen to "This project". The Preview banner from the banner component ("Sample answers. AI is not connected yet."). Conversation: user message "Which requirements have no tests?"; assistant answer "Two requirements in Batch fetch have no linked test case: REQ-23 Show fetch progress and REQ-24 Keep a fetch history. Testing starts on Dec 19." followed by three citation chips (REQ-23, REQ-24, Test plan) and ui-12 secondary text "Based on project data up to now." Under it, three prompt chips: "What is blocking deployment?", "What changed after design approval?", "What did stakeholders say about uploads?". Input at the bottom with placeholder "Ask about this module..." and a send icon button.
Create variants: "off" (title "Copilot is coming soon.", one line of description, no input) and "error" (message "Copilot took too long to answer. Try again.", Secondary "Try again").
DO NOT: use purple, sparkle icons or chat-bubble illustrations.
```
**Checklist:** Preview banner visible · AI label grey · citation chips present.

### T7.5 Generate document dialog (S24)
**Depends on:** T2.10, T2.3 · **Needs SDS:** yes

```text
TASK: Design "S24 Generate document / 1440" (dialog 560 over a dimmed Testing tab). Title "Generate document". Fields: select "Document type" (value "Test plan"), select "Template" ("Test plan (standard)"). Section "Data used" with four checked rows: "6 requirements", "12 test cases", "Exit criteria for Testing", "Planned dates". Radio group "How to write it": "Fill from project data" (selected) and "Draft with AI" (disabled, with the AI label and "Coming soon"). Note: "The result is saved as a draft. You can edit it before requesting review." Footer: Ghost "Cancel", Primary "Generate".
Variants: "progress" (spinner, "Generating your draft...", Cancel only) and "done" (toast "Draft created. Open it to review." with Ghost "Open").
```

### T7.6 Notifications (S22)
**Depends on:** T2.10, T2.7 · **Needs SDS:** yes

```text
TASK: Design "S22 Notifications popover / 1440" (popover 400 wide under the bell, over a dimmed page) and "S22 Notifications page / 1440". Popover: header "Notifications" with Ghost "Mark all read"; six items, unread ones with an 8px success dot: "Approval requested: UAT sign-off for Data browser", "Rohan Das mentioned you in Batch fetch", "Alert: Student database has been blocked for 5 days", "Activity due tomorrow: Update design notes", "Meera Iyer replied to your comment", "Invitation accepted by Neha Joshi". Footer link "View all". Page: h1 "Notifications", segmented tabs "All / Unread / Mentions", the same items grouped by day.
```

### T7.7 Search (S23)
**Depends on:** T2.10, T2.3 · **Needs SDS:** yes

```text
TASK: Design "S23 Search / 1440": a dialog 720 wide near the top over a dimmed page. Search input with the text "retry" and a keyboard hint "/ to open". Results grouped with group labels: "Requirements": "REQ-22 Retry failed fetches automatically" with "Batch fetch"; "Activities": "Add retry logic for failed fetches" with "Batch fetch"; "Documents": "Design document v2" with "Batch fetch". Footer text "Results include only items you can access."
Variants: "empty" (no query; recent searches "Batch fetch", "REQ-22") and "no results" ("No results for “retry2”.").
```

---

# STAGE 8 — Sign-in and administration
Frames go on page 07 Auth and Admin.

### T8.1 Login (S01)
**Depends on:** T2.3, T2.1 · **Needs SDS:** no

```text
TASK: Design "S01 Login / 1440". Two halves. Left half (page background): wordmark "SDLC Command Center" at the top left (title-24, success), then centred vertically the display text "Every phase, in plain sight." (display 64) and under it "Follow progress, approvals and risks across every phase of your project." (ui-16 secondary). Right half (section background): a card 440 wide, radius 16, 1px border: h3 "Sign in"; two Secondary buttons "Continue with Google" and "Continue with Microsoft" (text only, no logos); a divider with "or"; inputs "Email" and "Password"; Ghost link "Forgot password?"; full-width Primary "Sign in"; ui-12 secondary "Access is by invitation only."
Variants: "error" (danger banner "We couldn't sign you in. Check your email and password.") and "loading" (Primary shows the spinner).
```

### T8.2 Accept invitation (S02)
**Depends on:** T8.1 · **Needs SDS:** yes

```text
TASK: Design "S02 Accept invitation / 1440" using the login layout. Card title "You've been invited." Key-value rows: Project "Result Analysis Portal", Role "Client Approver" (role chip), Invited by "Meera Iyer", Expires "Dec 15". Below: the same three sign-in choices as the login card. Variants: "expired" ("This invitation has expired. Ask Meera Iyer to send a new one.") and "wrong email" ("This invitation was sent to a different email address. Sign in with that address.").
```

### T8.3 Clients (S03) and client dashboard (S04)
**Depends on:** T4.1, T2.9 · **Needs SDS:** yes

```text
TASK: Design "S03 Client list / 1440": shell with the Home sidebar. h1 "Clients", subtitle "Every client the platform manages.", Primary "Add client". A table: Client, Projects, Modules, Open alerts, Updated. Rows: "Westbridge Institute of Technology" 2 projects, 19 modules, 5 alerts; "Northfield College" 2 projects, 19 modules, 2 alerts.
Design "S04 Client dashboard / 1440": h1 "Westbridge Institute of Technology". Four stat cards: "Projects" 2, "Approvals waiting" 2, "Open alerts" 5, "Due in 14 days" 4. Two project cards (Result Analysis Portal, Faculty Workload Planner) plus the dashed "Add a project" tile, and a card "Upcoming deadlines" with four rows from SDS A4.
```

### T8.4 Members and invitations (S25)
**Depends on:** T2.9, T2.10 · **Needs SDS:** yes

```text
TASK: Design "S25 Members / 1440" for the project. h1 "Members", Primary "Invite member". Tabs "Members" and "Invitations". Members table: Name (avatar), Email, Role (role chip), Module access ("All modules" or "Restricted: 2 modules"), Status ("Active" or "Invited"), kebab menu. Seven rows with the people in SDS A1; Neha Joshi has "Restricted: 2 modules". Invitations tab: Email, Role, Invited by, Expires, Status (Pending, Expired), actions "Resend" and "Revoke". Add the dialog "S25 Invite member": email input, role select, radio "All modules" / "Only some modules" (with a module multi-select), note "The invitation expires in 7 days.", buttons Cancel and "Send invitation".
```

### T8.5 Templates (S26)
**Depends on:** T2.9 · **Needs SDS:** yes

```text
TASK: Design "S26 Templates / 1440". h1 "Templates". Tabs: "Structure templates", "Document templates", "Exit criteria defaults". Structure templates tab: two cards "Web application: 3 categories, 10 modules" and "Mobile app: 4 categories, 12 modules" with Secondary "Use for new project", plus a dashed add tile "Save current structure as template". Document templates tab: table Name, Version, Used for, Updated; rows Feasibility report, SRS, Design summary, Test plan, Release notes. Exit criteria defaults tab: seven accordion rows (one per phase); Analysis expanded showing its six default criteria from SDS A6 with "Required" tags.
```

### T8.6 Audit log (S27)
**Depends on:** T2.9, T2.10 · **Needs SDS:** yes

```text
TASK: Design "S27 Audit log / 1440". h1 "Audit log"; subtitle "Who changed what, and when." Filters: date range, user, project, action. Table columns: Time, Actor, Action, Item, Project. Rows: "Dec 6, 14:10 · Meera Iyer · Edited SRS v3 · Exports SRS"; "Dec 6, 14:10 · System · Approval invalidated · Exports design"; "Dec 5, 10:32 · Aarav Mehta · Changed role · Neha Joshi"; "Dec 4, 16:05 · Meera Iyer · Shared with client · Design document v2"; "Dec 3, 09:12 · Meera Iyer · Changed exit criteria · Master data". Row "Approval invalidated" selected, with a 560 slide-over showing "Reason: SRS edited", a Before and After comparison of the status ("Approved" and "In review"), request ID "TBD", and the note "Entries cannot be edited or deleted."
```

### T8.7 Settings (S28) and error pages (S29)
**Depends on:** T2.3, T2.11 · **Needs SDS:** yes

```text
TASK: Design "S28 Settings / 1440": h1 "Settings"; cards "Profile" (name input "Aarav Mehta", email read-only, select "Time zone"), "Notifications" (toggle rows: Approvals, Mentions, Assigned activities, Alerts, Replies), "Account" (Secondary "Sign out").
Design four full-page frames "S29 Error / 403", "/ 404", "/ 500", "/ offline" centred on the page background with the wordmark, a title (h3), one line, and a Primary or Secondary button. Texts: "You don't have access to this." · "We can't find that page." · "Something went wrong." · "You're offline."
```

---

# STAGE 9 — States and variants
Frames go on page 08 States.

### T9.1 State patterns
**Depends on:** T2.11, T2.9 · **Needs SDS:** no

```text
TASK: Design one frame "States / Patterns / 1440". A grid of eight panels, each 520 wide, labelled with the state name (ui-12 uppercase). Every panel shows the same "Requirements" table card in a different state: Loading (skeleton rows), Empty ("No requirements yet." with a Secondary "Add requirement"), Error (error state), Permission denied, Offline or stale (banner on top), Read-only (disabled buttons with a tooltip "Only project managers can edit"), Conflict (dialog "Someone else changed this."), Success (toast "Requirement saved.").
Use the existing state components only.
```

### T9.2 Client-view variants
**Depends on:** T4.7, T7.1, T7.2, T5.9 · **Needs SDS:** yes

| Screen | Remove or change for Client Viewer or Approver |
|---|---|
| Home | Hide "Open alerts" stat and "Add project" button; project cards show no alert or role flags other than At risk |
| Project dashboard (S06) | Done in T4.3 |
| Module overview (S09) | Done in T4.7 |
| Phase workspace (Analysis) | Hide Activities tab internal rows, Budget, Defects, internal comments; Discussion shows client-visible only; approver sees "Approve" and "Reject" |
| Alerts | Done in T7.1 |
| Library | Done in T7.2 |

```text
TASK: Create the missing client-view frames: "S00 Home / client view / 1440" and "S10 Analysis / Requirements register / client view / 1440" and "S10 Analysis / Discussion / client view / 1440", following the table. Use the top bar "Client view". Internal items are removed, not greyed out.
```

### T9.3 Responsive frames
**Depends on:** T4.7, T3.4 · **Needs SDS:** yes

```text
TASK: Create "S06 Project dashboard / 1280", "S06 Project dashboard / 1024", "S09 Module overview / 1280" and "S09 Module overview / 1024". At 1280 keep two columns (8 and 4). At 1024 use the collapsed sidebar from the 1024 shell, move the side column below the main column, let the module-by-phase grid scroll horizontally inside its card, and let the phase stepper scroll horizontally with a minimum chip width of 128. Content is unchanged.
```

---

# STAGE 10 — Prototype and quality check

### T10.1 Prototype flows
**Depends on:** T5.9, T7.4, T4.3 · **Needs SDS:** no · **Page:** 09 Flows

```text
TASK: Wire three click-through flows using existing frames only. Trigger: On click. Animation: Instant (no transitions). Do not create new frames.
Flow F1 "Browse": "S00 Home dashboard / 1440" → click the project card "Result Analysis Portal" → "S06 Project dashboard / 1440" → click the grid cell for Master data / Analysis → "S10 Analysis / Overview / 1440" → click the tab "Requirements register" → "S10 Analysis / Requirements register / 1440" → click row REQ-03 → "S10 Analysis / Requirement detail / 1440" → click close → back to the register.
Flow F2 "Client approval" (client view): "S10 Analysis / Approvals / pending" → click "Approve" → show toast "Approval recorded." then the approvals frame with the approval shown as Approved.
Flow F3 "Copilot": from "S09 Module overview / 1440" click the Copilot button → "S21 Copilot / 1440" → click the prompt chip "What is blocking deployment?" → the answer state → click a citation chip → the item detail.
If a target frame for F2 or F3 does not exist, stop and list what is missing.
```

### T10.2 Consistency audit and CSS check
**Depends on:** every task you have built · **Needs SDS:** no

```text
TASK: Audit the whole file. Do not change anything; produce a report grouped by page.
Check every frame for: raw colour values not bound to a variable; text not using a text style; fonts other than Newsreader and Inter; text below 12px; spacing that is not a multiple of 4 (8 for gaps and padding); layers named "Frame", "Group" or "Rectangle"; frames without auto layout; drop shadows or gradients; statuses shown without an icon and label; components that were detached instead of used as instances.
Then list the five most common problems and the frames affected.
```
**CSS check (do this yourself):** pick three frames (S09, S19, S25), open their CSS, and confirm that colours appear as variables (`var(--color-...)`) and spacing as `gap` and `padding` multiples of 8.

---

# Appendix A — Sample Data Sheet (SDS)
Paste only the sections a task needs (table below), never the whole appendix: shorter prompts are followed more reliably. Scenario date ("today") is **Dec 8, 2026**. Everything is sample data. The agent must not invent any names, numbers or dates beyond this sheet.

| Task | Paste these sections |
|---|---|
| T3.1 Sidebar, T3.3, T3.4 | A1, A2 |
| T3.2 Top bar | A1 |
| T4.1 Home dashboard | A1, A4, A7 |
| T4.2 Project dashboard, part 1 | A1, A3, A4 |
| T4.3 Project dashboard, part 2 | A1, A4 |
| T4.4 Category dashboard | A2, A3, A4 |
| T4.5, T4.6, T4.7 Module overview | A1, A5 |
| T4.8 Phase workspace shell | A1, A3, A6 |
| T4.9 Project workspace | A1 |
| T5.1 to T5.9 Analysis tabs | A1, A6 |
| T6.x Other phases | A1 and the table row only |
| T7.1 Alerts | A1, A4 |
| T7.2 Library, T7.6 Notifications, T8.2, T8.4, T8.6, T8.7 | A1 |
| T7.4 Copilot | A1, A5 |
| T8.3 Clients | A1, A4 |
| T8.5 Templates | A6 |
| T9.2 Client views | A1, A4, A6, A7 |
| T9.3 Responsive | A1, A3, A4, A5 |
| T7.3, T7.5, T7.7, T8.1, T9.1, T10.x | none |

### A1 Basics and people
Wordmark: SDLC Command Center. Footer: "SDLC Command Center" left, "Concept · Sample data" right. Client: Westbridge Institute of Technology. Project: **Result Analysis Portal** (10 modules, 3 categories).

| Person | Initials | Role |
|---|---|---|
| Aarav Mehta | AM | Platform Admin (the signed-in user) |
| Meera Iyer | MI | Project Manager |
| Rohan Das | RD | Developer |
| Kavya Rao | KR | Designer |
| Sana Khan | SK | Tester/QA |
| Prof. Anil Kulkarni | AK | Client Approver |
| Neha Joshi | NJ | Client Viewer |

Other projects (Home): Faculty Workload Planner (Westbridge Institute of Technology), Library Seat Booking (Northfield College), Alumni Directory (Northfield College).

### A2 Sidebar: groups, modules, status dot, alert badge, owner
| Group (category) | Module | Dot (current status) | Alert badge | Owner |
|---|---|---|---|---|
| WORKSPACE | Dashboard | In progress (live) | – | Kavya Rao |
| WORKSPACE | Data browser | In review | – | Rohan Das |
| WORKSPACE | Student lookup | In progress | – | Rohan Das |
| OPERATIONS | Batch fetch | In progress | 1 | Rohan Das |
| OPERATIONS | Exports | In review | 1 | Kavya Rao |
| OPERATIONS | Master data | In progress | – | Meera Iyer |
| OPERATIONS | Intelligence | In progress | 1 | Rohan Das |
| OPERATIONS | Student database | Blocked | 1 | Rohan Das |
| ADMINISTRATION | Users | In progress | 1 | Kavya Rao |
| ADMINISTRATION | Invitations | Not started | – | Meera Iyer |

### A3 Module × phase grid (status and %)
Abbreviations: C = Completed, IP = In progress, IR = In review, B = Blocked, NS = Not started. Overall = average of the first six phases; Maintenance shows "Live" instead of a percentage.

| Module | Plan | Analysis | Design | Dev | Test | Deploy | Maint | Overall |
|---|---|---|---|---|---|---|---|---|
| Dashboard | C 100 | C 100 | C 100 | C 100 | C 100 | C 100 | IP Live | 100% |
| Data browser | C 100 | C 100 | C 100 | C 100 | IR 90 | NS | NS | 82% |
| Student lookup | C 100 | C 100 | C 100 | IP 55 | NS | NS | NS | 59% |
| Batch fetch | C 100 | C 100 | C 100 | IP 62 | NS | NS | NS | 60% |
| Exports | C 100 | C 100 | IR 80 (approval invalidated) | NS | NS | NS | NS | 47% |
| Master data | C 100 | IP 70 | NS | NS | NS | NS | NS | 28% |
| Intelligence | C 100 | IP 30 (Delayed) | NS | NS | NS | NS | NS | 22% |
| Student database | C 100 | C 100 | C 100 | B 35 | NS | NS | NS | 56% |
| Users | C 100 | C 100 | C 100 | IP 80 | IP 20 | NS | NS | 67% |
| Invitations | NS | NS | NS | NS | NS | NS | NS | Not started |

Project overall: **52%**. Modules at risk: 2 (Intelligence delayed, Student database blocked). Approvals waiting: 2. Open alerts: 5. Next deadlines: Batch fetch Dec 18, Exports Dec 15, Master data Dec 12, Intelligence Dec 2 (overdue), Student database Dec 20.

### A4 Project lists
**Alerts (High first):**
1. High — "Exports: SRS edited after design was approved" (module Exports, rule: approved item changed)
2. Medium — "Batch fetch: 2 requirements have no linked test case"
3. Medium — "Student database: blocked for 5 days"
4. Medium — "Intelligence: 6 days behind planned end date"
5. Low — "Users: Testing started before Development was completed"

**Upcoming deadlines:** Dec 10 UAT sign-off (Data browser); Dec 12 Analysis complete (Master data); Dec 15 Design re-approval (Exports); Dec 18 Development complete (Batch fetch).

**Recent activity:** Rohan Das completed "Retry logic design review" in Batch fetch, 2 hours ago · Meera Iyer edited SRS v3 for Exports, 2 days ago · Approval for the Exports design was invalidated (system), 2 days ago · Sana Khan logged DEF-04 in Data browser, Dec 5 · Prof. Anil Kulkarni commented on SRS v1 for Master data, Dec 3.

### A5 Hero module: Batch fetch (overview screens)
Description: "Collects examination results for a batch and stores them for analysis." Category Operations; owner Rohan Das; planned start Oct 10; planned end Dec 29; iteration 1; visibility "Shared with client". Overall 60%.

| Phase | Status | % | Planned dates |
|---|---|---|---|
| Planning | Completed | 100 | Oct 10 – Oct 30 |
| Analysis | Completed | 100 | Nov 1 – Nov 20 |
| Design | Completed | 100 | Nov 21 – Dec 1 |
| Development | In progress | 62 | Dec 2 – Dec 18 |
| Testing | Not started | – | Dec 19 – Dec 23 |
| Deployment | Not started | – | Dec 26 – Dec 29 |
| Maintenance | Not started | "Not live" | – |

**Needs attention:** (1) Medium alert "2 requirements have no linked test case (REQ-23, REQ-24)"; (2) overdue activity "Add retry logic for failed fetches", due Dec 5; (3) note "No approvals waiting."
**Pending activities:** Add retry logic for failed fetches — Rohan Das — Dec 5 — In progress (overdue) · Write fetch history log — Rohan Das — Dec 12 — Not started · Review fetch flow with the HOD — Meera Iyer — Dec 14 — Not started · Prepare test data for 3 batches — Sana Khan — Dec 16 — Not started · Update design notes — Kavya Rao — Dec 10 — In progress.
**Milestones:** Dec 18 Development complete (In progress) · Dec 19 Testing starts · Dec 24 UAT sign-off · Dec 29 Release v1.0.
**Members:** Rohan Das, Developer, Development · Kavya Rao, Designer, Design · Sana Khan, Tester/QA, Testing · Meera Iyer, Project Manager, all phases · Prof. Anil Kulkarni, Client Approver, approvals.
**Dependencies:** Depends on Master data (In progress, 28%). Required by Exports (In review) and Student database (Blocked).
**Documents:** "SRS — Batch fetch" v3 Approved Shared · "Design document" v2 Approved Shared · "Fetch flow" image v1 Internal.
**Recent activity:** Rohan Das completed "Retry logic design review", 2 hours ago · Meera Iyer changed Development to In progress, Dec 2 · Prof. Anil Kulkarni approved the Design document v2, Dec 1 · Kavya Rao uploaded "Fetch flow" v1, Nov 30 · Sana Khan commented on REQ-22, Dec 4.

### A6 Phase detail module: Master data, Analysis phase
Phase In progress, 70%, owner Meera Iyer, planned Nov 10 – Dec 12. Criteria met 4 of 6. Activities done 3 of 5.

**Objectives:** "Capture what faculty need to maintain: departments, batches and subjects." · "Agree acceptance criteria for every requirement." · "Get the SRS approved by the client."
**Needs attention:** (1) Medium "2 requirements have no acceptance criteria (REQ-03, REQ-06)"; (2) note "SRS v2 is ready for internal review. Request approval after the acceptance criteria are complete."
**Key deliverables:** "SRS — Master data" v2 (Draft, Internal) · "Stakeholder notes" (3 files).

**Stakeholder inputs:** (1) "Faculty meeting: master data needs", Nov 12, attendees Meera Iyer, Prof. Anil Kulkarni, Neha Joshi — "Departments and batches change every year. Subject lists differ per scheme." Shared; REQ-01, REQ-02. (2) "HOD interview: access rules", Nov 15, attendees Meera Iyer, Prof. Anil Kulkarni — "Only admins should edit master data. Faculty need read access." Internal; REQ-05. (3) "Excel import review", Nov 24, attendees Meera Iyer, Rohan Das — "Current Excel sheets use inconsistent column names." Internal; REQ-04.

**Requirements:**
| Key | Title | Priority | Status | Acceptance criteria | Source |
|---|---|---|---|---|---|
| REQ-01 | Maintain departments and codes | High | In review | Yes | Faculty meeting |
| REQ-02 | Maintain batches for each academic year | High | In review | Yes | Faculty meeting |
| REQ-03 | Store subjects and credits for each scheme | High | Draft | No | Faculty meeting |
| REQ-04 | Import master data from Excel | Medium | In review | Yes | Excel import review |
| REQ-05 | Prevent duplicate department codes | Medium | In review | Yes | HOD interview |
| REQ-06 | Keep a change history of master data | Low | Draft | No | HOD interview |

**Activities:** (1) Interview faculty about master data — Meera Iyer — Nov 15 — Done — 3 of 3. (2) Draft the requirements list — Meera Iyer — Nov 25 — Done — 2 of 2. (3) Summarise the Excel import review — Rohan Das — Nov 28 — Done — 1 of 1. (4) Write acceptance criteria for REQ-03 and REQ-06 — Meera Iyer — Dec 5 — In progress, overdue — 1 of 4 (checklist: "List inputs and outputs" done; "Define error cases"; "Define limits"; "Review with Rohan Das"). (5) Review requirements with the HOD — Meera Iyer — Dec 10 — Not started — 0 of 3.

**Exit criteria (all required):** "Stakeholders identified" Manual, met by Meera Iyer Nov 12 · "Requirements captured with unique IDs" Manual, met Nov 25 · "Requirements prioritised" Manual, met Nov 26 · "Acceptance criteria defined for each requirement" Manual, not met · "SRS drafted" Manual, met Dec 4 · "SRS approved by client" Approval, not met.

**Discussion:** (1) Meera Iyer (Project Manager), Internal: "@Rohan Das can the Excel import handle merged cells?" Replies: Rohan Das: "Not reliably. We should ask for a clean template." Meera Iyer: "Agreed. I'll add it to REQ-04." (2) Prof. Anil Kulkarni (Client Approver), Client-visible, open: "Please add acceptance criteria before I review again." (3) Neha Joshi (Client Viewer), Client-visible, Resolved: "Will faculty be able to see old batches?" Reply by Meera Iyer: "Yes, archived batches stay readable."

**SRS versions:** v2 — Dec 4 — Meera Iyer — "Added import requirements"; v1 — Nov 20 — Meera Iyer — "First draft".
**Approvals:** none requested yet. Pending and invalidated variants use "SRS v2" and Prof. Anil Kulkarni as approver; invalidation reason "SRS edited (v2 to v3), Dec 6".
**History (newest first):** Dec 8: Meera Iyer commented on the SRS. Dec 7: Meera Iyer updated the activity "Write acceptance criteria for REQ-03 and REQ-06". Dec 4: Meera Iyer marked "SRS drafted" as met; Meera Iyer uploaded SRS v2. Dec 3: Prof. Anil Kulkarni commented on SRS v1. Nov 26: Meera Iyer marked "Requirements prioritised" as met. Nov 25: Meera Iyer marked "Requirements captured with unique IDs" as met. Nov 24: Rohan Das added the stakeholder input "Excel import review".

### A7 Home screen
**Needs attention:** (1) "Approval waiting: UAT sign-off for Data browser" — Result Analysis Portal — In review. (2) "Approval waiting: re-approval of the Exports design" — Result Analysis Portal — In review. (3) "Student database has been blocked for 5 days" — Result Analysis Portal — Medium. (4) "Alumni Directory: Design is 6 days behind plan" — Alumni Directory — Medium. (5) "Approval waiting: Seat map specification" — Library Seat Booking — In review.
**Project cards:** Result Analysis Portal · Westbridge Institute of Technology · 52% · 10 modules · At risk · role Platform Admin. Faculty Workload Planner · Westbridge Institute of Technology · 33% · 9 modules · Platform Admin. Library Seat Booking · Northfield College · 78% · 11 modules · Platform Admin. Alumni Directory · Northfield College · 12% · 8 modules · Delayed · Platform Admin.

---

# Appendix B — Repair prompts
Use one at a time, on the specific frame, when a check fails.

| Problem | Prompt |
|---|---|
| Wrong font | "In frame {NAME}, change every text layer that is not Newsreader or Inter to the correct text style from the file. Headings use Newsreader, all other text uses Inter. Change nothing else." |
| Raw colours | "In frame {NAME}, find every fill, stroke and text colour that is not bound to a variable. Replace each with the closest variable from the Tokens collection. List what you changed." |
| Off-grid spacing | "In frame {NAME}, set all auto-layout gaps and paddings to the nearest of 8, 16, 24, 32 or 48 (4 only inside chips). Keep the layout the same." |
| Invented content | "In frame {NAME}, replace any text that is not in the Sample Data Sheet or the task with the correct text from the sheet. If none exists, use TBD. List what you changed." |
| Missing state | "In frame {NAME}, create the missing variant: {STATE}. Use the existing state components from page 02 Components. Change nothing in the original frame." |
| Shadows or gradients | "Remove every drop shadow, inner shadow and gradient in frame {NAME}. Use a 1px border or the section background instead." |
| Detached component | "In frame {NAME}, replace each detached copy of a component with an instance of the real component. List them." |
| Layer names | "In frame {NAME}, rename every layer called Frame, Group or Rectangle to a kebab-case name describing its role. Change nothing else." |
| Colour only status | "In frame {NAME}, every status or severity shown only by colour must also have the icon and the label from the status table. Fix them." |
| Drift from the board | "Compare frame {NAME} with the Foundation Board. List every difference in colour, type, radius, spacing or border, then fix them to match the board." |

---

# Appendix C — Build order and dependencies
★ = core set, done first (foundations, components, shell, dashboards, the module workspace, one fully designed phase, Alerts, Copilot, and the three flows). Everything else follows in batches after the core is checked.

| Task | Name | Depends on | Core |
|---|---|---|---|
| T0.1 | Pages and cover | – | ★ |
| T1.1 | Variables and text styles | T0.1 | ★ |
| T1.2 | Foundation Board | T1.1 | ★ |
| T2.1 | Buttons | T1.2 | ★ |
| T2.2 | Chips and badges | T1.2 | ★ |
| T2.3 | Form controls | T2.1 | ★ |
| T2.4 | Navigation components | T2.2 | ★ |
| T2.5 | Progress components | T2.2 | ★ |
| T2.6 | Summary cards | T2.2, T2.5 | ★ |
| T2.7 | Work cards | T2.6 | ★ |
| T2.8 | Comments and citations | T2.2, T2.3 | ★ |
| T2.9 | Tables and lists | T2.2, T2.3 | ★ |
| T2.10 | Overlays | T2.1, T2.3 | ★ |
| T2.11 | Feedback states | T2.1, T2.2 | ★ |
| T2.12 | People and files | T2.2 | ★ |
| T3.1 | Sidebar | T2.4, T2.12 | ★ |
| T3.2 | Top bar | T2.1, T2.4 | ★ |
| T3.3 | App shell | T3.1, T3.2 | ★ |
| T3.4 | Responsive shell | T3.3 | |
| T4.1 | Home dashboard | T3.3 | ★ |
| T4.2 | Project dashboard, part 1 | T3.3, T2.5 | ★ |
| T4.3 | Project dashboard, part 2 and client view | T4.2, T2.7 | ★ |
| T4.4 | Category dashboard | T4.2 | |
| T4.5 | Module overview, header and stepper | T3.3, T2.4 | ★ |
| T4.6 | Module overview, main column | T4.5, T2.7 | ★ |
| T4.7 | Module overview, side column and variants | T4.6 | ★ |
| T4.8 | Phase workspace shell | T4.5, T2.10 | ★ |
| T4.9 | Project workspace | T3.3 | |
| T5.1 – T5.9 | Analysis phase tabs (Overview, Stakeholder inputs, Requirements register with detail, SRS, Activities, Exit criteria, Discussion, Approvals, History) | T4.8 | ★ |
| T6.0, T6.1 | Other six phases, by recipe | T5.1 – T5.9 | |
| T7.1 | Alerts and detail | T4.3, T2.7 | ★ |
| T7.2 | Document Library | T3.3, T2.9, T2.7 | |
| T7.3 | Viewer and compare | T2.10, T2.7 | |
| T7.4 | Copilot | T2.8, T2.10 | ★ |
| T7.5 | Generate document dialog | T2.10, T2.3 | |
| T7.6 | Notifications | T2.10, T2.7 | |
| T7.7 | Search | T2.10, T2.3 | |
| T8.1 – T8.7 | Login, invitation, clients, members, templates, audit log, settings and errors | T2.x, T4.1 | |
| T9.1 | State patterns | T2.11, T2.9 | |
| T9.2 | Client-view variants | T4.7, T7.1, T7.2, T5.9 | |
| T9.3 | Responsive frames | T4.7, T3.4 | |
| T10.1 | Prototype flows | T5.9, T7.4, T4.3 | ★ |
| T10.2 | Consistency audit | everything built | ★ (run after the core, and again at the end) |

**Estimate:** the core set (★) is about 38 prompts and roughly 55 frames and variants. The full set is about 80 prompts (56 task prompts plus one prompt per Stage 6 tab). Run T10.2 after the core set and again at the end.

---

# Appendix D — For your approval

**What to check before approving**
1. Section 2 (Global Context Block) and section 3 (tokens) match what you want the look to be.
2. Appendix A uses the sample project you accept. This is my default for the question you skipped: the Result Analysis Portal with the module names from your pic 2, a neutral client name and made-up people.
3. The core set in Appendix C is the right first batch.
4. The new home dashboard (S00) shows what you meant.

**Decisions to record once you approve** (the context file will be updated, with D-15 marked as superseded): white and grey palette with Newsreader and Inter replacing the cream theme; accessible colour adjustments; status colours without a new hue and grey AI surfaces; the new home dashboard; the Figma agent workflow in this file; the Result Analysis Portal as sample content.

**Documents that will need small updates after approval:** `ARCHITECTURE.md` (add the S00 route and remove "My projects" as a separate screen), `MOCK_DATA_SPEC.md` (align sample names), `UI_SPEC.md` is left unchanged on purpose.
