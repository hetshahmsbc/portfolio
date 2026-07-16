# Het Shah — Portfolio

A personal portfolio website built with **React (Vite + Tailwind CSS)** on the frontend and a
**Python (FastAPI)** backend that powers the contact form.

```
PersonalPort/
├── frontend/   # React + Vite + Tailwind + Framer Motion
└── backend/    # FastAPI contact-form API
```

---

## 1. Run it locally

You need **Node.js 18+** and **Python 3.10+**.

### Backend (FastAPI)

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API is now at <http://localhost:8000> (docs at <http://localhost:8000/docs>).
Without email credentials configured, contact submissions are just logged to the console — so
it works immediately.

### Frontend (React)

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>. The contact form talks to the backend on port 8000 by default.

---

## 2. Customise

- **All content** lives in [`frontend/src/data/resume.js`](frontend/src/data/resume.js) — edit
  your name, summary, experience, projects, skills, etc. there.
- **Update your LinkedIn URL** in that file (`profile.socials.linkedin`) — it currently has a
  placeholder.
- **Resume download button:** drop your PDF into `frontend/public/HetShah_Resume.pdf` so the
  "Resume" button works.
- **Colors / theme:** [`frontend/tailwind.config.js`](frontend/tailwind.config.js).

---

## 3. Enable contact-form emails (optional but recommended)

The backend emails you each submission via Gmail SMTP.

1. Enable **2-Step Verification** on your Google account.
2. Create an **App Password**: <https://myaccount.google.com/apppasswords>
3. In `backend/`, copy `.env.example` to `.env` and fill in:
   ```
   SMTP_USER=your-gmail@gmail.com
   SMTP_PASSWORD=your-16-char-app-password
   CONTACT_TO=shahhet5166@gmail.com
   ```

Restart the backend — submissions now arrive in your inbox.

---

## 4. Deploy online (free)

We deploy the **frontend to Vercel** and the **backend to Render**. First push this folder to a
GitHub repo:

```powershell
cd c:\PersonalPort
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/hetshahmsbc/portfolio.git
git push -u origin main
```

### A. Backend → Render

1. Go to <https://render.com> and sign in with GitHub.
2. **New + → Web Service**, select your repo.
3. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Instance Type:** Free
4. Add **Environment Variables** (from your `.env`):
   `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_TO`,
   and `ALLOWED_ORIGINS` (set this *after* you know your Vercel URL — step C).
5. Deploy. You'll get a URL like `https://het-portfolio-api.onrender.com`. Copy it.

> Note: Render's free tier sleeps after inactivity, so the first contact-form submission after
> idle may take ~30s to wake the server. That's normal for free hosting.

### B. Frontend → Vercel

1. Go to <https://vercel.com> and sign in with GitHub.
2. **Add New → Project**, import your repo.
3. Settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite (auto-detected)
4. Add an **Environment Variable**:
   - `VITE_API_URL` = your Render URL from step A (e.g. `https://het-portfolio-api.onrender.com`)
5. Deploy. Name the project `hetshah` so the URL is `https://hetshah.vercel.app`. **This is your live portfolio.** 🎉

### C. Connect the two (CORS)

1. Back in **Render**, set the `ALLOWED_ORIGINS` env var to your Vercel URL
   (e.g. `https://het-shah.vercel.app`) and redeploy.
2. Done — the contact form on your live site now reaches your backend.

### Custom domain (optional)

In Vercel → your project → **Settings → Domains**, add a domain you own (e.g. `hetshah.dev`) and
follow the DNS instructions. Update `ALLOWED_ORIGINS` on Render to include it.

---

## Tech stack

| Layer    | Tech                                             |
|----------|--------------------------------------------------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, react-icons |
| Backend  | FastAPI, Uvicorn, Pydantic                       |
| Hosting  | Vercel (frontend) + Render (backend)             |
