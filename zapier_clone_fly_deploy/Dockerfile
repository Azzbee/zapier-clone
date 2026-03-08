FROM python:3.11-slim

WORKDIR /app

COPY . /app

RUN pip install --upgrade pip && \
    pip install fastapi uvicorn celery redis python-dotenv requests apscheduler firebase-admin

CMD ["./entrypoint.sh"]
