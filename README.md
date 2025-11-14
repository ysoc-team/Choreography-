# 🎵 ChoreoRockstar — AI That Feels the Dance

> *"In every dancer, there is a story waiting to be told."*  
> ChoreoRockstar transforms your silent reflection into a conversation with your true potential.  
> A revolutionary AI-powered platform that analyzes **dance, emotion, costume, posture, and artistic presence** — not just technically, but *soulfully.*

---

## 🌟 Overview

ChoreoRockstar is your **AI Dance Critic, Coach, and Companion**, designed to understand **the art within your movement**.  
Our mission is to bring deep interpretive feedback to dancers — turning every performance into a dialogue between passion and precision.

Powered by:
- **Google Gemini’s multimodal understanding** — for motion, rhythm, and emotion recognition  
- **Cerebras Cloud** — delivering lightning-fast deep neural feedback  
- **LiquidMetal Engine** — for ultra-fluid frame-by-frame rendering  
- **ElevenLabs AI Voice Synthesis** — narrating your critique like a personalized judge with emotion and empathy  
- **Vultr Cloud + NVIDIA GPUs** — for scalable, low-latency AI dance intelligence  

---

## 🎯 Vision

For centuries, dance feedback was limited to those with access to professional coaches.  
ChoreoRockstar democratizes artistic excellence — giving every dancer, everywhere, the ability to **see themselves through the eyes of a master choreographer.**

This is not an app.  
It’s a **companion** — an intelligent witness that feels, understands, and uplifts.

---

## 🧠 Core Concept

> “We don’t just analyze movement — we witness artistry.”

ChoreoRockstar uses a **multimodal AI pipeline** that interprets not only posture and symmetry but also **emotional expression, rhythm flow, and stage charisma**.  
Every performance is transformed into a **personalized performance report** — complete with:

- Final Score (0–100)  
- Criteria Breakdown (Technique, Musicality, Creativity, Costume, Stage Presence, Uniqueness)  
- Overall Impression (Written by AI-Lex, our AI dance judge)  
- Rockstar Tip (Personalized advice to improve your art)

---
---

## 💬 The AI Persona — *AI-Lex*

AI-Lex is not just a feedback generator — it’s a performer, mentor, and critic in one.  
Trained on choreographic descriptors and artistic critique language, AI-Lex evaluates like a human expert — with empathy, precision, and flair.

**Tone:** Inspiring yet professional  
**Output:** Structured JSON + poetic feedback  
**Example Tip:** “Let your emotion travel through your eyes. Movement without feeling is geometry; feeling without movement is art.”

---

## 🎥 How It Works

### Step 1: Upload Your Performance  
Upload a **15-second clip** or **keyframe image** — your choreography, expression, or style.

### Step 2: Multimodal Breakdown  
Frames and audio are processed locally, then sent to Gemini via Vertex AI for emotional and technical evaluation.

### Step 3: AI Feedback Generation  
AI-Lex produces:
- Technique & Timing analysis  
- Emotional depth scoring  
- Costume & aesthetic feedback  
- The “Rockstar Tip” (your personalized next-step insight)

### Step 4: Rockstar Splash  
If your score ≥ 85, ChoreoRockstar celebrates you with a confetti blast and a neon stage animation — your moment of triumph.

---



