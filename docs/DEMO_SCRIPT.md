# DEMO_SCRIPT.md — SDLC Command Center (12–15 Minute Walkthrough)

**Demo project:** PepsiCo Corporate Website Development (`PR-001`) · **Frozen demo clock:** `2026-12-11` (`Dec 11, 2026`)
**Audience:** BIS568 Mini Project review / faculty demo
**Backup launcher (if hosted Wi-Fi or Render fails):**

```powershell
cd "d:\Codes\Mini Project 2026"
.\scripts\run-local.ps1
```

> **3-line recovery plan:**
> 1. If Render cold-starts slowly (~30–60s), open `/api/v1/health/db` in a background tab 2 minutes before presenting; keep talking through the Home overview while it wakes.
> 2. If hosted login or network fails, run `.\scripts\run-local.ps1` and switch browser to `http://localhost:5173`.
> 3. If data looks altered from an earlier run, switch to **Admin (no persona) → Settings → Reset demo data**, type `RESET`, and wait ~30 seconds for `92/92`.

---

## Pre-Demo Checklist (2 min before presenting)
- Confirm Supabase DB is at the clean seeded state (`73.8%` overall progress, `6` open/ack/snoozed alerts, `3` pending approvals).
- Sign in with your **Platform Admin** account (no active persona) so you can switch personas live.
- Have two browser tabs ready: **App** and **`/api/v1/health/db`** (only opened if needed).

---

## Walkthrough (12–15 Minutes)

### 1. Problem & Home Overview (`~2 min`)
- **Action:** Stay on **Home** (`/`).
- **Expected numbers (before any edits):**
  - `Approvals waiting`: **`3`**
  - `Open alerts`: **`6`** *(7 rows total: 3 open, 2 acknowledged, 1 snoozed, 1 resolved)*
  - `Due in 14 days`: **`15`**
  - `Modules blocked`: **`1`** (`Sustainability`)
- **What to say:** "Instead of scattered spreadsheets, Jira boards, and docs, every client project follows the hierarchy **Platform → Clients → Projects → Categories → Modules → 7 SDLC phases**. The clock is frozen at Dec 11, 2026 so progress, delays, and alerts are deterministic."

### 2. Project Dashboard & Module Grid (`~1.5 min`)
- **Action:** Click **PepsiCo Corporate Website Development** (`/projects/PR-001`).
- **Expected numbers:**
  - `Overall progress`: **`73.8%`** *(exact `73.75%`)*
  - `10` modules across `4` categories × `7` SDLC phases (Planning → Maintenance).
  - Click **Contact Us** (`CONT`) → note module progress **`45.8%`**, `Analysis` **`75%`** (`3/4` criteria, `Under review`).
- **What to say:** "Every phase is scored out of 4 exit criteria. Phases 1–6 compute module progress out of 24; Maintenance tracks live health."

### 3. Client Isolation & Persona Switch (`~1.5 min`)
- **Action:** Click account menu at bottom-left → **Switch persona** → choose **Laura Bennett (`C01`, Client Approver)**.
- **Expected state:**
  - Top bar changes to **`Client view · Demo date: Dec 11, 2026`**.
  - Alerts bell disappears; sidebar alert badges disappear.
  - Open **Contact Us → Analysis → Tasks**: empty (`0` internal tasks visible).
  - Open **Document library**: `69` shared docs (vs `71` team).
  - Try `/audit` directly: shows **Permission denied** (`403`).
- **What to say:** "Client roles never see internal tasks, budget, risks, defects, internal comments, or audit logs — enforced by backend RBAC and Postgres scoping, returning `404` for hidden IDs."

### 4. Live Client Approval & Real-Time Roll-Up (`~2 min`)
- **Action:** Still as **Laura Bennett (`C01`)**, go to **Contact Us → Analysis → Approvals**.
  - Notice **both** pending requests (`APR-CONT-07` and `APR-CONT-08`) appear under **Current approvals (2)** (and the breadcrumb fits cleanly beside `Client view`).
  - Click **Reject** on `APR-CONT-07` to show the required-comment guard (submit stays disabled until text is entered), then close with `Escape`.
  - Click **Approve** on `APR-CONT-07`.
- **Expected numbers (before → after):**
  | Metric | Before | After |
  |---|---|---|
  | Pending approvals | **`3`** | **`2`** |
  | `CONT-P2` Analysis status / criteria / % | `Under review` (`3/4`, `75%`) | **`Completed`** (`4/4`, **`100%`**) |
  | `CONT` module progress | **`45.8%`** | **`50.0%`** |
  | Category `Brands & Communication` | **`58.3%`** | **`59.7%`** |
  | Project `PR-001` progress | **`73.75%`** (`73.8%`) | **`74.17%`** (`74.2%`) |
- **What to say:** "Approvals are role-checked — even Platform Admin without a persona is refused (`D-99`). One click updates the exit criterion, completes the phase, and recomputes every roll-up."

