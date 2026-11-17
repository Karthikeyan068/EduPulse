# EduPulse

Adaptive learning engine and AI tutoring platform built with **FastAPI**, **React (Vite + Tailwind CSS)**, **Supabase**, and **Google Gemini**.

## Features

- **Adaptive Quiz Engine**: Dynamic difficulty adjustment and knowledge tracking across domains (Computer Science / DSA, Mathematics, Data Science, Mechanical Engineering).
- **AI Master Tutor ("Pulse")**: Conversational tutoring powered by Gemini (`gemini-2.5-flash`) with pedagogical guidance and retry/fallback handling.
- **Role-Based Dashboards**: Separate Student and Teacher dashboards with classroom creation, join codes, enrollments, and intervention analytics via Supabase.
- **Diagnostic Onboarding**: Initial skill calibration and personalized topic recommendations.

## Project Structure

- `backend/` — FastAPI server, adaptive session/knowledge tracing services, Gemini AI tutor service, and datasets.
- `frontend/` — React + Vite + Tailwind CSS client with Supabase auth and analytics visualizations.
- `screenshots/` — Application screenshots.
- `supabase_schema.sql` — PostgreSQL schema and Row-Level Security (RLS) policies for `profiles`, `classrooms`, and `enrollments`.
- `run_edupulse.ps1` / `run_edupulse.sh` — Convenience scripts to launch backend and frontend servers.

## Screenshots

![Dashboard](screenshots/Screenshot%202026-12-07%20235345.png)

## Quick Start

### 1. Database Setup (Supabase)
Run [supabase_schema.sql](supabase_schema.sql) in your Supabase project's **SQL Editor**.

### 2. Environment Variables
- **`frontend/.env`**:
  ```env
  VITE_SUPABASE_URL=your_supabase_project_url
  VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
  ```
- **`backend/.env`**:
  ```env
  GEMINI_API_KEY=your_gemini_api_key
  ```

### 3. Run Locally
**Backend:**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend:**
```powershell
cd frontend
npm install
npm run dev -- --port 5173
```

Open `http://localhost:5173/` in your browser.
