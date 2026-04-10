# 🏛️ Civic & Government Transparency Platform

> A full-stack FastAPI backend combining **Blockchain**, **Agentic AI (Agentic AI Framework)**, **RAG Chatbot**, **Data Science**, and **Indian Language Support** to fight corruption and empower citizens.

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [All Features](#all-features)
   - [Authentication & User Management](#1-authentication--user-management)
   - [Complaint Management System](#2-complaint-management-system)
   - [AI & Machine Learning](#3-ai--machine-learning)
   - [Agentic AI — Agentic AI Framework ReAct Engine](#4-agentic-ai--langgraph-react-engine)
   - [RAG Chatbot](#5-rag-chatbot--retrieval-augmented-generation)
   - [Blockchain Integration](#6-blockchain-integration-polygon)
   - [Land Records System](#7-land-records-system)
   - [Government Contracts & Budget](#8-government-contracts--budget)
   - [RTI (Right to Information)](#9-rti-right-to-information)
   - [Project Intelligence Engine](#10-project-intelligence-engine)
   - [State Overview Dashboard](#11-state-overview-dashboard)
   - [Indian Language & Voice Support](#12-indian-language--voice-support)
   - [Analytics & Data Science](#13-analytics--data-science)
   - [Security & Access Control](#14-security--access-control)
3. [API Endpoints Summary](#api-endpoints-summary)
4. [User Roles & Permissions](#user-roles--permissions)
5. [Tech Stack](#tech-stack)
6. [Setup & Installation](#setup--installation)
7. [Deployment](#deployment-on-railway)
8. [Project Structure](#project-structure)

---

## Overview

This is a government transparency and civic grievance platform built for India. It combines cutting-edge AI with blockchain immutability to ensure that citizen complaints, land records, government contracts, and public budgets are tamper-proof, traceable, and actionable.

---

## All Features

### 1. Authentication & User Management

- **JWT-based Authentication** — Secure login with JSON Web Tokens (HS256 algorithm)
- **User Registration** — Citizens, officers, admins, and auditors can register with email + password
- **Role-Based Access Control (RBAC)** — Four roles: `citizen`, `officer`, `admin`, `auditor` with granular permission enforcement across every endpoint
- **Profile Management** — Users can view their own profile, role, and token balance
- **Aadhaar Hash Storage** — Aadhaar numbers are SHA-256 hashed and never stored raw
- **Preferred Language Setting** — Each user stores their preferred Indian language for localized responses
- **Password Hashing** — bcrypt hashing for all passwords
- **Production Safety Guard** — Server refuses to start in production if the default `SECRET_KEY` is detected

---

### 2. Complaint Management System

- **Multi-category Complaint Submission** — Roads, water, electricity, garbage, sewage, streetlight, encroachment, corruption, and more
- **Photo Attachment** — Citizens can upload images (up to 10 MB) with their complaint; validated before storing
- **AI Photo Verification** — Uploaded images are automatically verified using Vision AI to confirm relevance to the complaint category
- **Auto Severity Classification** — AI classifies each complaint as `low`, `medium`, `high`, or `urgent`
- **Auto Department Routing** — AI determines which government department should handle each complaint
- **Duplicate Detection** — AI flags complaints that are duplicates of existing ones
- **Geolocation Support** — Latitude, longitude, address, district, and state fields for precise location tagging
- **Anonymous Complaints** — Citizens can choose to file anonymously
- **Multi-language Complaints** — Complaints can be submitted in any of 10+ supported Indian languages
- **Blockchain Anchoring** — Every complaint is hashed and stored on Blockchain blockchain for tamper-proof audit trail
- **Complaint Status Tracking** — Full lifecycle: `pending → verified → assigned → in_progress → resolved → rejected`
- **Status Update History** — Every status change is logged with timestamp, officer ID, and note
- **AI-generated Officer Notes** — When an officer updates a complaint status, AI drafts an official government response note automatically
- **Citizen Token Rewards** — Citizens earn 10 reward tokens for every complaint submitted
- **Paginated Complaint Listing** — Filterable by status, category, district, and severity with pagination
- **Background Project Intelligence** — After each complaint is filed, the system asynchronously fetches linked government projects and news in the background without blocking the response
- **Heatmap Data** — GPS-tagged complaints are exposed as heatmap data points for map visualization

---

### 3. AI & Machine Learning

- **Vision AI Complaint Verification** — Uses Cloud AI's vision capability to verify that complaint photos match the reported category (e.g., confirms a pothole photo is actually a road issue)
- **NLP Severity Classifier** — Analyzes complaint description and category text to assign a severity level
- **Department Auto-Router** — Maps complaint categories to the correct government department using AI
- **Duplicate Complaint Detector** — Identifies whether a new complaint is a duplicate of an existing open one
- **AI Government Response Generator** — Generates official-sounding government response notes for officers
- **Corruption Risk Scoring** — AI Engine analyzes department-wise spending patterns and complaint history to produce a corruption risk score with reasoning
- **Predictive Infrastructure Maintenance** — AI predicts which infrastructure elements (roads, water pipes, etc.) are likely to fail based on complaint frequency patterns
- **Dual AI Backend Support** — Seamlessly switches between Cloud AI (configurable) and a local LLM backend based on whether `AI_API_KEY` is set

---

### 4. Agentic AI — Agentic AI Framework ReAct Engine

- **Full Agentic AI Framework StateGraph** — A typed, multi-node agentic workflow using `StateGraph` with conditional edges and immutable state
- **ReAct Loop (Reason + Act)** — The agent reasons, selects tools, observes results, and loops until it reaches a final answer
- **AI Language Model as Reasoning Engine** — Uses `LLM integration library` to power the agent's decision-making
- **MCP-style Tool Registry** — All tools follow the Model Context Protocol (MCP) convention with strict JSON schemas:
  - `search_government_projects` — Queries data.gov.in for real live projects in a district
  - `search_news` — Fetches RSS news feeds related to a complaint topic
  - `verify_image_ai` — Calls Vision AI to validate a complaint photo
  - `compute_blockchain_hash` — Computes SHA-256 hash for blockchain anchoring
  - `classify_complaint` — AI classification of category, severity, and department
  - `check_similar_complaints` — Searches DB for duplicate/similar complaints
  - `route_to_department` — Determines correct department routing
- **Agent Pipeline Nodes:**
  - `intake` — Parses and validates complaint input
  - `classify` — AI classifies category, severity, department
  - `tool_caller` — AI Tool Framework tool-calling with ReAct loop
  - `blockchain_node` — Writes hash to Blockchain or DB fallback
  - `escalation` — Rule-based + AI escalation check
  - `response_gen` — Final AI response generation
- **Auto-Assign Complaints** — Agent scans pending complaints and auto-assigns them to officers by department
- **Auto-Escalation** — Agent detects SLA breaches and recommends escalation with reasoning
- **Draft Official Responses** — Agent drafts complete official government responses for specific complaints
- **Policy Q&A** — Citizens can ask policy questions and receive real AI LLM answers (not keyword matching)
- **Budget Anomaly Detection** — Agent scans all budget entries and flags anomalies (overspending, unusual patterns)
- **Full Audit Trail** — Every agent step and tool call is recorded in `agent_steps` and `tool_calls_made` lists

---

### 5. RAG Chatbot — Retrieval-Augmented Generation

- **Persistent Chat Sessions** — Sessions stored in SQLite/PostgreSQL and survive server restarts
- **Multiple Named Sessions** — Each user can have multiple named sessions (e.g., "my water complaint", "RTI queries")
- **Full Conversation History** — Every message is saved with timestamp, model used, and RAG chunks referenced
- **Vector DB Vector Store** — Local persistent vector database (no separate server required)
- **Embedding Models** — Supports `local embedding model` via Local AI or hash-based fallback if Local AI is unavailable
- **Built-in Indian Government Knowledge Base** — Pre-seeded with:
  - RTI Act 2005 full guide
  - CPGRAMS grievance portal guide
  - National helplines and emergency contacts
  - Swachh Bharat Mission details
  - PMAY housing scheme info
  - Jal Jeevan Mission (JJM) water supply scheme
  - PMGSY rural road scheme
  - PM Kisan agricultural scheme
  - Smart Cities Mission details
  - Jan Dhan Yojana financial inclusion info
  - Ayushman Bharat health scheme
  - MGNREGS rural employment scheme
  - Consumer complaint forum procedures
  - Electricity Act complaint procedures
- **Dynamic Complaint Indexing** — Resolved complaints can be indexed into the RAG knowledge base so future similar complaints get better answers
- **RAG Debug Endpoint** — Directly query the vector store to see exactly which chunks would be retrieved for any query
- **Context-Aware Retrieval** — Sessions can be pre-seeded with district, state, and category to bias RAG retrieval for location-specific answers
- **Source Attribution** — Every chatbot response includes the RAG chunks and sources that were used to generate the answer
- **Local AI Status Check** — Endpoint to diagnose local AI setup and confirm which models are available
- **Admin KB Rebuild** — Admin-only endpoint to rebuild the entire knowledge base in the background

---

### 6. Blockchain Integration (Blockchain)

- **Blockchain Testnet Support** — Configured for Blockchain Testnet with mainnet-ready architecture
- **Complaint Hashing** — SHA-256 hash of every complaint description is anchored on-chain
- **Land Record NFTs** — Land records are minted as NFTs with `nft_token_id` for tamper-proof ownership proof
- **Government Contract Hashing** — Contract documents are hashed and stored on-chain
- **Budget Entry Hashing** — Budget allocations and spending are hashed on-chain
- **Transaction Verification** — Any blockchain transaction hash can be verified via API
- **SHA-256 Hash Computation** — Utility endpoint to compute a hash of any document content
- **Network Status** — Live endpoint to check blockchain network connectivity and status
- **DB-hash Fallback** — When no private key is configured (dev mode), hashes are stored in the database instead of on-chain, with zero code changes required
- **Multi-Contract Support** — Separate contract addresses for `Platform`, `LandRegistry`, and `ComplaintRegistry`

---

### 7. Land Records System

- **Land Record Registration** — Admins register land records with survey number, owner name, area, district, state, and coordinates
- **Aadhaar-Linked Ownership** — Owner's Aadhaar is stored as a SHA-256 hash for privacy-preserving identity linking
- **Document Hash Storage** — SHA-256 hash of the original land document is stored for integrity verification
- **Blockchain Anchoring** — Each land record is anchored on Blockchain and assigned an NFT token ID
- **Dispute Flagging** — Records can be marked as disputed for legal proceedings
- **Survey Number Search** — Fast lookup by survey number
- **Geolocation** — Latitude and longitude stored for GIS integration
- **Ownership Verification** — Dedicated endpoint to verify a record's blockchain transaction hash
- **Admin-Only Updates** — Only admins can create or update land records

---

### 8. Government Contracts & Budget

**Contracts:**
- Create, list, and retrieve government contracts with department, contractor, value, dates, and tender number
- Document hash stored on blockchain for contract integrity
- Status lifecycle: `active`, `completed`, `cancelled`
- Admin-only creation; all roles can view

**Budget:**
- Create department budget entries with fiscal year, category, allocated amount
- Track spending updates throughout the year
- Blockchain hash on every entry
- Anomaly flag (`is_anomaly`) set by the AI budget anomaly scanner
- Officers can update spending; admins manage full budget lifecycle

---

### 9. RTI (Right to Information)

- **File RTI Requests** — Citizens can file RTI requests specifying department, subject, and description
- **Status Tracking** — Full lifecycle: `submitted → processing → responded → rejected`
- **Auto Due Date** — System calculates the 30-day response due date per RTI Act 2005
- **Officer Response** — Officers/admins can submit formal written responses
- **Role-based Visibility** — Citizens only see their own RTIs; officers and admins see all

---

### 10. Project Intelligence Engine

- **Real Government Project Matching** — Queries the live `data.gov.in` Open Government Data API to find government projects matching the complaint's district and category
- **Live News Fetching** — Fetches RSS news feeds from public news RSS feeds related to the complaint topic
- **AI Intelligence Report** — AI generates a structured intelligence report including:
  - Executive summary
  - Risk level (`low`, `medium`, `high`, `critical`)
  - Risk reason and corruption flags
  - Contractor information
  - Financial information (allocated vs. released funds)
  - Timeline analysis
  - Key findings list
  - Citizen advisory message
  - Government action recommendations (admin/officer/auditor only)
- **Auto-linked on Complaint Filing** — Project intelligence is automatically triggered in the background every time a complaint is filed
- **Standalone Analysis Endpoint** — Any title/description/location can be analyzed independently of a complaint
- **Complaint-linked Intelligence** — Retrieve intelligence for any existing complaint by ID
- **Project Search** — Search data.gov.in directly by district, state, and category
- **Role-gated Intelligence** — Corruption flags and government action recommendations are only visible to admin, officer, and auditor roles

---

### 11. State Overview Dashboard

Live data from real public government APIs — no mock data. Graceful degradation if an API is down.

- **Finance & Budget** — State-wise finance and budget data
- **Interactive Map Data** — State coordinates and district data for map rendering
- **Population Data** — State population statistics from government sources
- **Police & Traffic** — Police helplines, traffic data, emergency contacts
- **Leadership** — Current Chief Minister, Governor, and key state officials
- **Local Industries** — Major industries and economic data for each state
- **Government Schemes** — Active central and state government welfare schemes
- **Services Guide** — Official government service portals (DigiLocker, UMANG, India.gov.in, MyGov, CPGRAMS, eDistrict) with helplines
- **Exams & Jobs** — Government exam schedules and recruitment notifications
- **Elections** — Election commission data and voter services
- **Transport** — State transport services, bus, rail, and road data
- **Water Supply (JJM)** — Jal Jeevan Mission household tap connection data by state
- **Housing Schemes** — PMAY and state housing scheme progress data
- **Power & Outages** — Electricity supply data and outage reporting
- **Schools** — School enrollment and education data
- **Dam Status** — Dam water level and storage data
- **Full Overview** — Single endpoint to fetch all 15+ sections at once
- **Selective Overview** — Query only the sections you need via `?sections=population,leadership`
- **28 Indian States Supported** — All major states with state codes mapped

---

### 12. Indian Language & Voice Support

- **10+ Indian Languages** — Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, Urdu, Assamese, and English
- **Text Translation** — Translate any text to a supported Indian language via Translation API (1,000 words/day free tier) or Official Multilingual API
- **Official Multilingual API Ready** — Architecture supports plugging in the Government of India's official Multilingual API multilingual API
- **Voice-to-Complaint** — Convert a voice transcript (text from speech-to-text) into a structured complaint (title, description, category, district) using AI Engine
- **Supported Languages Endpoint** — Returns the full list of supported language codes and names
- **Per-user Language Preference** — Each user has a `preferred_language` setting stored in their profile

---

### 13. Analytics & Data Science

- **Complaint Heatmap** — GPS coordinates of all complaints exportable as heatmap data points, filterable by district
- **Complaint Statistics** — Real-time counts grouped by status, category, and severity
- **District Performance Leaderboard** — Ranks districts by resolution rate, average resolution time, and total complaint count
- **Officer Performance Metrics** — Per-officer stats: total assigned, resolved, pending, and average resolution time
- **Predictive Infrastructure Maintenance** — AI-powered prediction of which infrastructure categories and districts are most likely to have failures in the near future, based on historical complaint patterns
- **Corruption Risk Scoring** — AI Engine analyzes each department's budget data, complaint history, and contract spending to generate a corruption risk score (0–100) with detailed reasoning and red flags
- **Budget Anomaly Scanner** — Automatically flags budget entries where spending exceeds allocation or shows unusual patterns

---

### 14. Security & Access Control

- **JWT Authentication** — All endpoints (except `/docs`, `/health`, `/`) require a valid JWT token
- **Role-Based Guards** — `require_role()` dependency enforces role checks; returns 403 if unauthorized
- **CORS Configuration** — Configurable allowed origins; correctly handles `allow_credentials` based on whether origins are wildcarded or specific
- **HTTPS-ready** — Designed for Cloud Platform/cloud deployment behind HTTPS
- **Production Key Guard** — App refuses to start in production with default `SECRET_KEY`
- **File Upload Validation** — Images are size-checked (max 10 MB) and written to disk only after successful DB commit (prevents orphaned files)
- **Aadhaar Privacy** — Aadhaar numbers are always SHA-256 hashed; raw numbers are never stored or logged
- **Citizen Data Isolation** — Citizens can only view their own complaints and RTIs; officers and admins see all data
- **Async SQLAlchemy** — All DB operations are fully async, preventing blocking I/O
- **Configurable Token Expiry** — JWT expiry configurable via `ACCESS_TOKEN_EXPIRE_MINUTES`

---

## API Endpoints Summary

| Module | Method | Path | Description |
|--------|--------|------|-------------|
| **Health** | GET | `/` | API info & feature list |
| **Health** | GET | `/health` | Database + blockchain status |
| **Auth** | POST | `/api/auth/register` | Register new user |
| **Auth** | POST | `/api/auth/login` | Login, get JWT token |
| **Auth** | GET | `/api/auth/profile` | Get current user profile |
| **Complaints** | POST | `/api/complaints/` | Submit complaint (+ optional photo) |
| **Complaints** | GET | `/api/complaints/` | List complaints (filterable, paginated) |
| **Complaints** | GET | `/api/complaints/{id}` | Get complaint details |
| **Complaints** | PUT | `/api/complaints/{id}/status` | Update complaint status (officer/admin) |
| **Complaints** | GET | `/api/complaints/analytics/heatmap` | Heatmap data for map visualization |
| **Complaints** | GET | `/api/complaints/analytics/stats` | Stats by status/category/severity |
| **Land Records** | POST | `/api/land-records/` | Register land record (admin) |
| **Land Records** | GET | `/api/land-records/` | List all land records |
| **Land Records** | GET | `/api/land-records/search` | Search by survey number |
| **Land Records** | GET | `/api/land-records/{id}/verify` | Verify blockchain hash |
| **Land Records** | PATCH | `/api/land-records/{id}` | Update record (admin) |
| **Contracts** | POST | `/api/contracts/` | Create contract (admin) |
| **Contracts** | GET | `/api/contracts/` | List contracts |
| **Contracts** | GET | `/api/contracts/{id}` | Get contract details |
| **Budget** | POST | `/api/budget/` | Create budget entry (admin) |
| **Budget** | PUT | `/api/budget/{id}/spending` | Update spending (officer/admin) |
| **Budget** | GET | `/api/budget/` | List budget entries |
| **RTI** | POST | `/api/rti/` | File RTI request (citizen) |
| **RTI** | GET | `/api/rti/` | List RTI requests |
| **RTI** | PUT | `/api/rti/{id}/respond` | Respond to RTI (officer/admin) |
| **Agent** | POST | `/api/agent/analyze` | Full Agentic AI Framework agent analysis |
| **Agent** | POST | `/api/agent/auto-assign` | Auto-assign pending complaints |
| **Agent** | POST | `/api/agent/auto-escalate` | Auto-escalate SLA-breached complaints |
| **Agent** | POST | `/api/agent/draft-response/{id}` | Draft official government response |
| **Agent** | GET | `/api/agent/policy-qa` | Ask policy questions (AI LLM) |
| **Agent** | GET | `/api/agent/budget-anomalies` | Scan budgets for anomalies |
| **Agent** | GET | `/api/agent/tools` | List all available agent tools |
| **Language** | POST | `/api/language/translate` | Translate text to Indian language |
| **Language** | GET | `/api/language/supported` | List supported languages |
| **Language** | POST | `/api/language/voice-to-complaint` | Convert voice transcript to complaint |
| **Analytics** | GET | `/api/analytics/district-leaderboard` | District performance leaderboard |
| **Analytics** | GET | `/api/analytics/predictive-maintenance` | Predict infrastructure failures |
| **Analytics** | GET | `/api/analytics/officer-performance` | Officer performance metrics |
| **Analytics** | GET | `/api/analytics/corruption-risk` | Department corruption risk scores |
| **Blockchain** | GET | `/api/blockchain/network-status` | blockchain network status |
| **Blockchain** | GET | `/api/blockchain/verify-tx` | Verify transaction hash |
| **Blockchain** | POST | `/api/blockchain/compute-hash` | SHA-256 hash a document |
| **Intelligence** | POST | `/api/intelligence/analyze` | Analyze location for gov projects + news |
| **Intelligence** | GET | `/api/intelligence/complaint/{id}` | Project intelligence for a complaint |
| **Intelligence** | GET | `/api/intelligence/search-projects` | Search data.gov.in projects |
| **State Overview** | GET | `/api/state/{state}/overview` | Full state dashboard (all sections) |
| **State Overview** | GET | `/api/state/{state}/finance-budget` | Finance & budget data |
| **State Overview** | GET | `/api/state/{state}/population` | Population statistics |
| **State Overview** | GET | `/api/state/{state}/leadership` | State leadership |
| **State Overview** | GET | `/api/state/{state}/schemes` | Government schemes |
| **State Overview** | GET | `/api/state/{state}/services` | Services guide & portals |
| **State Overview** | GET | `/api/state/{state}/water-supply` | JJM water supply data |
| **State Overview** | GET | `/api/state/{state}/power` | Power & outage data |
| **State Overview** | GET | `/api/state/{state}/transport` | Transport data |
| **State Overview** | GET | `/api/state/{state}/elections` | Election data |
| **State Overview** | GET | `/api/state/{state}/schools` | Education data |
| **State Overview** | GET | `/api/state/{state}/dams` | Dam status |
| **State Overview** | GET | `/api/state/{state}/housing` | Housing schemes |
| **State Overview** | GET | `/api/state/{state}/industries` | Local industries |
| **State Overview** | GET | `/api/state/{state}/police-traffic` | Police & traffic |
| **State Overview** | GET | `/api/state/{state}/exams-jobs` | Exams & jobs |
| **State Overview** | GET | `/api/state/{state}/map` | Interactive map data |
| **Chatbot** | POST | `/api/chat/session` | Create new chat session |
| **Chatbot** | POST | `/api/chat/{session_id}` | Send message, get RAG-augmented reply |
| **Chatbot** | GET | `/api/chat/{session_id}` | Get conversation history |
| **Chatbot** | DELETE | `/api/chat/{session_id}` | Delete session |
| **Chatbot** | GET | `/api/chat/sessions/list` | List all user sessions |
| **Chatbot** | POST | `/api/chat/build-kb` | Rebuild RAG knowledge base (admin) |
| **Chatbot** | GET | `/api/chat/kb-status` | RAG knowledge base stats |
| **Chatbot** | GET | `/api/chat/ollama-status` | Check Local AI availability |
| **Chatbot** | GET | `/api/chat/rag-search` | Debug: search vector store directly |
| **Chatbot** | POST | `/api/chat/index-complaint/{id}` | Index resolved complaint into RAG |

---

## User Roles & Permissions

| Role | Permissions |
|------|-------------|
| `citizen` | Register, login, submit complaints (with photo), file RTIs, ask policy questions, use chatbot, view own complaints/RTIs, earn reward tokens, voice-to-complaint, translate text |
| `officer` | All citizen permissions + update complaint status, respond to RTI, update budget spending, index complaints into RAG, view all complaints and RTIs |
| `admin` | Full access — create contracts, manage budgets, register land records, access all analytics, rebuild RAG knowledge base, view corruption flags and government action recommendations |
| `auditor` | Read-only access to analytics, audit trails, budget anomaly reports, corruption risk scores, and intelligence reports |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | FastAPI (async) |
| **Database** | SQLite (dev) / PostgreSQL (prod) via async SQLAlchemy |
| **AI Models** | Cloud AI Provider AI Language Model (cloud) or Local LLM (configurable) |
| **Agentic AI** | Agentic AI Framework StateGraph + AI Tool Framework tool-calling |
| **Vector Store** | Vector DB (local persistent, no server required) |
| **Embeddings** | Local embedding model / hash fallback |
| **Blockchain** | Blockchain (Web3) — Amoy testnet / mainnet ready |
| **Auth** | JWT (JWT library) + bcrypt password hashing |
| **Translation** | Translation API / official multilingual API (plug-in ready) |
| **News** | RSS Feed Parser |
| **Gov Data** | data.gov.in Open Government Data API |
| **Deployment** | Cloud Platform (auto-deploy from GitHub) |
| **File Storage** | Local disk (`uploads/complaints/`) |

---

## Setup & Installation

### Linux / Mac / Windows

```bash
# Step 1 — Install Python (if not already installed)
# Download from https://python.org or use your system package manager

# Step 2 — Extract and enter project
cd civicchain_final

# Step 3 — Install dependencies
pip install -r requirements.txt

# Step 4 — Configure environment
cp .env.example .env
# Edit .env — defaults work for local dev with SQLite

# Step 5 — Start the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Environment Variables (.env)

```env
# Core
SECRET_KEY=your-strong-random-secret-key
APP_ENV=development
DATABASE_URL=sqlite+aiosqlite:///./civicchain.db

# AI — choose one:
AI_API_KEY=your-ai-api-key
# OR leave empty to use local Local AI (llama3.2)

# Blockchain (optional — uses DB hash fallback if empty)
WEB3_PROVIDER_URL=https://rpc-amoy.polygon.technology
CONTRACT_OWNER_PRIVATE_KEY=
CIVICCHAIN_CONTRACT_ADDRESS=0x000...

# News
NEWS_API_KEY=your-news-api-key

# Translation
MYMEMORY_EMAIL=your-email@example.com
```

### Testing

```bash
# Option A — Swagger UI (recommended)
# Open http://localhost:8000/docs in browser

# Option B — Automated test script
bash test_api.sh

# Option C — Manual curl
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul","email":"rahul@test.com","password":"Test@123","role":"citizen"}'
```

---

## Deployment on Cloud Platform

```bash
# Step 1 — Push to GitHub
git init && git add . && git commit -m "Platform backend"
git remote add origin https://github.com/YOUR_USERNAME/civicchain.git
git push -u origin main

# Step 2 — Deploy on Cloud Platform
# Go to cloud platform → New Project → Deploy from GitHub → select repo
# Add env vars: SECRET_KEY, DATABASE_URL, APP_ENV=production

# Step 3 — Add PostgreSQL
# Cloud dashboard → New → Database → PostgreSQL
# Update DATABASE_URL to: postgresql+asyncpg://user:pass@host/dbname
```

Live API docs after deploy: `https://your-app.cloud platform/docs`

---

## Project Structure

```
civicchain_final/
├── main.py                              # FastAPI app entry point, lifespan, CORS, router registration
├── requirements.txt                     # All Python dependencies
├── railway.toml                         # Cloud Platform deployment config
├── Procfile                             # Start command for Cloud Platform
├── test_api.sh                          # Automated test script (35+ endpoints)
├── .env.example                         # Environment variable template
│
├── core/
│   ├── config.py                        # Pydantic settings (env-driven configuration)
│   ├── database.py                      # Async SQLAlchemy engine + session factory
│   └── security.py                      # JWT creation/verification, RBAC dependencies
│
├── models/
│   └── models.py                        # All DB models: User, Complaint, ComplaintUpdate,
│                                        # LandRecord, GovernmentContract, BudgetEntry, RTIRequest
│
├── routers/
│   ├── auth.py                          # Register, login, profile
│   ├── complaints.py                    # Full complaint lifecycle + analytics
│   ├── land_records.py                  # Land record CRUD + blockchain anchoring
│   ├── contracts_budget_rti.py          # Contracts, budget, RTI endpoints
│   ├── agentic_language_analytics.py    # Agentic AI Framework agent, language, analytics
│   ├── blockchain.py                    # TX verification, network status, hash tool
│   ├── intelligence.py                  # Project intelligence engine endpoints
│   ├── state_overview.py                # 15+ state dashboard sidebar sections
│   └── chatbot.py                       # RAG chatbot with persistent sessions
│
└── services/
    ├── ai_service.py                    # Vision AI, severity, routing, response gen
    ├── blockchain_service.py            # Web3.py Blockchain integration + DB fallback
    ├── langgraph_agent.py               # Agentic AI Framework StateGraph + AI Tool Framework ReAct tools
    ├── rag_service.py                   # vector store + knowledge base builder
    ├── chatbot_service.py               # RAG-augmented chat with Cloud AI/Local AI
    ├── project_intelligence.py          # data.gov.in + news + AI Engine intelligence
    └── state_overview_service.py        # Live state data fetchers (15 sections)
```

---

*Built with ❤️ for transparent governance and empowered citizens.*
