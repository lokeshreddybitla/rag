# 🧠 RAG Chatbot — Multi-Domain Knowledge Base

A production-ready Retrieval-Augmented Generation (RAG) chatbot built with **Next.js**, powered by **50+ internal knowledge documents** across diverse fields. No external vector database required — uses an in-memory TF-IDF engine.

## ✨ Features

- **50+ curated knowledge documents** spanning AI, Science, Medicine, History, Technology, Economics, Philosophy, Mathematics, Literature, Psychology, Engineering, Arts, Law, and more
- **TF-IDF + Cosine Similarity** retrieval engine (no Pinecone/Weaviate needed)
- **Dual LLM support** — OpenAI (gpt-4o-mini) and Groq (llama-3.3-70b-versatile)
- **User API key input** — users bring their own OpenAI or Groq key
- **RAG Evaluation dashboard** — retrieval scores, latency, coverage metrics
- **Knowledge Base explorer** — browse all 50+ docs by field
- **Beautiful dark UI** — animated, responsive, production-grade

---

## 🚀 Quick Start (Local)

### Prerequisites
- Node.js 18+ installed
- An OpenAI API key (`sk-...`) from [platform.openai.com](https://platform.openai.com/api-keys)
- OR a Groq API key (`gsk_...`) from [console.groq.com](https://console.groq.com/keys) (free tier available)

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

### 3. Open browser
Navigate to [http://localhost:3000](http://localhost:3000)

### 4. Add your API key
Click **⚙️ Settings** in the top-right corner, paste your OpenAI or Groq API key, and start chatting!

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI (Recommended)

```bash
# 1. Install Vercel CLI globally
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy (run from project root)
vercel

# 4. Follow prompts:
#    - Set up and deploy? Y
#    - Which scope? (select your account)
#    - Link to existing project? N
#    - Project name: rag-chatbot (or any name)
#    - Directory: ./ (default)
#    - Override settings? N

# 5. Production deploy
vercel --prod
```

### Option B — GitHub + Vercel Dashboard

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial RAG chatbot"
git remote add origin https://github.com/YOUR_USERNAME/rag-chatbot.git
git push -u origin main

# 2. Go to https://vercel.com/new
# 3. Import your GitHub repository
# 4. Click Deploy (no environment variables needed — users input their own API keys)
```

### Option C — One-click deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## 📁 Project Structure

```
rag-chatbot/
├── lib/
│   ├── knowledge-base.ts   # 50+ curated documents + TF-IDF utilities
│   └── rag-engine.ts       # Retrieval engine + evaluation metrics
├── pages/
│   ├── _app.tsx            # Next.js app wrapper
│   ├── index.tsx           # Main chat UI (beautiful dark theme)
│   └── api/
│       ├── chat.ts         # Chat API (OpenAI + Groq)
│       ├── evaluate.ts     # Retrieval evaluation benchmarks
│       └── stats.ts        # Knowledge base statistics
├── styles/
│   └── globals.css         # Global styles + animations
├── vercel.json             # Vercel deployment config
├── package.json
├── tsconfig.json
└── next.config.js
```

---

## 🧠 How RAG Works Here

```
User Query
    ↓
TF-IDF Query Vector (built from query terms)
    ↓
Cosine Similarity against all 50+ document vectors
    ↓
Top-4 most relevant document chunks retrieved
    ↓
System prompt constructed with retrieved context
    ↓
LLM (OpenAI / Groq) generates grounded answer
    ↓
Response shown with source attribution badges
```

### Why TF-IDF instead of vector embeddings?
- **Zero cost** — no OpenAI embedding API calls
- **Zero latency** — in-memory computation (~1-5ms)
- **Vercel-compatible** — no external database dependencies
- **Surprisingly effective** — for a well-curated knowledge base, TF-IDF retrieves highly relevant context

---

## 📊 Knowledge Base Coverage

| Field | Docs |
|-------|------|
| Artificial Intelligence | 4 |
| Physics | 2 |
| Biology | 1 |
| Medicine | 3 |
| Technology | 5 |
| History | 3 |
| Economics | 3 |
| Philosophy | 3 |
| Mathematics | 2 |
| Literature | 2 |
| Geography | 1 |
| Psychology | 3 |
| Arts | 1 |
| Engineering | 2 |
| Astronomy | 2 |
| Health | 1 |
| Sociology | 2 |
| Business | 2 |
| Finance | 1 |
| Architecture | 1 |
| Sports Science | 1 |
| Linguistics | 1 |
| Food & Cooking | 1 |
| Education | 1 |
| Law | 1 |
| Religion | 1 |
| Computer Science | 2 |
| Environmental Science | 2 |

**Total: 50+ documents, ~35,000+ words of curated knowledge**

---

## 🔑 API Keys

Users input their own API keys in the Settings panel — keys are stored in browser localStorage and sent directly to the API routes. No keys are stored server-side.

| Provider | Model | Speed | Cost |
|----------|-------|-------|------|
| OpenAI | gpt-4o-mini | Fast | ~$0.00015/1K tokens |
| Groq | llama-3.3-70b-versatile | Ultra-fast | Free tier available |

---

## 📈 Evaluation

Click **📊 Eval** to see live retrieval evaluation across 15 benchmark queries:
- **Retrieval Score** — TF-IDF cosine similarity of retrieved docs
- **Context Coverage** — percentage of query terms covered by retrieved context
- **Latency** — retrieval time in milliseconds
- **Field Distribution** — which knowledge domains are retrieved

---

## 🛠 Customization

### Add more documents
Edit `lib/knowledge-base.ts` and add entries to the `KNOWLEDGE_BASE` array:

```typescript
{
  id: "your_001",
  title: "Your Document Title",
  field: "Your Field",
  keywords: ["keyword1", "keyword2"],
  content: `Your document content here...`
}
```

The TF-IDF engine automatically reindexes on module load — no retraining needed.

### Change the LLM model
In `pages/api/chat.ts`, update the `model` field:
- OpenAI: `'gpt-4o'`, `'gpt-4-turbo'`, `'gpt-3.5-turbo'`
- Groq: `'mixtral-8x7b-32768'`, `'gemma2-9b-it'`, `'llama-3.1-8b-instant'`

---

## 📝 License
MIT
