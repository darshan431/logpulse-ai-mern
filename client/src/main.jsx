import React from "react";
import ReactDOM from "react-dom/client";
import { Activity, AlertTriangle, Database, Pause, Play, Radio, Server, Zap } from "lucide-react";
import "./styles.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:5000";

function MetricCard({ label, value, note, icon: Icon }) {
  return (
    <article className="metric-card">
      <div className="metric-icon">
        <Icon size={18} />
      </div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </article>
  );
}

function LogLine({ log }) {
  const date = new Date(log.createdAt || Date.now());

  return (
    <div className={`log-line ${log.level.toLowerCase()}`}>
      <span>{date.toLocaleTimeString("en-IN", { hour12: false })}</span>
      <b>{log.level}</b>
      <span>
        {log.service}: {log.message}
      </span>
    </div>
  );
}

function App() {
  const [logs, setLogs] = React.useState([]);
  const [incidents, setIncidents] = React.useState([]);
  const [metrics, setMetrics] = React.useState({
    logsPerMinute: 0,
    anomalyScore: 0,
    servicesWatched: 0,
    mttrSaved: "0 min",
    risk: "low"
  });
  const [paused, setPaused] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  async function loadInitialData() {
    const [logsResponse, incidentsResponse, metricsResponse] = await Promise.all([
      fetch(`${API_URL}/api/logs`),
      fetch(`${API_URL}/api/incidents`),
      fetch(`${API_URL}/api/metrics`)
    ]);

    setLogs(await logsResponse.json());
    setIncidents(await incidentsResponse.json());
    setMetrics(await metricsResponse.json());
  }

  async function injectIncident() {
    const response = await fetch(`${API_URL}/api/incidents/inject`, { method: "POST" });
    const incident = await response.json();
    setIncidents((current) => [incident, ...current].slice(0, 8));
    refreshMetrics();
  }

  async function refreshMetrics() {
    const response = await fetch(`${API_URL}/api/metrics`);
    setMetrics(await response.json());
  }

  React.useEffect(() => {
    loadInitialData().catch(console.error);
    const interval = setInterval(refreshMetrics, 4000);
    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    const socket = new WebSocket(WS_URL);

    socket.addEventListener("open", () => setConnected(true));
    socket.addEventListener("close", () => setConnected(false));
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);

      if (message.type === "log" && !paused) {
        setLogs((current) => [message.payload, ...current].slice(0, 80));
      }

      if (message.type === "incident") {
        setIncidents((current) => [message.payload, ...current].slice(0, 8));
        refreshMetrics();
      }
    });

    return () => socket.close();
  }, [paused]);

  const activeIncident = incidents[0];
  const riskLabel = metrics.risk === "critical" ? "Critical risk" : connected ? "Low risk" : "Offline";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">LP</div>
          <div>
            <strong>LogPulse AI</strong>
            <span>MERN diagnostics</span>
          </div>
        </div>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#stream">Live stream</a>
          <a href="#diagnosis">AI diagnosis</a>
          <a href="#architecture">Architecture</a>
        </nav>

        <div className="agent-card">
          <span className={connected ? "status-dot" : "status-dot offline"} />
          <div>
            <strong>{connected ? "Socket online" : "Socket offline"}</strong>
            <span>Express + WebSocket API</span>
          </div>
        </div>
      </aside>

      <main id="dashboard">
        <section className="topbar">
          <div>
            <p className="eyebrow">Full-stack log intelligence</p>
            <h1>Predict distributed system failures in real time.</h1>
          </div>
          <div className="actions">
            <button className="icon-button" type="button" onClick={() => setPaused((value) => !value)} title={paused ? "Resume stream" : "Pause stream"}>
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
            <button className="primary-button" type="button" onClick={injectIncident}>
              <Zap size={17} />
              Inject incident
            </button>
          </div>
        </section>

        <section className="metrics-grid">
          <MetricCard icon={Activity} label="Logs / min" value={metrics.logsPerMinute.toLocaleString("en-IN")} note="Live Express stream" />
          <MetricCard icon={AlertTriangle} label="Anomaly score" value={metrics.anomalyScore.toFixed(2)} note={metrics.risk === "critical" ? "Semantic shift detected" : "Normal drift"} />
          <MetricCard icon={Server} label="Services watched" value={metrics.servicesWatched} note="API, auth, billing, DB, queue" />
          <MetricCard icon={Radio} label="MTTR saved" value={metrics.mttrSaved} note="Estimated diagnosis time" />
        </section>

        <section className="workspace-grid">
          <article className="panel" id="stream">
            <div className="panel-header">
              <div>
                <p className="eyebrow">WebSocket ingestion</p>
                <h2>Live log stream</h2>
              </div>
              <span>{paused ? "Paused" : connected ? "Streaming" : "Disconnected"}</span>
            </div>
            <div className="terminal">
              {logs.map((log, index) => (
                <LogLine key={`${log.createdAt}-${index}`} log={log} />
              ))}
            </div>
          </article>

          <article className={`panel diagnosis-panel ${metrics.risk === "critical" ? "danger" : ""}`} id="diagnosis">
            <div className="panel-header">
              <div>
                <p className="eyebrow">AI diagnosis</p>
                <h2>Root cause summary</h2>
              </div>
              <span className={metrics.risk === "critical" ? "risk critical" : "risk"}>{riskLabel}</span>
            </div>
            <div className="diagnosis">
              <strong>{activeIncident?.title || "No active incident."}</strong>
              <p>
                {activeIncident?.summary ||
                  "LogPulse is watching for error bursts, latency spikes, service restarts, and unusual message embeddings."}
              </p>
              {activeIncident?.recommendation && <p className="recommendation">{activeIncident.recommendation}</p>}
            </div>
          </article>
        </section>

        <section className="architecture" id="architecture">
          <div>
            <p className="eyebrow">MERN architecture</p>
            <h2>How this project works</h2>
          </div>
          <div className="flow">
            <article>
              <Server size={22} />
              <strong>Node + Express</strong>
              <span>REST API handles metrics, logs, incidents, and demo incident injection.</span>
            </article>
            <article>
              <Radio size={22} />
              <strong>WebSocket stream</strong>
              <span>Backend pushes logs to the React dashboard without refreshing the page.</span>
            </article>
            <article>
              <Database size={22} />
              <strong>MongoDB</strong>
              <span>Mongoose models store log entries and incident summaries.</span>
            </article>
            <article>
              <Activity size={22} />
              <strong>React UI</strong>
              <span>Dashboard displays live logs, anomaly score, and AI root-cause guidance.</span>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
