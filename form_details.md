# NABARD Hackathon Submission Details

Here are the details for your project submission:

### Project Title
GramPulse AI

### Team Members - Name & Organization (if any)
Mugun (Individual Participant)

### Brief description of the idea
GramPulse AI is an enterprise-grade AI-powered cash flow prediction and financial risk intelligence platform tailored for rural micro-enterprises. It is designed to assist banks, NBFCs, Self-Help Groups (SHGs), Microfinance Institutions (MFIs), and NABARD field officers by providing automated cash flow forecasting, explainable financial risk assessments, and intelligent actionable recommendations.

### Proposed solution Business model/commercial potential
**Business Model:**
*   **B2B SaaS / API Licensing:** Subscriptions for Rural Banks, MFIs, and Cooperative Credit Societies for automated credit risk assessment and real-time cash flow monitoring.
*   **NABARD Field Officer Portal:** A licensed dashboard tool for NABARD field officers to evaluate and audit SHG credit linkages.
*   **Premium Analytics for Entrepreneurs:** A low-cost micro-subscription model for rural micro-enterprises to access inventory demand forecasting and financial health insights.

### Technology Stack details
*   **Framework:** Next.js 15 (React 19, App Router)
*   **Styling:** Tailwind CSS v4, Framer Motion (for modern, responsive fluid animations)
*   **UI Components:** shadcn/ui, Aceternity UI components
*   **Visualization:** Recharts (for dynamic graphs), React-Leaflet (for interactive spatial mapping)
*   **Backend & Simulation:** Seeded deterministic randomizer simulating live Machine Learning model APIs on the client side (Hackathon optimized, fully responsive offline/static execution).

### Process Flow / Architecture
1.  **Data Generation & Ingestion:** The mock engine (`src/lib/data.ts`) simulates 100+ rural micro-enterprises with comprehensive financial attributes.
2.  **AI Analysis (Simulation):** Cash flow projection (7-180 days) and Explainable AI (SHAP-style risk category decomposition).
3.  **Visualization Dashboard:**
    *   *Bank Officer View:* Deep risk profile auditing and portfolio health indicators.
    *   *Field Officer View:* Offline-friendly district-level risk heatmap and audit logs.
    *   *Entrepreneur View:* What-if simulator (rainfall, commodity prices) and natural language AI Copilot (AI-assisted chat interface).
4.  **Security & Access Control:** Simulated role-based routes (`/login`, `/dashboard`).

### GitHub repository link
https://github.com/Mugunth007/grampulse-ai

### Demo video link
[Insert your 3-minute demo video link here]

### Vercel Live Deployment link
https://grampulse-ai.vercel.app

