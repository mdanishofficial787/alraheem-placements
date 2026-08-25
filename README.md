# AL Raheem Technologies — Freelance Talent Marketplace

Full-stack clone inspired by the provided design (landing page, hire developers, developer profile, find jobs, job details, dashboard).

**Stack:** React (Vite) + Node.js/Express + MongoDB (Mongoose)

---

## 📁 Project Structure

```
alraheem-technologies/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── components/   # Navbar, DeveloperCard, JobCard
│   │   ├── pages/         # LandingPage, HireDevelopers, DeveloperProfile,
│   │   │                   FindJobs, JobDetails, Dashboard
│   │   ├── data/           # mockData.js (fallback/sample data)
│   │   ├── api.js          # Axios instance -> /api
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/          # Node.js + Express + MongoDB backend
    ├── config/db.js
    ├── models/       # User, Developer, Job, Application
    ├── routes/       # auth, developers, jobs, applications
    ├── server.js
    ├── seed.js        # populate DB with sample developers/jobs
    └── package.json
```

---

## 🚀 Setup & Run

### 1. Backend (Node.js + Express + MongoDB)

```bash
cd server
npm install
cp .env.example .env
# .env mein apna MONGO_URI aur JWT_SECRET set karein
npm run dev
```

MongoDB local chalane ke liye `mongod` run karein, ya MongoDB Atlas ka connection string `.env` mein daalein.

**Sample data load karne ke liye:**
```bash
node seed.js
```

Server `http://localhost:5000` par chalega.

### 2. Frontend (React + Vite)

```bash
cd client
npm install
npm run dev
```

Frontend `http://localhost:5173` par chalega, aur `/api` requests automatically backend (port 5000) ko proxy hongi (vite.config.js mein set hai).

---

## 🔌 API Endpoints

| Method | Endpoint                  | Description                |
|--------|----------------------------|-----------------------------|
| POST   | /api/auth/register         | Register user               |
| POST   | /api/auth/login            | Login user                  |
| GET    | /api/developers             | List / search developers    |
| GET    | /api/developers/:id         | Get single developer        |
| POST   | /api/developers             | Create developer profile    |
| PUT    | /api/developers/:id         | Update developer profile    |
| DELETE | /api/developers/:id         | Delete developer profile    |
| GET    | /api/jobs                   | List / search jobs          |
| GET    | /api/jobs/:id                | Get single job              |
| POST   | /api/jobs                    | Create job posting          |
| PUT    | /api/jobs/:id                 | Update job posting          |
| DELETE | /api/jobs/:id                  | Delete job posting          |
| GET    | /api/applications                | List applications          |
| POST   | /api/applications                | Apply to a job              |
| PUT    | /api/applications/:id             | Update application status  |
| GET    | /api/companies                     | List companies              |
| POST   | /api/companies                     | Register a company/buyer    |
| GET    | /api/requirements                  | List job requirements       |
| POST   | /api/requirements                  | Submit a job requirement    |
| GET    | /api/requirements/:id/matches       | Get matching developers for a requirement |

---

## 🎨 Pages (matching the design)

1. **Landing Page** — Hero, trusted companies, categories, why-choose-us, how it works
2. **Hire Developers** — Search + filters sidebar + registered developer cards
3. **Developer Profile** — About, skills, education, portfolio, CV link, hire/message actions
4. **Employee Registration** (`/register-employee`) — Full profile form: contact info, skills, technologies, experience, education, portfolio/projects, CV link. On submit, the profile appears on Hire Developers.
5. **Company Registration** (`/register-company`) — Company details + job requirement form (skills needed, experience, budget, description). On submit, redirects to a matches page.
6. **Requirement Matches** (`/requirements/:id/matches`) — Shows registered developers ranked by how many required skills they match, with matched skills highlighted.
7. **Find Jobs** — Search + job list
8. **Job Details** — Full description, requirements, benefits, apply button
9. **Dashboard** — Sidebar nav, stats cards, recent applications, messages, earnings chart

### End-to-end flow implemented
- **Employee Registration → Employee Profile → Employee Listing/Hire Page**: A developer fills out `/register-employee`, their profile is saved and immediately visible on `/hire-developers` and at `/developers/:id`.
- **Buyer/Company Registration → Submit Requirements → View Suitable Employees**: A company fills out `/register-company` (their info + the role/skills they need), then is redirected to `/requirements/:id/matches` which lists registered developers ranked by matching skills.

---

## 📝 Notes

- **Data storage (frontend demo mode):** Employee profiles, companies, and requirements are currently stored in the browser's `localStorage` (see `client/src/utils/storage.js`) so the whole flow works instantly without needing MongoDB running. The skill-matching logic (`findMatches`) also runs client-side.
- **Switching to the live backend:** The backend already has matching models/routes (`Company`, `Requirement`, `/api/requirements/:id/matches`, etc.). To wire the frontend to real data, replace the calls in `storage.js` with `api.js` (axios) calls to these endpoints instead of `localStorage`.
- Passwords are hashed with bcrypt; auth uses JWT (7 day expiry).
- Update the color theme in `client/src/index.css` (`:root` CSS variables) if you want to adjust the palette.

