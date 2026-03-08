---
sidebar_position: 3
---

# Gmail OAuth Integration

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Gmail API
4. Set redirect URI to:
```
http://localhost:8000/auth/callback/google
```
5. Copy your Client ID/Secret into `.env`

