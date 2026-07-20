// ============================================================
// GramPulse AI — Core Types
// ============================================================

export type UserRole = 'bank_officer' | 'field_officer' | 'entrepreneur';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  district?: string;
}

// ---- Enterprise ----

export type BusinessType =
  | 'Dairy Farm'
  | 'Rice Mill'
  | 'Coffee Plantation'
  | 'Cotton Weaving'
  | 'Vegetable Trading'
  | 'Poultry Farm'
  | 'Turmeric Processing'
  | 'Jaggery Unit'
  | 'Silk Weaving'
  | 'Bamboo Craft'
  | 'Fishery'
  | 'Spice Trading'
  | 'Honey Production'
  | 'Flour Mill'
  | 'Oil Press';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface Enterprise {
  id: string;
  businessName: string;
  ownerName: string;
  businessType: BusinessType;
  village: string;
  district: string;
  state: string;
  phone: string;
  aadhar: string;
  pan: string;

  // Financial Summary
  monthlyRevenue: number;
  monthlyExpenses: number;
  currentLoan: number;
  loanEMI: number;
  savings: number;
  creditScore: number;

  // Scores
  healthScore: number; // 0-100
  riskScore: number;   // 0-100
  riskLevel: RiskLevel;

  // Digital
  upiActive: boolean;
  avgUpiVolume: number;

  // Monthly data (24 months)
  monthlyData: MonthlyRecord[];

  // Timeline events
  timeline: TimelineEvent[];

  // AI
  aiSummary: string;
  recommendations: string[];
}

export interface MonthlyRecord {
  month: string; // "2024-01"
  revenue: number;
  expenses: number;
  cashFlow: number;
  loanRepayment: number;
  upiTransactions: number;
  upiVolume: number;
  inventory: number;
  savings: number;
}

export interface TimelineEvent {
  date: string;
  type: 'payment' | 'weather' | 'market' | 'risk' | 'recommendation' | 'milestone';
  title: string;
  description: string;
  severity?: RiskLevel;
}

// ---- Forecast ----

export interface ForecastPoint {
  date: string;
  revenue: number;
  expenses: number;
  netCash: number;
  upperBound: number;
  lowerBound: number;
}

export interface Forecast {
  enterpriseId: string;
  horizon: '7d' | '30d' | '90d' | '180d';
  data: ForecastPoint[];
  confidence: number;
  trend: 'up' | 'down' | 'stable';
  summary: string;
}

// ---- Risk ----

export type RiskType =
  | 'liquidity'
  | 'default'
  | 'operational'
  | 'weather'
  | 'commodity'
  | 'revenue'
  | 'inventory'
  | 'market'
  | 'supply_chain';

export interface RiskFactor {
  type: RiskType;
  label: string;
  probability: number; // 0-1
  severity: number;    // 0-1
  trend: 'increasing' | 'decreasing' | 'stable';
  explanation: string;
  recommendation: string;
}

export interface ExplainableFeature {
  feature: string;
  impact: number; // -1 to 1 (negative = increases risk, positive = decreases risk)
  direction: 'positive' | 'negative';
  description: string;
}

// ---- Alerts ----

export type AlertType =
  | 'revenue_drop'
  | 'cash_deficit'
  | 'loan_default'
  | 'commodity_crash'
  | 'weather_alert'
  | 'inventory_risk'
  | 'payment_delay'
  | 'upi_drop';

export interface Alert {
  id: string;
  type: AlertType;
  severity: RiskLevel;
  title: string;
  description: string;
  enterpriseId?: string;
  enterpriseName?: string;
  timestamp: string;
  read: boolean;
}

// ---- Market ----

export type Commodity = 'Milk' | 'Rice' | 'Coffee' | 'Cotton' | 'Vegetables' | 'Turmeric';

export interface CommodityPrice {
  commodity: Commodity;
  date: string;
  price: number;
  unit: string;
}

export interface CommodityData {
  commodity: Commodity;
  currentPrice: number;
  change: number;
  changePercent: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  history: { date: string; price: number }[];
  forecast: { date: string; price: number }[];
  aiSummary: string;
}

// ---- Weather ----

export interface WeatherData {
  district: string;
  rainfall: number; // mm
  temperature: number;
  humidity: number;
  forecast: 'normal' | 'heavy_rain' | 'drought' | 'flood' | 'heatwave';
  impact: string;
  riskLevel: RiskLevel;
}

// ---- Simulator ----

export interface SimulatorParams {
  rainfall: number;       // -50 to +50 %
  commodityPrice: number; // -50 to +50 %
  demand: number;         // -50 to +50 %
  loanAmount: number;     // 0 to 500000
  interestRate: number;   // 5 to 25
  inventory: number;      // -50 to +50 %
  upiGrowth: number;      // -50 to +50 %
  expansion: number;      // 0 to 100 %
}

// ---- Dashboard Stats ----

export interface DashboardStats {
  totalEnterprises: number;
  totalLoans: number;
  totalLoanAmount: number;
  avgRiskScore: number;
  avgHealthScore: number;
  predictedCashFlow: number;
  defaultProbability: number;
  predictionAccuracy: number;
  portfolioGrowth: number;
  enterprisesByRisk: { level: RiskLevel; count: number }[];
  monthlyTrends: {
    month: string;
    revenue: number;
    expenses: number;
    cashFlow: number;
  }[];
}