| Element | Description |
|----------|--------------|
| 🎨 Theme | Futuristic cyber-rock aesthetic |
| 🌈 Palette | Neon cyan (#00FFFF) + Fuchsia (#FF00FF) |
| 🧊 UI Style | Glassmorphism with particle motion |
| 🎉 Animation | LiquidMetal engine for smooth transitions |
| 🔊 Audio | AI-narrated feedback via ElevenLabs |
| 💫 Experience | A mix of art, rhythm, and intelligent critique |

---

## ⚙️ Data Flow

## 💃 What It Does

ChoreoRockstar watches your dance video and provides feedback in multiple artistic dimensions:

| Focus | What We Analyze | Example Insight |
|-------|------------------|------------------|
| **Posture & Alignment** | Body symmetry, frame control, and grounding | “Your shoulder line dips slightly on the final spin — a small correction could reveal immense grace.” |
| **Rhythm & Musicality** | Beat synchronization and movement phrasing | “You naturally emphasize the second beat — lean into that pulse, it’s your rhythmic signature.” |
| **Expression & Emotion** | Facial energy, emotional depth, and storytelling | “The moment your eyes lift — that’s where the audience feels your hope. Extend it by one second.” |
| **Energy & Flow** | Transitions, continuity, and movement intent | “Flow like breath — control the spaces *between* movements.” |
| **Costume Presence** | How attire enhances theme and energy | “Your vivid red costume radiates strength — contrast it with a moment of softness for artistic tension.” |

---

## 🧩 Architecture

```
                       ┌────────────────────────────────┐
                       │   🎶 ChoreoRockstar System 🎶    │
                       └─────────────┬──────────────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
            ┌───────▼────────┐                ┌───────▼────────┐
            │ 🎥 Frontend     │                │ ⚙️ Backend API  │
            │ Next.js + Vercel│                │ FastAPI + Node.js│
            └───────┬────────┘                └───────┬────────┘
                    │                                 │
       ┌────────────▼────────────┐         ┌──────────▼──────────┐
       │  💡 Media Processor     │         │  🧠 AI-Lex Evaluator │
       │  (Client-side frames,   │         │  (Gemini + Vertex AI)│
       │  audio extraction)      │         └──────────┬──────────┘
       └────────────┬────────────┘                    │
                    │                                 │
    ┌───────────────▼────────────────┐    ┌───────────▼────────────┐
    │ 🔊 ElevenLabs Voice Feedback    │    │ ☁️ Google Cloud Run     │
    │ Empathetic AI narration        │    │ API hosting & scaling   │
    └───────────────┬────────────────┘    └───────────┬────────────┘
                    │                                 │
             ┌──────▼──────┐                  ┌───────▼────────┐
             │ 🎨 LiquidMetal│                  │ 🔒 Firebase DB │
             │ Real-time UI │                  │ Auth & Storage │
             └──────────────┘                  └────────────────┘
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | Next.js 15, TailwindCSS, Framer Motion |
| **Backend** | FastAPI + Node.js hybrid architecture |
| **AI Engine** | Google Gemini Vision + OpenPose + EmotionNet |
| **Cloud** | Vultr Cloud Compute, Cerebras AI Cluster |
| **Voice Output** | ElevenLabs SSML API |
| **Rendering Engine** | LiquidMetal Core (custom frame analysis) |

---

## 🧠 AI Architecture

- **PoseNet + Gemini Multimodal Integration** — for skeletal mapping and expressive AI understanding  
- **Emotion Gradient Model (EGM)** — quantifies facial energy, microexpressions, and resonance  
- **Rhythmic Consistency Analysis (RCA)** — evaluates how tightly movements align with beats  
- **The Rockstar Tip Generator (RTG)** — identifies a single improvement point that creates exponential artistic impact  

---

## 🔥 Why It Wins

ChoreoRockstar doesn’t just score dancers — it **understands them**.  
It merges human artistry with AI empathy to make every critique feel **personal, powerful, and poetic.**

This isn’t just innovation. It’s emotional intelligence, embodied in code.  
It’s not choreography judged — it’s *choreography reborn.*

---

## 🚀 Get Started

```
git clone https://github.com/yourusername/ChoreoRockstar.git
cd ChoreoRockstar
npm install
npm run dev
```

Upload your dance video and receive your **AI-lex critique** in seconds.

---

## 🌍 Built With

Google  
Gemini  
Cerebras  
Vultr  
LiquidMetal  
ElevenLabs  

---

## 🕊️ Vision

We believe **every dancer deserves to be seen, not just watched.**  
With ChoreoRockstar, the stage is infinite, and your story — finally — has a listener.

---

### 💫 The Future of Artistic AI Begins Here.



Each submission is secure, private, and ephemeral — ensuring artistic ownership stays with the dancer.

---

## 🔒 Data Privacy

- All media is processed client-side before upload.  
- No personal data or metadata is stored beyond temporary feedback sessions.  
- Feedback reports are generated in real time and not saved on remote servers.  

---

## 🧱 Built With

Google Cloud Run  
Google Vertex AI  
Google Gemini  
Firebase  
Vercel  
Cerebras Cloud  
ElevenLabs  
Raindrop AI  
LiquidMetal Engine  
Vultr  
Python  
Next.js  
TensorFlow  
Node.js  
FastAPI  
Docker  
GitHub Actions  

---

## 🧠 Behind the Curtain

- **Multimodal Intelligence:** Gemini’s visual + text pipeline understands expression, symmetry, and rhythm.  
- **Supercompute Precision:** Cerebras Cloud delivers ultra-low-latency inference for smooth interaction.  
- **Empathetic AI Voice:** ElevenLabs adds personality and warmth to AI feedback.  
- **Artistic Fluidity:** LiquidMetal renders dynamic animations that feel alive.  

---

## 🌍 Impact

ChoreoRockstar gives voice to dancers who never had one — turning every small room into a global stage.  
Our mission: **to make artistic validation accessible, emotional, and empowering.**

We believe that technology should not replace the human touch — but amplify it.

---

## 🏆 The Moment

> “We don’t build to impress. We build to move hearts.”

Every line of code, every animation, every AI phrase is designed to **make dancers feel seen, valued, and unstoppable.**

When your performance ends, and the confetti bursts across your screen, you’ll realize —  
You’re not being judged. You’re being celebrated.

---

## 💖 Credits

- Concept & Development: Team ChoreoRockstar  
- AI Persona Design: AI-Lex Voice Architecture  
- Core Model: Google Gemini 2.5 Pro  
- Infrastructure: Google Cloud, Cerebras Cloud  
- Voice System: ElevenLabs  
- UI/UX Design: LiquidMetal & Raindrop AI Frameworks  

---

## ✨ License

This project is licensed under the **MIT License** — free to explore, remix, and innovate with credit.

---

# 🎵 ChoreoRockstar — Where AI Feels the Dance

> *“Step into the spotlight. Your rhythm awaits.”*  
> **ChoreoRockstar** is your AI performance mentor that doesn’t just analyze dance — it *feels* it.  
> Built using **Google Gemini**, **ElevenLabs**, **Firebase**, **Vultr**, **Raindrop**, and **Cerebras Cloud**, it turns every step into intelligent storytelling, fusing rhythm, motion, and emotion.

---

## ⚡️ Quick Start

### 🧩 Requirements
- Node.js v18+
- API keys for:
  - **Google Gemini API**
  - **ElevenLabs Voice API**
  - **Firebase**
  - **Vultr Cloud API**
  - **Raindrop AI API**
  - **Cerebras API**

---

### 🚀 Setup

```bash
# Clone the repo
git clone https://github.com/yourusername/ChoreoRockstar.git

# Navigate into the directory
cd ChoreoRockstar

# Install dependencies
npm install

# Add environment variables
cp .env.example .env
```

Then open `.env` and fill in the following:

```
GEMINI_API_KEY=your_google_gemini_api_key
ELEVENLABS_API_KEY=your_elevenlabs_api_key
FIREBASE_API_KEY=your_firebase_api_key
VULTR_API_KEY=your_vultr_api_key
RAINDROP_API_KEY=your_raindrop_api_key
CEREBRAS_API_KEY=your_cerebras_api_key
```

---

### 💃 Run Locally

```bash
npm run dev
```

Then open your browser and upload your first **dance performance video**.  
ChoreoRockstar will automatically detect:

- Emotion and energy levels  
- Artistic grace and visual rhythm  
- Body dynamics and creative expression  
- Style-specific critique from **AI-Lex**, your digital mentor  

Every move becomes a dataset, every beat becomes insight —  
until your story dances on its own.

---

## 🧱 Repository Structure

```
ChoreoRockstar/
│
├── components/
│   ├── DanceUploader.tsx
│   ├── FeedbackPanel.tsx
│   ├── EmotionMeter.tsx
│
├── services/
│   ├── geminiService.ts        # AI video + emotion analysis
│   ├── elevenLabsService.ts    # Voice feedback generation
│   ├── firebaseService.ts      # Cloud storage + performance logs
│   ├── vultrService.ts         # GPU edge compute for rendering
│   ├── raindropService.ts      # Data pattern + style similarity
│   ├── cerebrasService.ts      # Large-scale neural model execution
│
├── .gitignore
│
├── App.tsx
├── index.html
├── index.tsx
├── metadata.json
├── package-lock.json
├── package.json
├── tsconfig.json
├── types.ts
└── vite.config.ts
```

---

## 🧠 Core Technologies

| Layer | Technology | Purpose |
|--------|-------------|----------|
| **AI & Analysis** | Google Gemini API | Multimodal video, emotion, and pose analysis |
| **Voice AI** | ElevenLabs | Real-time expressive voice feedback |
| **Database** | Firebase | Secure storage and live performance tracking |
| **Compute Cloud** | Vultr | GPU-based compute for live AI inference |
| **Pattern Recognition** | Raindrop AI | Identifies rhythm, repetition, and choreography motifs |
| **Model Execution** | Cerebras Cloud | High-performance neural training and scoring |
| **Frontend** | React + TypeScript + Vite | Responsive, interactive UI |
| **Backend** | Node.js + FastAPI | AI orchestration layer |
| **Styling** | TailwindCSS + Framer Motion | Elegant, cinematic animations |

---

## 🎙️ Voice Interaction Demo

> “In every dancer, there is a story waiting to be told.  
> The mirror cannot speak — but we can.  
> With Gemini’s eyes, Cerebras’ mind, Raindrop’s intuition, and ElevenLabs’ voice,  
> ChoreoRockstar sees the art within your motion.”

---

## 🔥 Features

- **AI-Lex** — Adaptive choreographic mentor  
- **Pose Precision Engine** (powered by Gemini + Raindrop)  
- **Emotion Mapping** — Detects tone and sentiment of movement  
- **Voice Narration** — Personalized insights voiced via ElevenLabs  
- **Cloud Fusion Layer** — Scales with Vultr and Cerebras compute clusters  
- **Creative Memory** — Stores progress and feedback in Firebase  

---

## 🧩 Integration Flow

```
Video Upload 
→ Gemini Vision + Raindrop Pattern Analysis 
→ Cerebras Performance Scoring 
→ AI-Lex Insight Generation 
→ ElevenLabs Voice Rendering 
→ Firebase Cloud Storage 
→ Vultr Edge Optimization
```

---

## 🧰 Built With

Google Gemini  
ElevenLabs  
Firebase  
Vultr  
Raindrop AI  
Cerebras Cloud  
Python  
Node.js  
Next.js  
FastAPI  
TailwindCSS  
Framer Motion  
Docker  
Vite  
GitHub Actions  

---

## 🎬 Final Words

ChoreoRockstar isn’t just a project.  
It’s an **art-tech symphony**, where intelligence meets emotion,  
and every dancer finds their **digital reflection** in rhythm and light.

> *“Step into the spotlight. Your rhythm awaits.”*
