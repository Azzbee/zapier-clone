# Zapier Clone – Fullstack Automation Platform

A full-featured Zapier-style automation builder with support for:
- Multi-step workflows
- Webhook and polling triggers
- Conditional filters
- Gmail integration (OAuth2)
- Logs and background task queue (Celery + Redis)

## 🔧 Features
- FastAPI backend
- React frontend with TailwindCSS
- Celery for background task execution
- Redis queue
- APScheduler for polling
- OAuth2 for Gmail

## 📦 Stack
- Frontend: React + Tailwind
- Backend: FastAPI + Celery + Redis
- DB: In-memory (switchable to PostgreSQL)
- Queue: Redis

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/zapier-clone
cd zapier-clone
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
docker-compose up --build
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Access the App
- Backend: http://localhost:8000
- Frontend: http://localhost:5173

## ✅ TODO
- Add user auth (Firebase/Auth0)
- Create connector library for 10+ apps
- Deploy via Fly.io

---
Built by Kerrian 🚀
