# Abinesh R — 3D MERN Developer Portfolio

A production-ready, interactive 3D MERN stack developer portfolio featuring a procedural Three.js / React Three Fiber 3D laptop showcase, Framer Motion & GSAP animations, and a secure Express + MongoDB + Nodemailer backend.

---

## Architecture Overview

```text
├── client/                     # React + Vite + Tailwind CSS + Three.js Frontend
│   ├── public/
│   │   ├── Abinesh_R_Resume.pdf
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/         # Navbar, Footer, Button, SectionTitle, Loader, CustomCursor, TiltCard, TechIcon
│   │   ├── data/               # portfolioData.js (centralized verified profile & optional asset slots)
│   │   ├── hooks/              # useActiveSection, usePrefersReducedMotion, useTypewriter
│   │   ├── sections/           # Hero, About, Skills, Projects, Education, Certifications, Publication, Contact
│   │   ├── services/           # api.js (contact form API client)
│   │   └── three/              # Laptop3D.jsx, ParticleField.jsx
│   ├── .env.example
│   └── vercel.json
│
└── server/                     # Node.js + Express + Mongoose + Nodemailer Backend
    ├── config/db.js
    ├── controllers/contactController.js
    ├── middleware/errorMiddleware.js
    ├── models/Contact.js
    ├── routes/contactRoutes.js
    ├── .env.example
    └── server.js
```

---

## Local Development Setup

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Backend Environment (`server/.env`)
Copy `server/.env.example` to `server/.env` and fill in your values:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/abinesh_portfolio
CLIENT_URL=http://localhost:5173

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
CONTACT_RECEIVER_EMAIL=abinesh26060@gmail.com
```
> **Note on Gmail SMTP**: Use a Google Account **App Password** (16 characters) with 2-Step Verification enabled. Never commit `server/.env` to Git.

### 3. Run Locally
Start the backend (requires MongoDB running locally or MongoDB Atlas URI):
```bash
npm run dev:server
```
Start the frontend (in a separate terminal):
```bash
npm run dev:client
```
Frontend runs on `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:5000`.

---

## Updating Assets & Optional Links

All portfolio content and optional URLs live in `client/src/data/portfolioData.js`:
- **Resume PDF**: Replace `client/public/Abinesh_R_Resume.pdf` with your latest exported resume PDF (keep the exact filename).
- **Project Repositories / Live Demos / Screenshots**: Update `repoUrl`, `liveUrl`, or `screenshotUrl` in `PROJECTS`.
- **Certification Images / Verification Links**: Update `imageUrl` or `credentialUrl` in `CERTIFICATIONS`.
- **Research Paper Link**: Update `paperUrl` in `PUBLICATION`.

---

## Production Build & Deployment

### Build Frontend Locally
```bash
npm --prefix client run build
```
The production bundle is generated in `client/dist/`.

### 1. Database — MongoDB Atlas
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write access and whitelist network access (`0.0.0.0/0` for Render, or Render's outbound IPs).
3. Copy the connection string:
   `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/abinesh_portfolio?retryWrites=true&w=majority`

### 2. Backend — Render
1. Push this repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) connected to your GitHub repo.
3. Configure:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add Environment Variables in Render:
   - `NODE_ENV=production`
   - `MONGO_URI=<your MongoDB Atlas URI>`
   - `CLIENT_URL=https://<your-vercel-domain>.vercel.app`
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=587`
   - `SMTP_SECURE=false`
   - `SMTP_USER=<your SMTP email>`
   - `SMTP_PASS=<your SMTP app password>`
   - `CONTACT_RECEIVER_EMAIL=abinesh26060@gmail.com`
5. Verify health endpoint: `GET https://<your-render-service>.onrender.com/api/health`.

### 3. Frontend — Vercel
1. Import the GitHub repository into [Vercel](https://vercel.com).
2. Configure:
   - **Root Directory**: `client`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add Environment Variable in Vercel:
   - `VITE_API_URL=https://<your-render-service>.onrender.com`
4. Deploy and update `CLIENT_URL` on Render to match your live Vercel URL.

