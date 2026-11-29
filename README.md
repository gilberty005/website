# gilbertworld.com

Personal website. React frontend + small Express API for the contact form.

## Structure

```
website/
├── frontend/                 # React app (Create React App + Tailwind)
│   ├── public/               # Static assets, index.html
│   └── src/
│       ├── components/       # Navbar, Header, Footer, voronoi background
│       ├── pages/            # One folder per route (home, portfolio, projects, blog, ...)
│       ├── config/           # routes.js (paths), constants.js (experience/project/blog data)
│       ├── utils/            # api.js (backend client), motion.js (animations)
│       └── assets/           # Images used by the site
└── backend/                  # Express API (contact form email via Resend)
    ├── server.js             # Entry point
    └── src/
        ├── config/           # Env loading
        ├── middleware/       # CORS, rate limiting, helmet
        ├── routes/           # /api/contact, /api/health
        └── services/         # Resend email sending
```

## Deployment

- **Frontend** — Cloudflare Pages, auto-deploys from `main` on GitHub → https://gilbertworld.com.
  The API URL is injected at build time via the `REACT_APP_API_URL` env var set in the
  Cloudflare dashboard (points at the Railway backend).
- **Backend** — Railway, deploys from this repo (`backend/`, config in `railway.json`).
  Needs `RESEND_API_KEY`, `FRONTEND_URL`, and `PORT` set in Railway.

Secrets live only in untracked `.env` files and the hosting dashboards — never commit them.

## Local development

```bash
# Frontend (http://localhost:3000)
cd frontend
npm install
npm start          # needs frontend/.env with REACT_APP_API_URL=http://localhost:3001

# Backend (http://localhost:3001)
cd backend
npm install
cp env.example .env   # then fill in RESEND_API_KEY
npm run dev
```
