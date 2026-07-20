# GramPulse AI

**AI-Powered Cash Flow Prediction & Financial Risk Intelligence Platform for Rural Micro Enterprises.**

*Built for NABARD Global FinTech Fest 2026 Hackathon.*

## Overview
GramPulse AI is an enterprise-grade platform designed to empower banks, NBFCs, SHGs, MFIs, and NABARD field officers with AI-driven cash flow forecasting, explainable financial risk analysis, and intelligent recommendations for rural enterprises.

## Key Features
- **Cash Flow Prediction**: Forecast cash flows (7 to 180 days) using ML models.
- **Explainable AI Risk Intelligence**: Analyze 9 risk categories with SHAP-style visual explanations.
- **What-If Simulator**: Real-time modeling of macroeconomic factors (rainfall, commodity prices, interest rates).
- **AI Copilot**: Natural language query engine for portfolio intelligence.
- **Interactive Portfolio Map**: District-level geographical risk clustering using Leaflet.
- **Role-Based Access**: Specialized views for Bank Officers, Field Officers, and Rural Entrepreneurs.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4, Framer Motion
- **Components**: shadcn/ui, Aceternity UI inspired
- **Charts/Maps**: Recharts, React-Leaflet
- **Data**: In-memory deterministic mock engine (Hackathon optimized)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Login**
   - Access `http://localhost:3000/login`
   - Use the **Demo Access** buttons to instantly log in as a Bank Officer without credentials.

## Project Structure
- `src/app`: Next.js App Router pages (Landing, Login, Dashboard).
- `src/components`: UI components, maps, charts.
- `src/lib/data.ts`: Core AI simulation and deterministic mock data generator (creates 100 realistic rural enterprises).
- `src/types`: TypeScript models for the platform.

## Deployment
This project is fully ready for zero-config deployment on Vercel. 
Simply push to GitHub and import into Vercel.

## Note for Judges
All data in this demo (enterprises, cash flows, risk scores) is deterministically generated on the client side using a seeded randomizer to simulate a live ML backend without requiring database setup or external API keys during the hackathon evaluation.
