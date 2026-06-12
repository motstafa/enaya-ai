# 🏥 Sanad AI — سند

**AI-powered emergency first-aid guidance for Lebanon 🇱🇧**

Sanad AI guides untrained civilians through critical first-aid steps when ambulances (Red Cross 140) are delayed during crisis situations. It uses Google Gemini to generate personalized, step-by-step instructions in both **English** and **Lebanese Arabic (عامية لبنانية)**.

---

## ✨ Features

- **4-Step Triage Assessment** — Quickly captures victim status (consciousness, breathing, bleeding, trauma type)
- **AI-Generated First-Aid Instructions** — Gemini 2.5 Flash produces ultra-short, calm, actionable steps using only household items
- **Bilingual Support** — Full English ↔ Lebanese Arabic toggle with RTL layout
- **Text-to-Speech (TTS)** — Read instructions aloud per-step or full-response using the Web Speech API
- **Streaming Responses** — AI instructions appear in real-time for faster perceived latency
- **Offline Fallback** — Hardcoded first-aid steps when the API is unavailable
- **Mobile-First Design** — Optimized for one-handed use during emergencies with haptic feedback
- **Accessibility** — ARIA labels, focus-visible outlines, semantic HTML

---

## 🏗️ Architecture

```
src/
├── app/
│   ├── api/triage/route.ts      # Gemini API route (streaming)
│   ├── emergency/page.tsx       # Triage flow + AI guidance page
│   ├── globals.css              # Design system (CSS vars, animations)
│   ├── layout.tsx               # Root layout with Inter font, SEO metadata
│   └── page.tsx                 # Landing page with emergency button
├── components/
│   ├── AIGuidance.tsx           # Renders streamed AI instructions
│   ├── DisclaimerBanner.tsx     # Legal/medical disclaimer
│   ├── EmergencyButton.tsx      # Animated pulsing SOS button
│   ├── LanguageToggle.tsx       # EN ↔ AR toggle switch
│   ├── ProgressBar.tsx          # Step progress indicator
│   ├── TriageQuestion.tsx       # Single/multi-select question card
│   └── TTSButton.tsx            # Text-to-speech toggle
├── config/
│   └── triage-questions.ts      # Bilingual triage question definitions
├── context/
│   └── EmergencyContext.tsx      # useReducer state management
└── types/
    └── emergency.ts             # TypeScript type definitions
```

**Tech Stack:**
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 + custom CSS variables & animations
- **AI:** Google Gemini 2.5 Flash via `@google/genai`
- **TTS:** Web Speech API (browser-native)

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18.17
- **npm** ≥ 9
- A **Google Gemini API key** — get one free at [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/your-username/sanad-ai.git
cd sanad-ai

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local

# 4. Add your Gemini API key to .env.local
#    GEMINI_API_KEY=your_key_here

# 5. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deployment

### Option A: Vercel (Recommended)

Vercel is the native hosting platform for Next.js and requires zero configuration.

1. **Push your code** to a GitHub/GitLab/Bitbucket repository.

2. **Import the project** on [vercel.com/new](https://vercel.com/new):
   - Select your repository
   - Vercel auto-detects Next.js — no build settings needed

3. **Add the environment variable:**
   - Go to **Settings → Environment Variables**
   - Add `GEMINI_API_KEY` with your API key
   - Apply to **Production**, **Preview**, and **Development**

4. **Deploy** — Vercel will build and deploy automatically.

5. **Custom domain (optional):**
   - Go to **Settings → Domains**
   - Add your domain and update DNS as instructed

> **That's it!** Every push to `main` triggers an automatic deployment.

### Option B: Render

1. **Push your code** to a GitHub repository.

2. **Create a new Web Service** on [render.com](https://render.com):
   - Connect your GitHub repo
   - **Environment:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`

3. **Add the environment variable:**
   - Go to **Environment → Environment Variables**
   - Add `GEMINI_API_KEY` with your API key

4. **Deploy** — Render will build and start serving your app.

> **Note:** The free tier on Render spins down after 15 minutes of inactivity. For an emergency app, consider the **Starter plan ($7/mo)** for always-on availability.

### Option C: Docker (Self-Hosted)

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

> To use the standalone output, add `output: "standalone"` to your `next.config.ts`.

---

## ⚙️ Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ | Google Gemini API key for AI-powered first-aid guidance |

---

## 🧪 Development Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

---

## 📱 How It Works

1. **User taps "Start Emergency Guide"** on the landing page
2. **4 rapid triage questions** assess the victim's condition:
   - Is the person conscious?
   - Are they breathing?
   - Is there visible bleeding?
   - What type of injury? (multi-select)
3. **Gemini AI generates** personalized, step-by-step first-aid instructions
4. **Instructions stream** in real-time with per-step TTS playback
5. **One-tap call to 140** (Red Cross Lebanon) is always visible

If the AI service is unavailable, **hardcoded fallback instructions** are shown based on the triage answers.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## ⚠️ Disclaimer

Sanad AI provides **general first-aid guidance only**. It is **NOT** a substitute for professional medical care. Always call **140 (Red Cross Lebanon)** or your local emergency number as soon as possible.

---

## 📄 License

MIT © Sanad AI Team
