#!/bin/bash

# Start Celery worker in background
celery -A core.zap_engine.app worker --loglevel=info &

# Start FastAPI
uvicorn main:app --host 0.0.0.0 --port $PORT
