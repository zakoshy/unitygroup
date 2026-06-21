
# Unity Youth Group Portal

A professional, role-based organizational platform designed for youth empowerment, financial transparency, and AI-assisted governance.

## 🚀 Key Features

- **Role-Based Access Control (RBAC)**: Specific dashboards for Admins, Chairpersons, Secretaries, Treasurers, Coordinators, and Members.
- **AI Constitution Advisor**: A floating AI chatbot on the landing page that answers queries based on the group's approved constitution.
- **Automated Meeting Minutes**: Genkit-powered generation of structured minutes from rough secretary notes.
- **Financial Ledger**: Transparent contribution tracking (KSH 200 monthly target) with multi-year fiscal support.
- **Event Coordination**: Centralized planning, editing, and publication of group summits.
- **Cloudinary Integration**: Mandatory secure profile picture uploads for verified member identity.

## 🛡️ Security & Performance

- **Rate Limiting**: AI chatbot usage is capped at 10 chats per user per day.
- **Input Sanitization**: All AI inputs are validated via Zod schemas to prevent injection.
- **Optimized Data Fetching**: Standardized Firestore paths to avoid deep nesting and improve scalability.
- **Lazy Loading**: AI components are dynamically imported to maximize landing page performance.
- **First-Signup Admin**: The user with email `edwinoshome@gmail.com` is granted the primary `admin` role upon registration.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **AI Engine**: Genkit 1.x with Google Gemini 2.0 Flash
- **Database/Auth**: Firebase Firestore & Authentication
- **Styling**: Tailwind CSS & ShadCN UI
- **Type Safety**: TypeScript & Zod
- **Image Management**: Cloudinary

---
*Empowerment through Unity, Progress through Purpose.*
