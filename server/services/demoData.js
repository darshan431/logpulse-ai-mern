export const normalLogs = [
  ["INFO", "api-gateway", "request completed route=/v1/orders status=200 latency=82ms"],
  ["INFO", "auth-service", "token refreshed user_scope=student-demo ttl=3600"],
  ["INFO", "billing-worker", "invoice queue drained batch=48 duration=410ms"],
  ["WARN", "cache", "redis miss ratio above baseline keyspace=session"],
  ["INFO", "mongo-writer", "time-series bucket flushed logs=512 compression=ok"],
  ["INFO", "model-service", "embedding batch scored records=128 drift=0.12"],
  ["WARN", "queue", "consumer lag rising partition=2 lag=391"]
];

export const incidentLogs = [
  ["ERROR", "payment-api", "upstream timeout provider=stripe latency=5041ms retry=3"],
  ["ERROR", "queue", "dead-letter spike topic=payments.failed count=87"],
  ["WARN", "api-gateway", "p95 latency crossed threshold route=/checkout latency=1840ms"],
  ["ERROR", "mongo-writer", "write conflict detected collection=transactions retryable=true"],
  ["ERROR", "model-service", "semantic shift detected cluster=checkout-errors score=0.91"]
];

export const memoryStore = {
  logs: [],
  incidents: []
};

export function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function createDemoLog(incidentMode = false) {
  const [level, service, message] = pick(incidentMode && Math.random() > 0.25 ? incidentLogs : normalLogs);
  return {
    level,
    service,
    message,
    anomalyScore: incidentMode ? 0.82 + Math.random() * 0.14 : 0.1 + Math.random() * 0.18,
    createdAt: new Date()
  };
}

export function createDemoIncident() {
  return {
    title: "Checkout failure risk detected",
    severity: "critical",
    services: ["payment-api", "api-gateway", "queue", "model-service"],
    summary:
      "The AI engine found a semantic cluster across payment-api, queue, and api-gateway logs. Error bursts started after checkout latency crossed the p95 threshold, then dead-letter messages increased.",
    recommendation: "Enable fallback payment provider, scale payment workers, and inspect MongoDB transaction write conflicts.",
    status: "active",
    createdAt: new Date()
  };
}
