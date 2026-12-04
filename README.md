# PulseWorks AI — MERN Winter Internship

This repository contains my daily tasks, code, and notes from the **PulseWorks AI MERN Winter Internship** (24-Nov-2026 onwards).

## 📁 Folder Structure

The work is organized by day. Since the tasks from **Day 3 through Day 9** were completed in a single continuous project (the PulseWorks AI full-stack app), they are grouped together in one folder instead of separate per-day folders:


> **Note:** `Day 3 - 9` is a combined folder. It contains the work for **Day 3, Day 4, Day 5, Day 6, Day 7, Day 8, and Day 9** because these days built incrementally on the same PulseWorks AI application. Each day's topic is listed below for reference.

## 🗓️ Daily Tasks

### Day 1 — 24-Nov-26 (Tue) · Web Basics & JS
- Web flow, HTTP/S, JS for Java developers
- ES6+ arrow functions, Promises
- VS Code, Git CLI, repo setup
- ✅ Initialize `pulseworks-ai` repository, configure `.env.example`, build dynamic JS system banner component
- MCQ & Git setup verification

### Day 2 — 25-Nov-26 (Wed) · React & UI Security
- SPA principles, JSX XSS auto-escaping
- Tailwind CSS & Shadcn UI setup
- React component architecture
- ✅ Build responsive PulseWorks AI Dashboard layout shell with Navbar, Sidebar, and Task Card components
- MCQ & React Card coding task

### Day 3 — 26-Nov-26 (Thu) · State & Input Validation *(in `Day 3 - 9`)*
- `useState`, `useEffect` lifecycle
- React Hook Form + Zod validation
- Input sanitization vectors
- ✅ Build interactive Task Creation Form enforced with strict client-side Zod schemas
- MCQ & Zod Schema task

### Day 4 — 27-Nov-26 (Fri) · Routing & SSRF Prevention *(in `Day 3 - 9`)*
- React Router DOM configuration
- Axios setup with domain whitelisting
- Error boundary masking
- ✅ Add Workspace multi-page navigation (Tasks, Analytics, Settings) and consume an external API safely
- MCQ & Axios Router task

### Day 5 — 28-Nov-26 (Sat) · Express & Backend Security *(in `Day 3 - 9`)*
- Node.js & Express architecture
- REST API routes & Helmet.js headers
- Centralized error handling
- ✅ Build `pulseworks-backend` Express API with Helmet.js headers, CORS restriction, and global error middleware
- MCQ & Helmet Express task

> **Holiday Break — Sun, 29-Nov-2026:** Refactor PulseWorks UI with Zod & Helmet Express API; run `npm audit`.

### Day 6 — 30-Nov-26 (Mon) · MongoDB & NoSQL Defense *(in `Day 3 - 9`)*
- Mongoose schemas & data models
- Preventing NoSQL injection
- MongoDB Atlas connectivity
- ✅ Design Task & User Mongoose schemas; implement sanitized CRUD API routes in PulseWorks
- MCQ & Sanitized Query task

### Day 7 — 01-Dec-26 (Tue) · Full-Stack Sync & Uploads *(in `Day 3 - 9`)*
- Connecting React UI to Express API
- Multer file limits & extension check
- Cloudinary / AWS S3 integration
- ✅ Enable Task Attachment Uploads (5 MB image limit, Cloudinary HTTPS URL storage in MongoDB)
- MCQ & Multer Filter task

### Day 8 — 02-Dec-26 (Wed) · Auth & Access Control *(in `Day 3 - 9`)*
- Password hashing using `bcrypt.js`
- JWT tokens in HttpOnly cookies
- Role-based access control (RBAC)
- ✅ Implement User Registration, Login, HttpOnly JWT Auth, and Admin vs. Member RBAC
- MCQ & RBAC Middleware task

### Day 9 — 03-Dec-26 (Thu) · AI Integration & Key Safety *(in `Day 3 - 9`)*
- Gemini / OpenAI API integration
- Rate limiting via `express-rate-limit`
- Sanitizing AI output strings
- ✅ Add "AI Task Auto-Summarizer" feature with rate-limited backend proxy routes
- MCQ & Rate Limit task

## 🔐 Notes

- `.env` files are **not** committed (see `.gitignore`); only `.env.example` patterns are tracked.
- `node_modules/` is excluded from version control.
- Days 3–9 share a single codebase, so they live together in `Day 3 - 9`.

---

*Internship syllabus: WAPT B.8.2-3, B.4.2, C.1-C.2, B.10, D.4, B.5.1-4, B.3.1-4, C.3-C.5, A.1-8, B.1, B.2.4, D.3.*