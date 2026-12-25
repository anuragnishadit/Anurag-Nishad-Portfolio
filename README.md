# Anurag Nishad — Interactive 3D MERN Stack Developer Portfolio

A futuristic, interactive 3D full-stack portfolio built with **React (Vite)**, **Three.js / React Three Fiber / Drei**, **Framer Motion**, **GSAP**, **Node.js**, **Express.js**, and **MongoDB**.

## Links
- **LinkedIn:** https://www.linkedin.com/in/anurag-nishad-b77149372
- **GitHub:** https://github.com/anuragnishadit

## Key Features
- **Interactive 3D Hero Workspace:** Procedural floating 3D laptop with live animated coding screen, floating REST API editor panel, orbiting React/Node/MongoDB/Express/JavaScript nodes, glowing programming symbols, particles, and mouse parallax (with automatic WebGL fallback & mobile optimization).
- **Custom 3D Background:** Depth-layered neon particle field, floating wireframe geometry, perspective grid floor, and smooth camera parallax.
- **3D Tilt Glassmorphism Cards:** Used across About, Skills, Experience, Projects, Education, Resume, and Contact sections.
- **Scroll-Driven 3D Timelines:** Animated vertical timelines for Experience and Education.
- **Full MERN Backend Preserved:**
  - `POST /api/contact` — Saves contact messages (including optional `subject` field) to MongoDB.
  - `GET /api/projects` — Loads portfolio projects from MongoDB with fallback defaults.
  - `POST /api/auth/login` & `/admin` dashboard — Protected JWT admin portal to view and manage contact messages.
  - Configurable multi-origin CORS support (`CLIENT_URL` comma-separated, normalized trailing slashes).
- **Resume Support:** One-click PDF download and in-page preview modal.
- **Dark / Light Theme:** Smooth toggle with persistent `localStorage` state.
- **SEO & Performance:** Lazy-loaded 3D canvases with `Suspense`, reduced-motion support, structured JSON-LD data, Open Graph tags, and dynamic `sitemap.xml` generation when `VITE_SITE_URL` is configured.

## Project Structure
```text
Anurag-Portfolio/
├── backend/
│   ├── middleware/auth.js
│   ├── models/ (Admin.js, Contact.js, Project.js)
│   ├── routes/ (auth.js, contact.js, projects.js)
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── public/ (images/, resume/, logo.svg, robots.txt, site.webmanifest)
    └── src/
        ├── components/
        │   ├── HeroScene3D.jsx
        │   ├── LoadingScreen.jsx
        │   ├── ProjectVisual.jsx
        │   ├── ThreeBackground.jsx
        │   ├── TiltCard3D.jsx
        │   └── WebGLErrorBoundary.jsx
        ├── pages/ (Home.jsx, Admin.jsx)
        ├── sections/Sections.jsx
        ├── api.js
        ├── App.jsx
        ├── data.js
        ├── index.css
        ├── main.jsx
        └── seo.js
```

## Local Setup

### 1. Backend
```bash
cd backend
npm install
```
Configure `backend/.env` with:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
CLIENT_URL=http://localhost:5173
PORT=5000
```
Start the backend:
```bash
npm run seed   # optional: seed default projects
npm run dev    # or npm start
```

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

To build for production:
```bash
npm run build
npm run preview
```

## Deployment
- **Backend (Render / Railway):** Root `backend`, start command `npm start`, configure `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `CLIENT_URL` (e.g. `https://anurag-nishad-portfolio.vercel.app`).
- **Frontend (Vercel / Netlify):** Root `frontend`, build command `npm run build`, output directory `dist`, set `VITE_API_URL` to your deployed backend URL and optional `VITE_SITE_URL` to your deployed frontend URL.

## Updating Content
- **Profile, skills, experience, education, default projects:** edit `frontend/src/data.js`
- **Photo:** replace `frontend/public/images/profile.jpeg`
- **Resume:** replace `frontend/public/resume/Anurag_Nishad_Resume.pdf`
