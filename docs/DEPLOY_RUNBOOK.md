# DEPLOY_RUNBOOK.md — SDLC Command Center

Complete copy-pasteable deployment runbook (**personal private GitHub repo → Render Free Singapore → Vercel Hobby → Supabase Auth URL Configuration → Uptime Monitor**).

> **Security reminder:** Never paste passwords, database URLs, JWTs, service-role keys, Groq keys, or GitHub tokens into chat or commit them to Git.

---

## 1. Create an empty private repo on your **personal** GitHub account (`D-92`)

Vercel Hobby **cannot auto-deploy** private repositories owned by a GitHub organization (`SDLC-Workspace`).

1. Sign in to GitHub → top-right **`+`** → **New repository**.
2. **Owner:** choose your **personal** username (NOT `SDLC-Workspace`).
3. **Repository name:** `sdlc-command-center` (or your choice).
4. **Visibility:** **Private**.
5. Leave README, `.gitignore`, and license **unchecked** (empty repo).
6. Click **Create repository** and copy the HTTPS URL: `https://github.com/<your-username>/sdlc-command-center.git`.

---

## 2. Switch remotes & push `main` (run in your own terminal)

```powershell
cd "d:\Codes\Mini Project 2026"
git remote rename origin org
git remote add origin https://github.com/<your-username>/sdlc-command-center.git
git remote -v
git push -u origin main
```

*(GitHub will prompt your browser / Credential Manager login. Never paste tokens into chat.)*

---

## 3. Deploy backend on **Render Free (Singapore)**

