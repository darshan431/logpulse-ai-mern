import "dotenv/config";
import cors from "cors";
import express from "express";
import http from "http";
import { WebSocketServer } from "ws";
import { connectDatabase } from "./db.js";
import { LogEntry } from "./models/LogEntry.js";
import { createApiRouter } from "./routes/api.js";
import { createDemoLog, memoryStore } from "./services/demoData.js";

const app = express();
const server = http.createServer(app);
const port = process.env.PORT || 5000;
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const databaseEnabled = await connectDatabase();
const allowedOrigins = new Set([clientOrigin, "http://localhost:5173", "http://127.0.0.1:5173"]);

let incidentMode = false;

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`Origin not allowed by CORS: ${origin}`));
    }
  })
);
app.use(express.json());

const wss = new WebSocketServer({ server });

function broadcast(type, payload) {
  const message = JSON.stringify({ type, payload });
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(message);
    }
  });
}

function broadcastIncident(incident) {
  incidentMode = true;
  broadcast("incident", incident);

  setTimeout(() => {
    incidentMode = false;
  }, 14000);
}

app.use("/api", createApiRouter({ databaseEnabled, broadcastIncident }));

wss.on("connection", (socket) => {
  socket.send(
    JSON.stringify({
      type: "status",
      payload: {
        message: "LogPulse stream connected",
        database: databaseEnabled ? "mongodb" : "memory-demo"
      }
    })
  );
});

async function emitLog() {
  const log = createDemoLog(incidentMode);
  let savedLog = log;

  if (databaseEnabled) {
    savedLog = await LogEntry.create(log);
  } else {
    memoryStore.logs.unshift(log);
    memoryStore.logs = memoryStore.logs.slice(0, 250);
  }

  broadcast("log", savedLog);
}

setInterval(() => {
  emitLog().catch((error) => console.log(error.message));
}, 700);

server.listen(port, () => {
  console.log(`LogPulse API running on http://localhost:${port}`);
});
