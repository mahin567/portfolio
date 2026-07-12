# Mushfiqur Rahman — Portfolio

A full-stack portfolio site:
- **Backend:** Django + Django REST Framework, serves your resume content (skills, projects,
  education) as a JSON API, and stores contact-form messages.
- **Frontend:** React (Vite) + Tailwind CSS + Framer Motion. A "systems dashboard" themed design —
  boot-sequence hero animation, animated skill meters, and expandable project cards.

The frontend fetches everything from the Django API on load. If the API is unreachable (e.g. a
free-tier backend that's gone to sleep), it silently falls back to a local copy of the same data
(`frontend/src/data/fallbackData.js`), so the site is never broken for a visitor.

---

## 1. Run it locally

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # edit if you like, defaults work for local dev
python manage.py migrate
python manage.py seed_data       # loads your resume content into the DB
python manage.py createsuperuser # optional, lets you edit content at /admin/
python manage.py runserver
```

Backend runs at `http://127.0.0.1:8000`. Try `http://127.0.0.1:8000/api/projects/`.

### Frontend

```bash
cd frontend
cp .env.example .env             # VITE_API_URL points at your local backend by default
npm install
npm run dev
```

Frontend runs at `http://127.0.0.1:5173`.

---

## 2. Editing your content

You don't need to touch React to update your resume content:
- Go to `http://127.0.0.1:8000/admin/`, log in with your superuser, and edit **Skills**,
  **Projects**, and **Education entries** directly.
- Or edit `backend/api/management/commands/seed_data.py` and re-run `python manage.py seed_data`
  (it's safe to re-run — it updates existing rows instead of duplicating them).
- If you change content, update `frontend/src/data/fallbackData.js` to match, so the offline
  fallback stays in sync.

---

## 3. Deploy it for free

This setup deploys the frontend and backend as two separate free services:

- **Frontend → Vercel** (or Netlify) — static React build, generous free tier, custom domain support.
- **Backend → Render** free Web Service — free Django hosting (it sleeps after inactivity and takes
  ~30–50s to wake back up on the first request; that's exactly what the fallback data above is for).

### Step A — Push this project to GitHub

```bash
cd mahin-portfolio
git init
git add .
git commit -m "Portfolio site: Django + React"
```
Create a new GitHub repo and push it (`git remote add origin <url>`, `git push -u origin main`).

### Step B — Deploy the backend on Render (free)

1. Go to [render.com](https://render.com) → **New → Web Service** → connect your GitHub repo.
2. Set:
   - **Root Directory:** `backend`
   - **Build Command:** `./build.sh`
   - **Start Command:** `gunicorn portfolio_api.wsgi --log-file -`
   - **Instance Type:** Free
3. Add environment variables (Render dashboard → Environment):
   - `SECRET_KEY` — any long random string
   - `DEBUG` — `False`
   - `ALLOWED_HOSTS` — `your-backend-name.onrender.com`
   - `CORS_ALLOWED_ORIGINS` — your Vercel URL, e.g. `https://your-site.vercel.app` (add it after Step C)
   - `CSRF_TRUSTED_ORIGINS` — same as above
4. Deploy. Render will run `build.sh` (installs deps, migrates, seeds data) then start the server.
5. (Optional, for real persistence) Add a free Render Postgres instance and set `DATABASE_URL` — the
   default is SQLite, which works fine since all the resume content is reseeded on every deploy, but
   contact-form messages won't survive a redeploy unless you attach Postgres.

### Step C — Deploy the frontend on Vercel (free)

1. Go to [vercel.com](https://vercel.com) → **New Project** → import the same GitHub repo.
2. Set:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add environment variable:
   - `VITE_API_URL` — `https://your-backend-name.onrender.com/api`
4. Deploy. Vercel gives you a free `your-site.vercel.app` URL (custom domains are free to attach too).
5. Go back to Render and update `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` with your real Vercel
   URL, then redeploy the backend.

That's it — a live, free, full-stack portfolio, with the backend as the single source of truth for
your content and the frontend animated with Framer Motion.

---

## Project structure

```
backend/
  portfolio_api/       Django project settings, urls, wsgi
  api/                 models, serializers, views, admin, seed command
frontend/
  src/
    components/        Hero, Skills, Projects, Contact, etc.
    data/fallbackData.js  offline fallback copy of your resume content
    api.js              fetch helpers with fallback + timeout
```
