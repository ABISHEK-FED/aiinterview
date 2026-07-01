<<<<<<< HEAD
# AI Interviewer

MERN stack + Groq AI technical interview simulator.

## Features

- JWT authentication (register / login)
- Create interviews by role and difficulty
- **Resume upload** (PDF/TXT) — AI asks personalized questions
- **Streaming AI responses** — real-time typing effect in chat
- Interview history, score, and feedback
- Deploy-ready (Render + Vercel)

## Tech Stack

- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose, Multer
- **AI:** Groq API (Llama 3.3 70B)

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Groq API key — [console.groq.com](https://console.groq.com/)

### Backend

```bash
cd server
cp .env.example .env
# Edit .env with MONGO_URI, JWT_SECRET, GROQ_API_KEY
npm install
npm run dev
```

Server runs at `http://localhost:5000`

### Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

App runs at `http://localhost:5173`

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| POST | `/api/interviews` | Start interview (multipart, optional resume) |
| GET | `/api/interviews` | List interviews |
| GET | `/api/interviews/:id` | Get interview |
| PATCH | `/api/interviews/:id/complete` | End interview |
| GET | `/api/chat/:interviewId` | Get messages |
| POST | `/api/chat/:interviewId` | Send message (non-streaming) |
| POST | `/api/chat/:interviewId/stream` | Send message (SSE streaming) |

## Deployment

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for step-by-step Render + Vercel setup.

Quick summary:
- **Backend:** Render (`server/` root, `npm start`)
- **Frontend:** Vercel (`client/` root, `VITE_API_URL` → Render API)
- Set `CLIENT_URL` on Render to your Vercel URL for CORS
=======
# aiinterview
>>>>>>> 5655a615ebc2ec8f8b4f94ff548f645dab760010
