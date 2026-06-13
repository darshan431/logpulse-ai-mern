# LogPulse AI MERN

![Status](https://img.shields.io/badge/status-hackathon--ready-0f766e)
![Stack](https://img.shields.io/badge/stack-MERN-38bdf8)

LogPulse AI is a MERN full-stack hackathon project for distributed log analysis and predictive fault diagnostics.

## Stack

- **MongoDB**: stores logs and incident summaries
- **Express.js**: REST API for logs, metrics, and incident actions
- **React.js**: live diagnostics dashboard
- **Node.js**: backend runtime and WebSocket log stream
- **WebSocket**: real-time log updates from backend to frontend

## Project Structure

```txt
logpulse-ai-mern/
  client/   React + Vite dashboard
  server/   Express + MongoDB + WebSocket API
```

## Local Setup

Requirements:

- Node.js 20+
- npm
- Optional: MongoDB local server or MongoDB Atlas connection string

Install dependencies:

```bash
npm run install:all
```

Create backend environment file:

```bash
copy server\.env.example server\.env
```

Create frontend environment file:

```bash
copy client\.env.example client\.env
```

Run the full MERN app:

```bash
npm run dev
```

Open:

```txt
http://localhost:5173
```

Backend API:

```txt
http://localhost:5000/api/health
```

## MongoDB Options

For quick demo, use local MongoDB:

```env
MONGO_URI=mongodb://127.0.0.1:27017/logpulse_ai
```

For deployment, use MongoDB Atlas:

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/logpulse_ai
```

If MongoDB is not connected, the backend automatically falls back to in-memory demo mode so the project still works during presentation.

## Demo Flow

1. Start the app and show the WebSocket status as online.
2. Explain that Express is pushing logs to React in real time.
3. Click **Inject incident**.
4. Show the error cluster appearing in the log stream.
5. Explain the AI diagnosis: payment API timeout, checkout latency spike, and queue dead-letter growth are linked into one root cause.
6. Open the architecture section and explain MERN deployment.

## Deployment

### Frontend

Deploy `client` to Vercel or Netlify.

Set environment variables:

```env
VITE_API_URL=https://your-backend-url.onrender.com
VITE_WS_URL=wss://your-backend-url.onrender.com
```

### Backend

Deploy `server` to Render, Railway, or Fly.io.

Set environment variables:

```env
PORT=5000
CLIENT_ORIGIN=https://your-frontend-url.vercel.app
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/logpulse_ai
```

### Database

Use MongoDB Atlas:

1. Create a free cluster.
2. Create a database user.
3. Allow network access from your deployment provider.
4. Paste the connection string into `MONGO_URI`.

## GitHub Checklist

- `.gitignore` keeps dependencies, builds, logs, and secrets out of Git.
- `.env.example` files document required local and deployment variables.
- `package-lock.json` files are committed for reproducible installs.
- GitHub Actions runs install, audit, and frontend build checks on push and pull request.

## Judge Explanation

"LogPulse AI is a MERN-based predictive diagnostics platform. Node and Express receive and simulate high-throughput distributed logs, MongoDB stores log and incident data, React visualizes real-time system health, and the diagnostic layer groups abnormal error patterns into a root-cause summary so engineers can respond before downtime spreads."
