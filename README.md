
# Unity Youth Group Portal

A professional, role-based organizational platform designed for youth empowerment, financial transparency, and AI-assisted governance.

## 🚀 Key Features

- **Role-Based Access Control (RBAC)**: Specific dashboards for Admins, Chairpersons, Secretaries, Treasurers, Coordinators, and Members.
- **AI Constitution Chatbot**: A floating AI advisor on the landing page that answers queries based on the group's approved constitution.
- **Automated Meeting Minutes**: AI-powered generation of structured minutes from rough secretary notes.
- **Financial Ledger**: Transparent contribution tracking for members and specialized management tools for Treasurers.
- **Event Coordination**: Centralized planning and publication of group summits and sessions.
- **Secure Authentication**: Robust signup/login with "First Signup is Admin" bootstrapping.

## 🛡️ Security & Performance

- **Rate Limiting**: AI chatbot usage is capped at 10 chats per user per day to prevent abuse and manage costs.
- **Input Sanitization**: All AI inputs are validated and sanitized via Zod schemas to prevent injection attacks.
- **Optimized Data Fetching**: Implements Firestore best practices to avoid N+1 query patterns and reduce database latency.
- **Lazy Loading**: Heavy components (like the AI Chatbot) are dynamically imported to maximize landing page performance.
- **Security Rules**: Granular Firestore security rules ensure data privacy and integrity based on organizational roles.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI Engine**: Genkit 1.x with Google Gemini 2.0 Flash
- **Database/Auth**: Firebase Firestore & Authentication
- **Styling**: Tailwind CSS & ShadCN UI
- **Type Safety**: TypeScript & Zod
- **Image Management**: Cloudinary Integration

## 📦 Setup

1. **Environment Variables**: Configure `.env` with your Firebase and Cloudinary credentials.
2. **First User**: The first person to sign up automatically becomes the `admin`.
3. **Constitution**: The `admin` or `chairperson` should upload the group constitution in the Executive Portal to activate the AI chatbot.

---
*Empowerment through Unity, Progress through Purpose.*
