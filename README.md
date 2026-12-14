# 🚀 LogPulse AI – Distributed Log Analysis & Predictive Fault Diagnostics

**An AI-powered, real-time log monitoring and predictive fault diagnostics platform built using the MERN stack.**

LogPulse AI helps developers and DevOps engineers monitor distributed application logs, identify abnormal error patterns, analyze incidents and understand potential root causes through an interactive real-time dashboard.

The platform simulates distributed system log activity and groups related errors into meaningful diagnostic insights, helping engineers investigate application failures more efficiently.

---

## 📌 1. Problem Statement

Modern applications generate large volumes of logs across multiple services and infrastructure components.

Identifying critical errors, understanding their relationships and diagnosing potential system failures manually can be time-consuming.

LogPulse AI addresses this problem by providing a centralized platform that:

- Collects and displays application logs.
- Monitors system activity in real time.
- Identifies critical errors and abnormal patterns.
- Groups related failures into incident clusters.
- Provides diagnostic insights and possible root causes.
- Helps engineers understand application health.

## ✨ 2. Key Features

### 📊 Real-Time Monitoring Dashboard
- Interactive dashboard displaying system health.
- Live log updates using WebSockets.
- Real-time incident notifications.
- Error, warning and informational log statistics.
- Visual representation of system activity.

### 📁 Distributed Log Analysis
- Receive and process application log events.
- Categorize logs based on severity.
- Identify error patterns across different services.
- Display logs in a centralized interface.

### 🤖 AI-Powered Predictive Diagnostics
- Analyze abnormal log patterns.
- Identify relationships between related errors.
- Generate root-cause summaries.
- Provide diagnostic insights to help engineers investigate failures.

### 🚨 Incident Management
- Identify critical incident patterns.
- Group related errors into incident clusters.
- Display incident summaries.
- Provide an interactive incident investigation workflow.

### 🔄 WebSocket Integration
- Establish real-time communication between backend and frontend.
- Stream incoming log events without manually refreshing the page.
- Update dashboard information dynamically.

### 📈 System Analytics
- Visualize log distribution.
- Monitor error trends.
- Track critical events.
- Display system health information.

---

## 🛠️ 3. Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | Stores logs and incident information |
| Express.js | Backend REST API development |
| React.js | Interactive frontend dashboard |
| Node.js | Backend runtime environment |
| WebSocket | Real-time log communication |
| Vite | Frontend development and build tool |
| JavaScript | Application development |
| npm | Package management |
| Git & GitHub | Version control |

---

## 🏗️ 4. Application Architecture

LogPulse AI follows a modular MERN architecture.

```text
             React Frontend
                   |
                   |
             Axios / HTTP
                   |
                   |
          Express.js REST APIs
                   |
             Node.js Backend
                   |
          ---------------------
          |                   |
       MongoDB             WebSocket
          |                   |
     Log Storage         Real-Time Events
          |                   |
          ---------------------
                   |
             Diagnostic Layer
                   |
          Incident Identification
                   |
             Root Cause Summary
```

### Architecture Explanation

**Frontend – React.js**
- Displays the monitoring dashboard.
- Visualizes incoming log events.
- Provides incident investigation interfaces.
- Communicates with backend APIs.

**Backend – Node.js and Express.js**
- Handles incoming API requests.
- Processes log-related operations.
- Manages incident information.
- Handles WebSocket communication.

**Database – MongoDB**
- Stores application logs.
- Maintains incident summaries.
- Supports retrieval of historical information.

**Real-Time Communication – WebSocket**
- Pushes log updates from backend to frontend.
- Keeps the dashboard synchronized with incoming events.

---

## 📂 5. Project Structure

```text
logpulse-ai-mern/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── assets/
│   │   └── App.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── .env.example
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── websocket/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── package.json
├── .gitignore
└── README.md
```

*Note: The structure above represents the intended module organization. Adjust directory names to match the actual repository.*

---

## ⚙️ 6. Installation and Setup

### Prerequisites

Install the following:

