# 🔮 Interview Studio (v2.1)

> **Next-Gen Recruitment Intelligence & Candidate Alignment System**
>
> Boost your interview preparedness with a customized, AI-driven preparation roadmap. Upload your resume, input your target job description, and instantly receive alignment scoring, isolated skill-gap analysis, custom-tailored Q&A preparation, and a step-by-step daily study roadmap.

---

## 🚀 Key Features

*   **📄 Advanced Resume Parsing:** Upload your PDF resume. The system uses high-performance PDF processing libraries (`unpdf` & `pdfreader`) to extract raw experience details.
*   **⚖️ Alignment Analysis:** Compares candidate credentials directly against targeted job requirements, providing a match score (0-100) and custom alignment summaries.
*   **⚡ Skill-Gap Isolation:** Automatically flags gaps in expertise or experience, categorizing them into *Low*, *Medium*, or *High* severity levels.
*   **💡 Structured Q&A Preparation:**
    *   **Technical Questions:** Target technical domains with custom-generated questions, detailing the recruiter's intent and how to structure the optimal answer.
    *   **Behavioral Questions:** Focus on cultural and behavioral fit with key metrics and answers using the STAR method format.
*   **📅 Daily Study Companion:** An interactive daily preparation plan that maps focus areas and tasks, complete with a task-completion progress tracker.
*   **🗄️ Saved Reports Dashboard:** A consolidated dashboard showing all previously generated reports with interactive search and match-score filters (*High*, *Medium*, *Low*).

---

## 🛠️ Technology Stack

*   **Framework:** [Next.js 16](https://nextjs.org/) (React 19 App Router architecture)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/) & `react-redux`
*   **AI Engine:** [Google Gemini SDK](https://github.com/google/generative-ai-js) (`gemini-2.5-flash-lite`) using strict JSON schema output matching Zod schemas
*   **Authentication:** [NextAuth.js](https://next-auth.js.org/) (supporting custom credentials & Google OAuth)
*   **Database:** [MongoDB](https://www.mongodb.com/) via [Mongoose ORM](https://mongoosejs.com/)
*   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with customized radial glows, glassmorphic UI accents, and interactive dark-theme indicators

---

## 📂 Project Architecture

```bash
├── app/
│   ├── (auth)/             # Custom Auth routes (sign-in & sign-up)
│   ├── api/
│   │   ├── auth/           # NextAuth handlers
│   │   └── interview/      # POST (analyze resume/job) & GET (fetch user reports)
│   ├── dashboard/          # Reports feed, search & score filtering
│   ├── interview/
│   │   ├── page.tsx        # Upload form, custom loading state
│   │   └── [id]/           # Interactive Report View with Tab navigation
│   ├── globals.css         # Tailwind & custom keyframe styling
│   └── layout.tsx          # Font optimization, viewport, and structure
├── components/
│   ├── BackgroundGlow.tsx  # Dynamic UI radial background effect
│   ├── auth/               # Credentials and Auth UI cards
│   ├── dashboard/          # Report feed & filter controls
│   ├── interview/          # Hero, Upload Form, and Loading steps
│   └── interviewReport/    # Tabs, Q&A Accordions, and interactive Roadmap
├── hooks/                  # Component hooks (useInterviewForm, useInterviewReport)
├── lib/
│   ├── ai.ts               # Gemini model instantiation & structured prompts
│   ├── auth.ts             # Auth configurations & user callbacks
│   ├── db.ts               # Mongoose MongoDB connection pooling
│   └── store.ts            # Redux global store configurations
├── models/                 # Mongoose models for User and InterviewReport
├── schemas/                # Zod schemas for input validation & AI response constraints
└── types/                  # Shared TypeScript interfaces & definitions
```

---

## ⚙️ Setup & Installation

### 1. Prerequisites
Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v18.x or higher)
*   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
*   A running [MongoDB](https://www.mongodb.com/) instance (local or atlas cloud database)

### 2. Clone and Install Dependencies
Navigate to your project root folder and execute:
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and define the following variables:
```env
# MongoDB Connection String
MONGODB_URI="your-mongodb-connection-string"

# NextAuth Configurations
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key"
AUTH_SECRET="your-additional-auth-secret"

# Google OAuth Keys (For Google Sign-In support)
GOOGLE_CLIENT_ID="your-google-oauth-client-id"
GOOGLE_CLIENT_SECRET="your-google-oauth-client-secret"

# Google Gemini API Key
GOOGLGEN_API_KEY="your-google-gemini-api-key"
```

---

## 🚀 Running the Application

### Development Server
Start the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### Production Build
Compile and bundle the production assets:
```bash
npm run build
npm run start
```

### Linting
Check code quality and compliance:
```bash
npm run lint
```

---

## 🔌 API Documentation

### **Interview Analysis Route**
*   **URL:** `/api/interview`
*   **Methods:**
    *   `POST`: Extracts PDF resume text, structures input parameters, prompts the Gemini model, maps the result to database records, and saves the new interview alignment report.
        *   **Payload Type:** `multipart/form-data`
        *   **Parameters:**
            *   `resume` (File/PDF): Required. Candidate's resume file.
            *   `jobDescription` (String): Required. Target role guidelines.
            *   `selfDescription` (String): Optional. Relevant summary notes.
    *   `GET`: Retrieves a history of generated reports for the currently authenticated user session.

### **Detailed Report Retrieval**
*   **URL:** `/api/interview/[id]`
*   **Methods:**
    *   `GET`: Loads a single detailed interview report document by its database reference `id`.
    *   `DELETE`: Removes the selected report document.

---

## 🖼️ User Interface Design

The UI is built with professional recruitment workflows in mind:
*   **Deep Matte Palette:** Deep zinc background (`#09090b`) keeps eyes focused on content.
*   **Emerald & Teal Accent glows:** Highlight credentials alignment, high match-scores, and completion indicators.
*   **State-driven Step Loader:** Provides a real-time progress update while parsing PDFs and calling AI.
*   **Actionable Preparation Steps:** Progress-tracking checklist for daily roadmaps automatically updates state on candidate interactions.
