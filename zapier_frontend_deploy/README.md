# 🌐 Deploying the Frontend

## 🚀 Vercel
1. Go to https://vercel.com/import
2. Import your GitHub repo
3. Set these environment variables:

```
VITE_API_URL=https://zapier-clone-backend.fly.dev
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
```

4. Deploy!

## ☁️ Netlify
1. Go to https://app.netlify.com/
2. Create a new site from GitHub
3. Add the same environment variables
4. Use build command: `npm run build`
5. Publish directory: `dist/`

Netlify handles routing using `_redirects` and Vercel with `vercel.json`.

---
You're now live! 🌍
