# Bharat Resilience Intelligence (BRI) — FirmIndia AI

An AI-powered **Economic Resilience Decision Support Platform** designed to analyze economic indicators, forecast regional resilience scores, simulate critical supply chain shocks, and recommend policy interventions using a cooperative multi-agent architecture.

---

## 🏗️ Project Architecture

The application is structured into a decoupled Full-Stack layout:

1. **Frontend (`india-insights-hub-main/india-insights-hub-main`)**
   * **Stack**: Vite + React + TypeScript + TanStack Start (SSR) + Tailwind CSS + Radix UI + Recharts.
   * **Core Features**: Interactive workspaces, real-time analytics graphs, dynamic policy recommendations dashboard, and reports history.

2. **Backend (`FirmIndia-AI project`)**
   * **Stack**: FastAPI + LangGraph + LangChain + FAISS Vector Index + Scikit-Learn + Uvicorn.
   * **Core Features**: Serves the AI agent router and graph execution. A Trained Machine Learning model (`resilience_model_final.pkl`) is loaded to make predictions. Includes a standalone Streamlit UI (`app.py`).

---

## 🤖 Multi-Agent Orchestration

When a user submits an economic question, it is classified and routed across specializing agents:
* **Research Agent**: Integrates Wikipedia search and local knowledge files.
* **Prediction Agent**: Evaluates regional indicators and uses a trained regression model to forecast resilience.
* **Policy Agent**: Synthesizes unemployment statistics and risk profiles to draft policy actions.
* **Supply Chain Agent**: Simulates trade-tariff shocks (e.g., China supply drops) and maps exposure.
* **Gemini RAG**: Generates answers using Google Gemini (`gemini-2.5-flash`) mapped over retrieved research context.

---

## ⚡ Special Features Added

* **Local Auth & Database Fallback**: 
  * The frontend is built with Firebase Auth and Firestore.
  * **However**, if your Firebase project is unconfigured or offline, the app detects the failure and **automatically switches to a local demo fallback**. Users can register, log in, generate, view, and delete reports using their browser's local memory (`localStorage`) without setting up online databases.
* **Dynamic Backend URL**: The frontend is set up to accept the environment variable `VITE_API_URL` to easily connect to a deployed production backend.

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v18 or higher)
* **Python** (v3.10 or higher)

---

### 1. Backend Setup

Open a terminal in the root directory:

```bash
# Navigate to backend folder
cd "FirmIndia-AI project"

# Install Python requirements
pip install -r ../requirements.txt

# Add your Google Gemini API key to the .env file
# (Already set up in development)
# GEMINI_API_KEY=your_key_here

# Start the FastAPI server
python api.py
```
The backend will run on **`http://localhost:8000`**.

---

### 2. Frontend Setup

Open a second terminal in the root directory:

```bash
# Navigate to frontend folder
cd "india-insights-hub-main/india-insights-hub-main"

# Install node packages
npm install

# Run the development server
npm run dev
```
The frontend will run on **`http://localhost:8080`**.

---

## 🔗 Live Application Access
Once both servers are running:
* Open your browser and navigate to **[http://localhost:8080/](http://localhost:8080/)**.
* Go to the **AI Workspace** to run reports, or the **Reports** section to manage previously stored records.
