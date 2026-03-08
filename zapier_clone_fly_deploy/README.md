# 🚀 Fly.io Deployment – Zapier Clone Backend

## 🧭 How to Deploy

1. Install Fly CLI: https://fly.io/docs/hands-on/install-flyctl/
2. Authenticate:
```bash
fly auth login
```
3. Launch the app (first time only):
```bash
fly launch --name zapier-clone-backend --port 8000
```

4. Deploy:
```bash
fly deploy
```

Done! Your API will be live at:
```
https://zapier-clone-backend.fly.dev
```

## 📦 What's included
- `Dockerfile` for FastAPI + Celery
- `entrypoint.sh` to launch both services
- `fly.toml` preconfigured