- Node.js 20 or later.
- npm.
- MongoDB local server or MongoDB Atlas account.
- Git.
- Visual Studio Code.

### Step 1: Clone the Repository

```bash
git clone https://github.com/darshan431/logpulse-ai-mern.git
```

```bash
cd logpulse-ai-mern
```

### Step 2: Install Dependencies

```bash
npm run install:all
```

### Step 3: Configure Environment Variables

Create backend environment file:

**Windows PowerShell:**

```powershell
Copy-Item server/.env.example server/.env
```

Create frontend environment file:

```powershell
Copy-Item client/.env.example client/.env
```

Configure backend `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/logpulse_ai
CLIENT_ORIGIN=http://localhost:5173
```

Configure frontend `.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
```

Use your actual environment variable names if they differ from these examples.

### Step 4: Start the Application

From the root directory:

```bash
npm run dev
```

### Step 5: Access the Application

Frontend:

http://localhost:5173

Backend Health Check:

http://localhost:5000/api/health

---

## 🗄️ 7. MongoDB Configuration

LogPulse AI uses MongoDB to store application logs and incident summaries.

Two database configuration options are supported.

**Option 1: Local MongoDB**

```env
MONGO_URI=mongodb://127.0.0.1:27017/logpulse_ai
```

**Option 2: MongoDB Atlas**

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/logpulse_ai
```

If MongoDB is unavailable, the backend supports an in-memory demonstration mode.

In-memory mode is intended for demonstrations and does not provide persistent storage. Data may be lost when the backend restarts.

---

## 🔄 8. Application Workflow

The application follows this workflow:

1. Backend receives or generates distributed application log events.
2. Node.js processes incoming log information.
3. Express APIs manage log and incident-related operations.
4. MongoDB stores logs and incident summaries when connected.
5. WebSocket broadcasts real-time log updates.
6. React receives and displays incoming events.
7. The diagnostic layer identifies related abnormal patterns.
8. The dashboard displays incident information and root-cause summaries.

### Demo Scenario

Consider a payment service experiencing performance problems.

The application simulates related events:

- Payment API timeout.
- Checkout latency spike.
- Queue dead-letter growth.

LogPulse AI groups these related events into an incident and presents a diagnostic summary suggesting a possible common root cause.

---

## 🧪 9. Testing and Debugging

Testing is important to ensure the application works reliably.

The following areas should be verified:

| Test Area | Validation |
|---|---|
| Backend Health | Verify API server availability |
| Database | Verify MongoDB connectivity |
| REST APIs | Validate request and response handling |
| WebSocket | Verify real-time log delivery |
| Log Processing | Verify log categorization |
| Incident Analysis | Verify incident grouping and summaries |
| Frontend | Verify dashboard updates |
| Error Handling | Verify behavior during invalid requests and database failures |

### Manual Testing

Use Postman to test backend REST APIs.

Verify:
- Successful API responses.
- Invalid request handling.
- Database operations.
- Error responses.
- WebSocket connectivity.

Run available automated tests before submission and document the actual results.

---

## 🤖 10. AI-Assisted Development Using Code0

During development, Code0, the VS Code extension, was used as an AI-assisted development tool to support application understanding, implementation, debugging and code improvement.

The following five development activities describe how Code0 can be documented in this project.

### Activity 1: Project Architecture and Code Understanding

**Task:** Understand the existing MERN project structure and identify the responsibilities of frontend and backend modules.

**How Code0 helped:**
- Assisted in understanding the project architecture.
- Helped identify the responsibilities of React components and Express routes.
- Suggested improvements to code organization.

**Independent Verification:**
Reviewed the generated suggestions and checked the actual project structure and module dependencies.

**Outcome:**
Improved understanding of the application architecture and component responsibilities.

### Activity 2: React Component Development

**Task:** Develop and improve dashboard components.

**How Code0 helped:**
- Assisted in creating reusable React components.
- Suggested improvements to component structure.
- Helped with state management and UI debugging.

**Independent Verification:**
Ran the frontend locally and verified component rendering, dashboard interactions and API integration.

**Outcome:**
Improved frontend organization and dashboard functionality.

### Activity 3: Express REST API Development

**Task:** Develop and improve backend API endpoints.

**How Code0 helped:**
- Assisted with Express route implementation.
- Suggested controller-level improvements.
- Helped structure API request and response handling.
- Assisted in identifying backend errors.

**Independent Verification:**
Tested the endpoints and verified their responses using Postman.

**Outcome:**
Improved API organization and backend request handling.

### Activity 4: MongoDB Integration

**Task:** Improve database connectivity and data operations.

**How Code0 helped:**
- Assisted with MongoDB configuration.
- Helped understand Mongoose models and database operations.
- Suggested improvements to database error handling.

**Independent Verification:**
Verified database connectivity and checked whether log and incident records were correctly stored and retrieved.

**Outcome:**
Improved understanding of MongoDB integration and database operations.

### Activity 5: Debugging and Testing

**Task:** Identify and resolve application issues.

**How Code0 helped:**
- Assisted in identifying frontend and backend errors.
- Suggested debugging approaches.
- Helped review API communication.
- Suggested improvements to error handling.

**Independent Verification:**
Restarted the application, reproduced relevant workflows and checked the final behavior.

**Outcome:**
Improved application stability and confidence in the implemented functionality.

*Important: These activities should be included as completed development experiences only after actually performing them using Code0. Replace or adjust the descriptions to accurately reflect your interactions, suggestions and verification results.*

---

## 🔐 11. Security and Configuration

The project follows these configuration practices:

- Environment variables for sensitive configuration.
- `.gitignore` to exclude environment files and dependencies.
- `.env.example` to document required configuration.
- Separate frontend and backend configuration.
- MongoDB connection strings are not committed to GitHub.

Never publish database credentials or API keys.

---

## 🚀 12. Deployment

The application can be deployed using separate frontend and backend hosting services.

**Frontend:**
- Vercel
- Netlify

**Backend:**
- Render
- Railway
- Fly.io

**Database:**
- MongoDB Atlas

Configure production environment variables:

Backend:

```env
PORT=5000
CLIENT_ORIGIN=https://your-frontend-url.vercel.app
MONGO_URI=your_mongodb_atlas_connection_string
```

Frontend:

```env
VITE_API_URL=https://your-backend-url.onrender.com
VITE_WS_URL=wss://your-backend-url.onrender.com
```

Ensure the hosting provider supports persistent WebSocket connections and configure CORS appropriately.

---

## 📸 13. Application Screenshots

Add screenshots of the following application pages:

1. Main Dashboard.
2. Real-Time Log Monitoring.
3. Incident Analysis.
4. Root Cause Diagnostic Summary.
5. Application Architecture.

Screenshots can be stored in a `screenshots/` directory.

Example:

```text
screenshots/
    dashboard.png
    log-monitoring.png
    incident-analysis.png
    architecture.png
```

---

## ⚠️ 14. Known Limitations

- The current application uses simulated log events for demonstration rather than integrating directly with production infrastructure.
- Diagnostic results depend on the implemented analysis logic and available log information.
- Predictive diagnostics should be treated as investigation assistance, not guaranteed root-cause identification.
- In-memory demonstration mode does not preserve data after backend restarts.
- Production-scale distributed log ingestion and monitoring integrations can be added in future versions.

---

## 🔮 15. Future Enhancements

- Integration with AWS CloudWatch.
- Integration with Prometheus and Grafana.
- Advanced anomaly detection.
- Automated incident notifications.
- Role-based access control.
- Historical log analytics.
- Production infrastructure monitoring.
- Advanced AI-powered root-cause analysis.

---16.screenshot of the result
<img width="1080" height="650" alt="WhatsApp Image 2026-12-14 at 11 51 12 PM" src="https://github.com/user-attachments/assets/0687368f-70ec-4f7a-9d3a-1842f82596c7" />


## 👨‍💻 17. Developer

**Darshan B S**

Software Developer Intern Candidate

GitHub: https://github.com/darshan431

---

## 📄 18. License

This project is developed for educational purposes and technical assessment demonstration.
