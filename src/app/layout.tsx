import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GramPulse AI — Predict • Explain • Prevent",
  description:
    "AI-Powered Cash Flow Prediction & Financial Risk Intelligence Platform for Rural Micro Enterprises. Empowering banks, NBFCs, SHGs, MFIs, and NABARD field officers.",
  keywords: [
    "NABARD", "rural finance", "cash flow prediction", "risk intelligence",
    "microfinance", "SHG", "AI", "fintech", "India",
  ],
  openGraph: {
    title: "GramPulse AI — AI Financial Intelligence for Rural India",
    description: "Predict future cash flow, detect financial distress, and recommend interventions for rural micro enterprises.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