### 5. Document Versioning, Invalidation & R02 Alert (`~2 min`)
- **Action:** Switch back to **Alex Morgan (`U02`, Project Manager)** via the account menu.
  - Go to **About PepsiCo → Planning → Documents** (`DOC-ABOUT-P1-01`).
  - Click **Upload new version**, edit the Markdown slightly, enter change note `"Scope update for review"`, click **Save new version**.
- **Expected state:**
  - In the **same transaction**, `APR-ABOUT-01` & `APR-ABOUT-02` become **`invalidated`** (`Artifact edited: v3 to v4`), `ABOUT-P1` returns to **`Under review`**, and `ABOUT-P2` shows the upstream reopened notice.
  - Open **Alerts** → click **Run rules** → new **`R02`** high-severity alert appears (because `ABOUT-P2` was already approved).
  - Click **Run rules** again → `0` new, `0` duplicates (idempotent fingerprints).
- **What to say:** "Editing an approved document never silently leaves stale sign-offs green. It invalidates the old approval, rebuilds search chunks, notifies approvers, and triggers rule `R02`."

### 6. Alerts Lifecycle, Comments & Safe Redaction (`~1.5 min`)
- **Action:** On **Alerts**, open `AL-003` (`PR_IDLE`, internal).
  - Click **Acknowledge** → **Snooze** (date after `2026-12-11`, e.g. `2026-12-20`) → **Assign** (`Rachel Kim`) → **Resolve** → **Reopen** → **Share with client** with summary `"Code review is slightly delayed; no action needed."`
  - Post an **internal** comment and a **shared** comment on `CONT-P2`.
  - Switch briefly to **Laura Bennett (`C01`)** → confirm she sees the safe summary only (no rule key, no internal title) and only the shared comment.

### 7. Global Search, Notifications & Audit Log (`~1.5 min`)
- **Action:** Press **`/`** from anywhere outside an input.
  - Type `sustainability` → show grouped results (**Requirements**, **Tasks**, **Documents**), highlight snippets, navigate with `ArrowDown` / `Enter` or close with `Escape`.
  - As **Laura (`C01`)**, search `sustainability` → `0` Tasks shown (zero leakage).
  - Click the **Inbox** icon → view unread dot, `6` latest notifications, **View all** (`/notifications`, grouped `Today / Yesterday / Earlier`).
  - Switch back to **Admin (no persona)** → open **Audit log** (`/audit`) → show masked emails, `acting as` persona, status diff chips, `Request ID`, IP/user-agent, and `"Entries cannot be edited or deleted."`

### 8. New Dynamic Features (`~3 min`)
- **Invite a member (`S25`):** Open **Members** (`/projects/PR-001/members`) → click **Invite member** → enter name, email, role, optional module restriction → copy the one-time link from the modal (no email sent). Point out the **Invitations** tab (`Pending` count, `Resend`, `Revoke`).
- **Create a module (`9B`):** On **Project dashboard** (`/projects/PR-001`), click **Add module** (generates `7` phases and default exit criteria immediately — or show **Use for new project** from a structure template).
- **Upload & preview (`9C`):** Open a phase **Documents** tab → click **Upload file** → upload a small PNG and PDF (note SVG is rejected client-side and server-side) → preview inline and download via 60s signed URL.
- **Edit & compare version (`9C`):** Open a Markdown document → click **New version** → edit in the **TipTap** rich-text editor (mention the Markdown toggle fallback) → save → open **Compare** to show the side-by-side text diff (`-`/`+`).
- **Live Realtime update in two windows (`9E`):** Place two browser windows side by side (Admin + PM persona or second account) → change a task status in one window → watch the second window refresh automatically in ~1–2 seconds without reloading.
- **Templates (`S26`):** Open **Templates** (`/templates`) → show the 2 system structure templates (`Web application`, `Mobile app`), 5 document templates, and 7 phase exit-criteria default accordions (noting changes apply only to newly created phases).
- **Member role change & removal (`9F`):** Return to **Members** → open a member row `...` menu → demonstrate **Change role** / **Restrict to modules** or **Remove** (soft removal keeping history as `"Former member"`, prompting to reassign any open tasks and flagging pending approvals; last PM & self protected) → filter by **Former members** and **Reactivate**.

### 9. Settings & Clean Demo Reset (`~1 min`)
- **Action:** Open **Settings** (`/settings`).
  - Point out editable Display Name & Time zone (`PATCH /me/profile`), the 5 notification preference toggles, Sign out, and the Admin-only **Reset demo data** card.
  - Click **Reset demo data** → type `RESET` → **Confirm reset**.
- **Expected result:** Takes ~25–40 seconds (blocks background alert checks during Reset and for 10s afterwards), removes user-created structure/templates/uploaded files, restores KB member roles/statuses while preserving invited accounts and append-only `audit_log`, and restores exact Step 4 seed checksum (**`92/92` reconciliation checks passed**).
- **Closing line:** "One click puts the entire workspace back to `73.8%`, `6` alerts, and `3` approvals — ready for the next reviewer."

