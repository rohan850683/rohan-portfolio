# Rohan — Full-Stack MERN Developer Portfolio

A production-ready, full-stack developer portfolio built with React (Vite + Tailwind) on the frontend and
Express + MongoDB on the backend. Includes a working contact system with email notifications and a
JWT-protected admin dashboard for managing enquiries.

The admin dashboard also includes a MongoDB-backed **Portfolio Editor**. After signing in, Rohan can update his
profile photo, bio, contact links, skills, projects, education, certifications, learning journey and services without
editing source files. Saved changes appear on the public portfolio automatically.

The protected **Animation Settings** screen also lets the admin enable or disable motion, choose the reveal style,
speed and intensity, and control staggered cards, hover movement, ambient background motion, the desktop cursor,
the opening loader and reduced-motion accessibility behavior. These choices are stored in MongoDB too.

The protected **Resume Manager** lets the admin upload or replace the live PDF resume from a phone or computer.
The file is validated as a PDF, limited to 5 MB, stored in MongoDB and served automatically to every Resume button
on the public portfolio. Future resume changes do not require a source-code edit or redeploy.

## Monorepo structure

```
portfolio/
├── frontend/     React + Vite + Tailwind CSS (public site + admin dashboard)
└── backend/      Express + MongoDB REST API
```

## Tech stack

**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, React Router, Axios, Lucide icons, PWA plugin
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Nodemailer, Helmet, express-rate-limit

---

## 1. Prerequisites

