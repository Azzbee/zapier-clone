# Zapier Clone

A full no-code workflow automation platform that lets users build multi-step workflows connecting popular SaaS tools. Features a visual workflow builder, webhook and polling triggers, conditional filters, background task execution, and connectors for five major platforms -- all containerized with Docker and deployed on Fly.io.

## The Problem

Teams use dozens of SaaS tools that don't talk to each other. Connecting them typically requires writing custom integration code or paying for expensive automation platforms. This project demonstrates that a full workflow automation engine -- triggers, actions, filters, and connectors -- can be built from scratch with a modern Python/React stack.

## Key Features

### Workflow Engine
- **Multi-step workflows**: Chain multiple actions in sequence
- **Webhook triggers**: Receive external events via HTTP endpoints
- **Polling triggers**: Periodically check services for new data via APScheduler
- **Conditional filters**: Add logic gates between workflow steps
- **Background execution**: All workflow runs processed asynchronously via Celery workers

### Connector Pack

Five production-ready connectors, each with auth, trigger, and action modules:

| Connector | Auth | Triggers | Actions |
|-----------|------|----------|---------|
| **Airtable** | API Key | New record, Updated record | Create record, Send message |
| **GitHub** | API Key | New event, Updated event | Create record, Send message |
| **Notion** | API Key | New event, Updated event | Create record, Send message |
| **Slack** | API Key | New event, Updated event | Send message, Create record |
| **Trello** | API Key | New event, Updated event | Create record, Send message |

Each connector follows a standardized structure:
```
connector/
├── metadata.json    # Name, description, auth type, events, actions
├── auth.js          # Authentication configuration
├── trigger.js       # How to poll for new data
└── action.js        # How to execute the action
```

### Gmail Integration
- Full OAuth2 flow for Gmail access
- Send emails as workflow actions
- Receive emails as workflow triggers

### Visual Builder
- React-based drag-and-drop workflow builder
- Step configuration UI for each connector
- Real-time workflow testing
- Execution log viewer

## Architecture

```
Zapier-Clone/
├── zapier_clone_dockerized_fullstack/
│   ├── backend/
│   │   ├── main.py              # FastAPI application
│   │   ├── core/
│   │   │   └── zap_engine.py    # Celery task definitions
│   │   └── Dockerfile
│   ├── frontend/
│   │   └── Dockerfile
│   ├── docker-compose.yml       # 4 services: backend, worker, redis, frontend
│   └── README.md
├── zapier_connectors_pack/      # 5 connector modules
│   ├── airtable/
│   ├── github/
│   ├── notion/
│   ├── slack/
│   └── trello/
├── zapier_frontend_deploy/      # Vercel/Netlify deployment config
├── zapier_fly_deploy/           # Fly.io deployment (backend)
│   ├── Dockerfile
│   ├── entrypoint.sh            # Starts both worker and API server
│   └── fly.toml
└── zapier_docs_site/            # Docusaurus documentation
    └── docs/
        ├── intro.md
        ├── gmail-oauth.md
        └── create-zap.md
```

### Service Architecture (Docker Compose)

```
                    +-----------+
                    |  Frontend |  :5173
                    |  (React)  |
                    +-----+-----+
                          |
                    +-----v-----+
                    |  Backend  |  :8000
                    | (FastAPI) |
                    +-----+-----+
                          |
              +-----------+-----------+
              |                       |
        +-----v-----+          +-----v-----+
        |   Redis    |  :6379  |  Celery   |
        |  (Queue)   |<------->|  Worker   |
        +-----------+          +-----------+
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React + Tailwind CSS (Vite) |
| **Backend** | FastAPI (Python 3.11) |
| **Task Queue** | Celery + Redis |
| **Scheduling** | APScheduler (polling triggers) |
| **Auth** | Google OAuth2 (Gmail) |
| **Containerization** | Docker + Docker Compose |
| **Deployment** | Fly.io (backend), Vercel/Netlify (frontend) |
| **Documentation** | Docusaurus |

## Getting Started

### Quick Start with Docker

```bash
cd zapier_clone_dockerized_fullstack

# Configure environment
cp backend/.env.example backend/.env
# Edit backend/.env with your API keys

# Start all services
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| Redis | localhost:6379 |

### Environment Variables

```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
CELERY_BROKER_URL=redis://localhost:6379/0
CELERY_RESULT_BACKEND=redis://localhost:6379/0
```

### Deploying to Fly.io

```bash
cd zapier_fly_deploy
fly auth login
fly launch --name zapier-clone-backend --port 8000
fly deploy
```

The `entrypoint.sh` starts both the Celery worker and FastAPI server in a single container:

```bash
celery -A core.zap_engine.app worker --loglevel=info &
uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Building a New Connector

Create a new directory under `zapier_connectors_pack/` with four files:

1. **metadata.json** -- Define connector name, auth type, events, and actions
2. **auth.js** -- Configure API key or OAuth credentials
3. **trigger.js** -- Implement data polling logic
4. **action.js** -- Implement action execution logic

## Documentation

A full Docusaurus documentation site is included at `zapier_docs_site/` with guides for:
- Platform introduction
- Gmail OAuth setup
- Creating your first Zap (workflow)

## Status

Complete -- fully functional with Docker deployment and Fly.io production config.
