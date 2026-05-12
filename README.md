# Cyber Threat Intelligence RAG Assistant

A premium, AI-powered system for analyzing cybersecurity reports, CVEs, and threat actor data using Retrieval Augmented Generation (RAG).

## 🚀 Core Features
- **PDF Intelligence Ingestion**: Upload reports from Mandiant, CrowdStrike, or CVE details.
- **Neural Retrieval**: Uses FAISS and Sentence Transformers for high-precision context extraction.
- **AI Threat Analysis**: Specialized prompts for technical explanation, risk assessment, and mitigation.
- **Source Citation**: Transparently shows which documents were used to generate answers.

## 🛠️ Tech Stack
- **Backend**: FastAPI, LangChain, FAISS, Gemini 1.5 Flash.
- **Frontend**: React, Tailwind CSS, Framer Motion, Lucide Icons.

## ⚙️ Setup Instructions

### Backend
1. Navigate to the `backend` directory.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file based on `.env.example` and add your `GOOGLE_API_KEY`.
5. Run the server:
   ```bash
   python main.py
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## 📂 Folder Structure
- `backend/`: FastAPI application and RAG pipeline modules.
- `frontend/`: React + Vite application with modern Cyber UI.
- `data/uploads/`: Storage for uploaded PDF reports.
