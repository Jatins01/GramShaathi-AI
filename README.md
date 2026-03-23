# GramSaathi AI

GramSaathi AI is a multilingual, voice-enabled, full-stack application designed to empower rural users. It provides an intuitive ChatGPT-like interface that can answer questions about agriculture, government schemes, and digital banking safety in a user's native language.

It includes:
- **Speech-to-Text (Whisper)** for voice input.
- **Text-to-Speech** for reading out responses.
- **Vision AI** for crop disease detection via image upload.
- **Retrieval-Augmented Generation (RAG)** via Pinecone for accurate knowledge base retrieval.

## Tech Stack
- **Frontend**: React 18, Vite, TailwindCSS, Lucide React
- **Backend**: Node.js, Express, Axios, Multer
- **AI**: OpenAI API
- **Vector DB**: Pinecone

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- An OpenAI API Key
- A Pinecone API Key (Optional. If not provided, it gracefully falls back to a mocked array of facts).

### 1. Clone or Extract the Repository
Ensure you are in the root directory `gramsaathi/` where the `frontend/` and `backend/` folders are located.

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure the environment variables:
   - Open the `backend/.env` file.
   - Replace the placeholder values with your actual keys:
     ```env
     PORT=5000
     OPENAI_API_KEY=your_actual_openai_api_key
     PINECONE_API_KEY=your_actual_pinecone_api_key
     PINECONE_INDEX_NAME=gramsaathi
     ```
     *(Note: If `OPENAI_API_KEY` is not set, the backend will return mock responses.)*

4. Start the backend server:
   ```bash
   node server.js
   ```
   *The server should now be running on `http://localhost:5000`.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

---

## 📱 Features Guide

- **Voice Chat**: Click the microphone icon 🎤 in the chat bar. Speak your question. It will automatically process and transcribe it.
- **Image Upload**: Click the image icon 🖼️ to upload a picture of a crop. The AI will analyze it for diseases.
- **Audio Playback**: Click the "Listen" button beneath any AI response to hear it spoken out loud.
- **Languages**: Use the dropdown in the top right to switch between English, Hindi, Gujarati, and Hinglish.

## 📁 Repository Structure
```
gramsaathi/
├── backend/
│   ├── .env                 # API Keys
│   ├── server.js            # Main Express App
│   ├── routes/              # API Endpoints (audio, chat, vision)
│   └── services/            # Pinecone integration
└── frontend/
    ├── src/
    │   ├── components/      # ChatMessage, VoiceInput
    │   ├── pages/           # Home, Chat, About
    │   ├── utils/           # API handlers (api.js)
    │   ├── App.jsx          # React Router
    │   └── main.jsx         # React DOM Entry
    └── tailwind.config.js
```