- Node.js 18+ and npm
- A MongoDB database — the free tier at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) works well
- A Gmail account (for sending contact-form emails via an App Password), or a [Resend](https://resend.com) account

---

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:

- `MONGO_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` — generate one with `openssl rand -base64 48`
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — credentials for your first admin login
- `EMAIL_USER` / `EMAIL_PASS` — a Gmail address and an [App Password](https://myaccount.google.com/apppasswords)
  (requires 2FA enabled on the Gmail account), or set `USE_RESEND=true` and provide `RESEND_API_KEY`
- `CLIENT_URL` / `ADMIN_URL` — the frontend origin (`http://localhost:5173` for local dev)

Create your admin account (run once):

```bash
npm run seed:admin
```

Start the API:

```bash
npm run dev
# Server running on http://localhost:5000
```

Check it's alive: `GET http://localhost:5000/api/health`

---

## 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
```

Set `VITE_API_URL` in `.env` to your backend URL (`http://localhost:5000/api` for local dev).

```bash
npm run dev
# Site running on http://localhost:5173
```

Visit the admin dashboard at `http://localhost:5173/admin/login` using the email/password you seeded above.

### Using the Portfolio Editor

1. Sign in at `http://localhost:5173/admin/login`
2. Click **Portfolio Editor** on the enquiry dashboard
3. Edit any section and click **Save Changes**
4. Open or refresh `http://localhost:5173` to see the saved content

The profile-photo uploader accepts JPG, PNG or WebP images smaller than 1 MB. Other project and certificate images can
be supplied as public URLs. Portfolio content is stored in the same MongoDB database configured by `MONGO_URI`; only
the authenticated admin can update it. If the API is temporarily unavailable, the frontend uses its bundled default
content rather than rendering an empty site.

### Using Animation Settings

1. Sign in and click **Animation Settings** on the dashboard, or open `http://localhost:5173/admin/animations`
2. Use the live preview to choose a reveal style, speed and motion intensity
3. Enable or disable individual effects and click **Save Animation Settings**
4. Refresh the public portfolio to verify the saved animation profile

Animation updates use the protected `PATCH /api/portfolio/animations` endpoint and do not overwrite the editable
profile or project content. The public site follows the visitor's reduced-motion system preference by default.

### Using the Resume Manager

1. Sign in and click **Resume Manager** on the dashboard, or open `http://localhost:5173/admin/resume`
2. Choose a PDF smaller than 5 MB from your phone or computer
3. Click **Upload Live Resume** (or **Replace Live Resume** after the first upload)
4. Preview the current file, then use a public Resume button to verify the download

The upload uses the protected `PUT /api/portfolio/resume` endpoint. The current PDF is available publicly from
`GET /api/portfolio/resume`, while its metadata is admin-only at `GET /api/portfolio/resume/meta`. Replacing a
resume overwrites the previous database record so the public URL stays stable.

### Adding your assets

- Resume fallback: optionally place a PDF in `frontend/public/` as `resume-rohan.pdf`; once a PDF is uploaded through
  Resume Manager, the database-backed version takes priority automatically
- Certificate images: drop them into `frontend/public/certs/` matching the filenames in
  `src/data/certifications.js`
- Project screenshots: replace the placeholder preview block in
  `src/components/ui/ProjectCard.jsx` with an `<img>` once you have screenshots

All personal content (bio, skills, projects, certifications, timeline, services) lives in
`frontend/src/data/*.js` — edit those files to update the site without touching component code.

---

## 4. MongoDB setup (Atlas quick start)

1. Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Under **Database Access**, create a user with a strong password
3. Under **Network Access**, add your IP (or `0.0.0.0/0` for development/Render deploys)
4. Copy the connection string from **Connect → Drivers**, and paste it into `MONGO_URI` in `backend/.env`,
   replacing `<username>`, `<password>`, and the database name

---

## 5. Email setup

**Option A — Gmail (default):**
1. Enable 2-Step Verification on the Gmail account
2. Generate an App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Set `EMAIL_USER` to the Gmail address and `EMAIL_PASS` to the generated App Password

**Option B — Resend:**
1. Sign up at [resend.com](https://resend.com) and grab an API key
2. Set `USE_RESEND=true` and `RESEND_API_KEY` in `backend/.env`

Every contact-form submission triggers two emails: a notification to you (`EMAIL_TO`) and an automatic
confirmation to the sender.

---

## 6. Deployment

### Backend → Render

1. Push this repo to GitHub
2. On [Render](https://render.com), create a new **Web Service** pointed at the `backend/` folder
   (or use the included `backend/render.yaml` blueprint)
3. Build command: `npm install` · Start command: `npm start`
4. Add all the environment variables from `.env.example` in the Render dashboard
5. After the first deploy, run `npm run seed:admin` once via Render's shell (or run it locally against
   the production `MONGO_URI`) to create your admin account

### Frontend → Vercel

1. On [Vercel](https://vercel.com), import the same repo and set the **root directory** to `frontend/`
2. Framework preset: Vite
3. Add environment variable `VITE_API_URL` pointing to your deployed Render backend, e.g.
   `https://your-backend.onrender.com/api`
4. Deploy — `vercel.json` is already configured for client-side routing (so `/admin/dashboard` doesn't 404 on refresh)

Once both are live, update `CLIENT_URL` / `ADMIN_URL` in the backend's environment variables to your
production Vercel URL so CORS allows requests from it.

---

## 7. Project structure reference

```
backend/
├── config/db.js              MongoDB connection
├── data/                      Default portfolio content
├── models/                    Contact.js, Admin.js, Portfolio.js, Resume.js
├── controllers/               contactController.js, adminController.js, portfolioController.js
├── routes/                    contactRoutes.js, adminRoutes.js, portfolioRoutes.js
├── middleware/                auth.js, errorHandler.js, rateLimiter.js
├── utils/                      sendEmail.js, validators.js, seedAdmin.js
└── server.js

frontend/src/
├── components/
│   ├── layout/                Navbar, Footer, Loader, CustomCursor, WhatsAppButton
│   ├── sections/               Hero, About, Skills, Projects, Education, Certifications,
│   │                             Experience, Services, Contact
│   ├── ui/                     SectionHeading, ProjectCard, Modal, ContactForm, AmbientBackground
│   └── admin/                  ProtectedRoute, StatsCards, EnquiryTable
├── context/                    ThemeContext, AdminAuthContext, PortfolioContext
├── data/                       profile.js, skills.js, projects.js, certifications.js, journey.js, services.js
├── hooks/                      useActiveSection.js, usePortfolioAnimations.js
├── pages/                      Home.jsx, AdminLogin.jsx, AdminDashboard.jsx, PortfolioEditor.jsx,
│                               AnimationSettings.jsx, ResumeManager.jsx
├── utils/                      api.js, animationSettings.js
└── App.jsx / main.jsx
```

## 8. Security notes

- Secrets are never committed — only `.env.example` files are tracked; real `.env` files are gitignored
- Passwords are hashed with bcrypt; sessions use short-lived JWTs
- Contact endpoint is rate-limited, input-validated, sanitized (NoSQL-injection and XSS guards), and has a
  duplicate-submission check plus a honeypot field on the frontend
- Admin routes are protected by JWT middleware; login attempts are separately rate-limited
- Helmet sets secure HTTP headers; CORS is restricted to configured origins only

## 9. License

Personal project — content and code belong to Rohan. Feel free to reuse the structural patterns for your own
portfolio, but please swap in your own personal details and project data.
