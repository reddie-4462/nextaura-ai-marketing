# 🌌 NEXTAURA - AI-Powered Marketing Automation Platform

NEXTAURA is a sophisticated SaaS marketing platform designed for MSMEs. It leverages the **Google Gemini API** to automate campaign planning, content creation, competitor analysis, and customer support.

## ✨ Core Modules

- **Campaign Planner**: Generate comprehensive marketing strategies and promotion plans.
- **AI Content Generator**: Create high-engagement social media copy, taglines, and hooks for multiple platforms.
- **Competitor Insights**: Analyze market rivals and generate "Battle Cards" with execution roadmaps.
- **AI Support Chatbot**: Intelligent business consulting and customer support assistance.
- **Feedback Management**: Sentiment analysis and feedback categorization for customer insights.
- **Marketing Analytics**: Real-time dashboard with engagement metrics, ROI estimation, and performance charts.

## 🚀 Tech Stack

### Frontend
- **React + TypeScript + Vite**
- **Tailwind CSS** (Custom SaaS design system)
- **Lucide React** (Modern iconography)
- **Recharts** (Data visualization)
- **Zustand** (State management)
- **Axios** (HTTP client)
- **Shadcn/UI** (Base components)

### Backend
- **FastAPI** (Python)
- **MongoDB** (Database)
- **Gemini AI Service** (Custom integration layer)
- **Pydantic** (Validation & schemas)
- **JWT** (Secure authentication)

## 📂 Folder Structure

```text
NEXTAURA
│
├── frontend
│   ├── src
│   │   ├── components       # Reusable layout & UI (Topbar, Sidebar, etc.)
│   │   ├── features         # Core business modules (Campaigns, Content-Gen, etc.)
│   │   ├── pages            # Page-level components
│   │   ├── hooks            # Custom React hooks
│   │   ├── lib              # Shared libraries (API, utils)
│   │   ├── store            # State management (Zustand)
│   │   ├── types            # TypeScript interfaces
│   │   └── main.tsx         # App entry point
│
├── backend
│   ├── app
│   │   ├── api              # v1 API routes & endpoints
│   │   ├── services         # AI (Gemini) service layer & prompts
│   │   ├── models           # MongoDB document models
│   │   ├── schemas          # Pydantic validation schemas
│   │   ├── core             # Configuration & security
│   │   ├── db               # Database connection
│   │   └── main.py          # FastAPI application entry
│
└── README.md
```

## 🛠️ Setup Instructions

### Backend Setup
1. **Navigate to backend**: `cd backend`
2. **Setup virtual environment**: `python -m venv venv`
3. **Activate environment**: `source venv/bin/activate` (or `venv\Scripts\activate`)
4. **Install dependencies**: `pip install -r requirements.txt`
5. **Environment Variables**: Create `.env` with `MONGO_URL`, `SECRET_KEY`, and `GEMINI_API_KEY`.
6. **Start server**: `uvicorn app.main:app --reload`

### Frontend Setup
1. **Navigate to frontend**: `cd frontend`
2. **Install modules**: `npm install`
3. **Launch app**: `npm run dev`

---
*Built with ❤️ for NEXTAURA Technology Inc.*
#Contributers - Team Anonymous
