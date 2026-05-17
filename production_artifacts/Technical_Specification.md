# Technical Specification: StudyMate AI

## Executive Summary
StudyMate AI is a mobile-first AI Study Companion web application tailored for Indonesian university students. By allowing students to upload varied study materials (PDF, PPT, DOCX, images), the platform leverages AI to simplify complex content, generate quizzes, predict exam questions, and dynamically create flashcards. With built-in bilingual support (Bahasa Indonesia and English) and an interactive voice tutor utilizing the Web Speech API, StudyMate AI aims to enhance learning efficiency. The platform will operate on a freemium model with options for free access, individual premium subscriptions (Rp 49.000/mo), and campus-wide institutional plans.

## Requirements

### Functional Requirements
- **Authentication & User Management**: Registration and login system supporting varying access levels (Free, Premium, Campus).
- **Document Processing**: Upload capabilities for PDF, PPT, DOCX, and image formats.
- **AI Content Processing (Gemini API)**:
  - Summarization and simplified explanation of uploaded content.
  - Generation of quizzes and predicted exam questions.
  - Auto-generation of flashcards.
- **Voice Tutor**: Text-to-speech and speech-to-text integration using the Web Speech API to provide an interactive study assistant.
- **Bilingual Support**: Full application and AI interaction support in both Bahasa Indonesia and English.
- **Subscription & Monetization**: Integration with a payment gateway (e.g., Midtrans for Indonesia) to handle Free, Premium (Rp 49.000/mo), and Campus tiers.

### Non-Functional Requirements
- **Performance**: High responsiveness, especially on mobile devices.
- **Design & UI/UX**: Mobile-first approach utilizing a dark navy, violet, and amber color scheme.
- **Scalability**: Ability to handle peaks in usage during exam seasons.
- **Security**: Secure storage of user files and personal data; secure transmission (HTTPS).

## Architecture & Tech Stack

### Suggested Frameworks
- **Frontend**: **React** (via Vite or Next.js) + **Tailwind CSS**. A unified JavaScript ecosystem using Next.js or a fast SPA with Vite.
- **Backend**: **Node.js with Express**. This maintains a unified JavaScript/TypeScript ecosystem for faster development.
- **Database**: **Skipped (In-memory)** for MVP.
- **Storage**: **Skipped (In-memory)** for MVP.
- **AI Integration**: **Google Gemini API** for all text generation, summarization, and AI features.

### Architecture Layout
1. **Client Layer**: React SPA communicating via REST to the backend. Uses Web Speech API natively in the browser.
2. **API Layer**: Node.js server handling authentication, subscription logic, and orchestrating requests to Gemini API.
3. **Storage & Data Layer**: Skipped for now.

## State Management
- **Frontend**: React Context API or Zustand for managing user session, current subscription tier, and UI state (e.g., language preference, voice tutor active state).
- **Backend State**: Stateless RESTful APIs using JWT for session management. 
- **Data Flow**:
  1. User uploads a file -> React state updates to show progress.
  2. Backend receives file, saves to S3, and creates DB record -> Returns file metadata.
  3. User requests explanation/quiz -> Backend fetches text, prompts Gemini API, and returns it to the frontend.