1. Open [Render Dashboard](https://dashboard.render.com) → **New +** → **Web Service**.
2. Connect your **personal** private repo `sdlc-command-center`, branch `main`.
3. Configure:
   - **Name:** `sdlc-command-center-api`
   - **Region:** **Singapore (Southeast Asia)** *(matches Supabase `ap-southeast-1`)*
   - **Root Directory:** `backend`
   - **Runtime:** `Node` *(pinned to Node `22` via `backend/.node-version`)*
   - **Build Command:** `npm ci --include=dev && npx prisma generate && NODE_OPTIONS="" npm run build`
   - **Start Command:** `node dist/server.js`
   - **Instance Type:** **Free** (`512 MB` RAM, sleeps after ~15 min idle)
   - **Health Check Path:** `/api/v1/health`
4. **Environment Variables** *(add each in Render Dashboard)*:
   - `NODE_ENV` = `production`
   - `NODE_OPTIONS` = `--max-old-space-size=384`
   - `DATABASE_URL` = your Supabase **Session pooler** URI with `?connection_limit=5&pool_timeout=30` appended
   - `SUPABASE_URL` = `https://dkcoztionwqhvmqprwlk.supabase.co` *(NO `/rest/v1/` suffix)*
   - `SUPABASE_SERVICE_ROLE_KEY` = your **newly rotated** Supabase secret/`service_role` key *(marked Secret on Render; used strictly by three isolated backend adapters: **invitations `adminAuth`**, **Storage `files/storage`**, and **Realtime `realtime/broadcaster`**. If omitted, the app still starts, but invitations return `503`, signed uploads fail, and live Broadcast signals are disabled.)*
   - `SUPABASE_STORAGE_BUCKET` = `project-files` *(optional; defaults to `project-files`)*
   - `FRONTEND_ORIGINS` = `http://localhost:5173` *(update to your Vercel URL in Step 5 below!)*
5. Click **Create Web Service** and wait for the deploy to turn **Live**. Copy your Render URL:
   `https://<your-service>.onrender.com`
6. Verify in browser: `https://<your-service>.onrender.com/api/v1/health` and `/api/v1/health/db`.

---

## 4. Deploy frontend on **Vercel Hobby**

1. Open [Vercel Dashboard](https://vercel.com/dashboard) → **Add New…** → **Project**.
2. Import your **personal** private repo `sdlc-command-center`.
3. Configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Environment Variables** *(public browser-safe variables ONLY)*:
   - `VITE_SUPABASE_URL` = `https://dkcoztionwqhvmqprwlk.supabase.co` *(NO `/rest/v1/` suffix)*
   - `VITE_SUPABASE_ANON_KEY` = your Supabase **anon / publishable** key *(NEVER service-role)*
   - `VITE_API_BASE_URL` = `https://<your-service>.onrender.com/api/v1` *(MUST include `/api/v1` with no trailing slash)*
5. Click **Deploy** and copy your Vercel URL: `https://<your-app>.vercel.app`.

*(Alternative if you ever want to stay on the org repo: run `npx vercel --prod` from `frontend\` manually instead of auto-deploy.)*

---

## 5. Connect CORS & Supabase Auth URLs

1. **Render Dashboard** → your backend service → **Environment**:
   - Update `FRONTEND_ORIGINS` to `https://<your-app>.vercel.app,http://localhost:5173` *(comma-separated, no spaces, no trailing slash, no `*`)*
   - Save → triggers redeploy.
2. **Supabase Dashboard** → project `dkcoztionwqhvmqprwlk` → **Authentication** → **URL Configuration**:
   - **Site URL:** `https://<your-app>.vercel.app`
   - **Redirect URLs:** keep `http://localhost:5173/**` AND add `https://<your-app>.vercel.app/**`
   - Click **Save**.
3. **Google OAuth:** Under Supabase → Authentication → Sign In / Providers → Google, toggle **ON** with Client ID + Secret, and add `https://<your-app>.vercel.app` under Google Cloud Console authorized JavaScript origins.
   - **Google consent screen:** While in **Testing** mode, add every invited Gmail account as a **Test user** in Google Cloud Console. Publishing to **Production** is fine for the basic email/profile scopes — verify in the Google Cloud Console before switching.

---

## 6. Keep Render & Supabase awake (free uptime monitor)

1. Sign up for free at [cron-job.org](https://cron-job.org) or [UptimeRobot](https://uptimerobot.com).
2. Add an HTTP **GET** check every **5 minutes** targeting:
   `https://<your-service>.onrender.com/api/v1/health/db`
3. Expect HTTP `200` (`{"status":"ok","db":"connected",...}`). This keeps Render warm and prevents Supabase Free pause.

---

## 7. Security Headers (CSP) & Troubleshooting Realtime / Storage

`frontend/vercel.json` enforces:
- `connect-src 'self' https://dkcoztionwqhvmqprwlk.supabase.co wss://dkcoztionwqhvmqprwlk.supabase.co https://sdlc-command-center.onrender.com`
- `img-src 'self' data: blob: https://dkcoztionwqhvmqprwlk.supabase.co`
- `frame-src https://www.figma.com`
- `worker-src 'self' blob:` *(bundled `pdfjs-dist` worker)*
- `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.

**If Realtime shows `"Live updates paused"`:**
1. Confirm `wss://<project-ref>.supabase.co` is present in Vercel's deployed `Content-Security-Policy` header (`connect-src`).
2. Confirm `SUPABASE_SERVICE_ROLE_KEY` and `SUPABASE_URL` are set on Render (no `/rest/v1/` suffix).
3. Confirm migration `20261224001500_realtime_messages_step9e.sql` is applied in Supabase (`pg_policies` shows `authenticated_receive_own_user_channel` on `realtime.messages`).
4. Note: `15s` polling continues automatically as a fallback even if WebSockets are blocked by campus Wi-Fi.

**If file uploads or previews fail:**
1. Confirm private bucket `project-files` exists in Supabase Storage (`public = false`, `25 MB` limit, SVG excluded).
2. Confirm `SUPABASE_SERVICE_ROLE_KEY` and `SUPABASE_STORAGE_BUCKET=project-files` are set on Render.
3. Confirm `img-src` includes `https://dkcoztionwqhvmqprwlk.supabase.co blob:` and `worker-src` includes `blob:`.
4. Note: Reset Demo Data automatically removes user-uploaded objects from `project-files`.

---

## 8. Roll back a bad deploy

- **Render:** Service → **Deploys** → pick the previous green deploy → **Rollback to this deploy**.
- **Vercel:** Project → **Deployments** → click `...` on a previous production deploy → **Promote to Production**.

---

## 9. Local backup during the demo

If hosted Wi-Fi / Render fails, run from PowerShell:

```powershell
cd "d:\Codes\Mini Project 2026"
.\scripts\run-local.ps1
```

Opens backend (`http://localhost:4000/api/v1/health`) and frontend (`http://localhost:5173`) in two terminal windows. *(Requires your local `backend\.env` and `frontend\.env`.)*
