# Deployment Guide — Render + Vercel

Deploy the **backend on Render** and the **frontend on Vercel**.

---

## Prerequisites

- GitHub repo with this project pushed
- [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (free tier works)
- [Groq API key](https://console.groq.com/)
- [Render](https://render.com/) account
- [Vercel](https://vercel.com/) account

---

## 1. MongoDB Atlas

1. Create a free cluster
2. Database Access → create user with password
3. Network Access → allow `0.0.0.0/0` (or Render IPs)
4. Connect → copy connection string:
   ```
   mongodb+srv://<user>:<password>@cluster.mongodb.net/ai-interviewer
   ```

---

## 2. Backend — Render

### Option A: Blueprint (render.yaml)

1. Push repo to GitHub
2. Render Dashboard → **New** → **Blueprint**
3. Connect repo — Render reads `render.yaml` at root
4. Set secret env vars when prompted:
   - `MONGO_URI`
   - `GROQ_API_KEY`
   - `CLIENT_URL` (set after Vercel deploy, e.g. `https://your-app.vercel.app`)

### Option B: Manual Web Service

1. **New** → **Web Service** → connect repo
2. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Runtime:** Node

3. Environment variables:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `5000` |
| `MONGO_URI` | Your Atlas connection string |
| `JWT_SECRET` | Long random string |
| `GROQ_API_KEY` | Your Groq key |
| `CLIENT_URL` | Vercel frontend URL |

4. Deploy → note your API URL: `https://ai-interviewer-api.onrender.com`

5. Test health endpoint:
   ```
   GET https://your-api.onrender.com/api/health
   ```

---

## 3. Frontend — Vercel

1. Vercel Dashboard → **Add New** → **Project**
2. Import GitHub repo
3. Settings:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

4. Environment variable:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://your-api.onrender.com/api` |

5. Deploy → note URL: `https://your-app.vercel.app`

---

## 4. Final CORS Update

Go back to **Render** → your backend service → **Environment**:

```
CLIENT_URL=https://your-app.vercel.app
```

Redeploy the backend so CORS allows your Vercel domain.

---

## 5. Local vs Production

| | Local | Production |
|---|-------|------------|
| Frontend | `http://localhost:5173` | `https://your-app.vercel.app` |
| Backend | `http://localhost:5000` | `https://your-api.onrender.com` |
| API URL env | `VITE_API_URL=http://localhost:5000/api` | `VITE_API_URL=https://your-api.onrender.com/api` |

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| CORS error | Set `CLIENT_URL` on Render to exact Vercel URL (no trailing slash) |
| 401 on API | Check JWT token; re-login after deploy |
| MongoDB timeout | Whitelist `0.0.0.0/0` in Atlas Network Access |
| Stream not working | Ensure Render plan supports SSE (free tier works; cold starts may delay first token) |
| Resume upload fails | File must be PDF or TXT, max 5MB |

---

## Optional: Custom Domain

- **Vercel:** Project Settings → Domains
- **Render:** Service Settings → Custom Domain
- Update `CLIENT_URL` and `VITE_API_URL` accordingly
