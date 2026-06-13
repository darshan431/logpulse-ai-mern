import express from "express";
import { Incident } from "../models/Incident.js";
import { LogEntry } from "../models/LogEntry.js";
import { createDemoIncident, memoryStore } from "../services/demoData.js";

export function createApiRouter({ databaseEnabled, broadcastIncident }) {
  const router = express.Router();

  router.get("/health", (_request, response) => {
    response.json({
      ok: true,
      database: databaseEnabled ? "mongodb" : "memory-demo"
    });
  });

  router.get("/logs", async (_request, response) => {
    const logs = databaseEnabled
      ? await LogEntry.find().sort({ createdAt: -1 }).limit(80).lean()
      : memoryStore.logs.slice(0, 80);

    response.json(logs);
  });

  router.get("/incidents", async (_request, response) => {
    const incidents = databaseEnabled
      ? await Incident.find().sort({ createdAt: -1 }).limit(20).lean()
      : memoryStore.incidents.slice(0, 20);

    response.json(incidents);
  });

  router.get("/metrics", async (_request, response) => {
    const logs = databaseEnabled ? await LogEntry.find().sort({ createdAt: -1 }).limit(100).lean() : memoryStore.logs;
    const activeIncident = databaseEnabled
      ? await Incident.findOne({ status: "active" }).sort({ createdAt: -1 }).lean()
      : memoryStore.incidents.find((incident) => incident.status === "active");

    const anomalyScore =
      logs.length === 0 ? 0.18 : logs.slice(0, 20).reduce((sum, log) => sum + log.anomalyScore, 0) / Math.min(logs.length, 20);

    response.json({
      logsPerMinute: activeIncident ? 28600 : 18420 + Math.floor(Math.random() * 1200),
      anomalyScore: Number(anomalyScore.toFixed(2)),
      servicesWatched: 12,
      mttrSaved: activeIncident ? "7 min" : "31 min",
      risk: activeIncident ? "critical" : "low"
    });
  });

  router.post("/incidents/inject", async (_request, response) => {
    const incident = createDemoIncident();
    let savedIncident = incident;

    if (databaseEnabled) {
      savedIncident = await Incident.create(incident);
    } else {
      memoryStore.incidents.unshift(incident);
    }

    broadcastIncident(savedIncident);
    response.status(201).json(savedIncident);
  });

  return router;
}
