// ============================================================
// GramPulse AI — Mock Data Generator
// Generates 100 realistic rural Indian micro enterprises
// ============================================================

import {
  Enterprise, MonthlyRecord, TimelineEvent, BusinessType,
  RiskLevel, Alert, AlertType, CommodityData, WeatherData,
  DashboardStats, Forecast, ForecastPoint, RiskFactor,
  ExplainableFeature, RiskType, Commodity,
} from '@/types';

// ---- Seed data ----

const BUSINESS_TYPES: BusinessType[] = [
  'Dairy Farm', 'Rice Mill', 'Coffee Plantation', 'Cotton Weaving',
  'Vegetable Trading', 'Poultry Farm', 'Turmeric Processing',
  'Jaggery Unit', 'Silk Weaving', 'Bamboo Craft',
  'Fishery', 'Spice Trading', 'Honey Production', 'Flour Mill', 'Oil Press',
];

const STATES_DISTRICTS: Record<string, { districts: string[]; villages: string[] }> = {
  'Tamil Nadu': {
    districts: ['Coimbatore', 'Salem', 'Madurai', 'Erode', 'Thanjavur'],
    villages: ['Pollachi', 'Mettupalayam', 'Aravakurichi', 'Bhavani', 'Kumbakonam'],
  },
  'Karnataka': {
    districts: ['Mysuru', 'Hassan', 'Chikmagalur', 'Mandya', 'Shimoga'],
    villages: ['Nanjangud', 'Belur', 'Mudigere', 'Nagamangala', 'Sagar'],
  },
  'Maharashtra': {
    districts: ['Pune', 'Nashik', 'Kolhapur', 'Satara', 'Sangli'],
    villages: ['Baramati', 'Igatpuri', 'Panhala', 'Mahabaleshwar', 'Miraj'],
  },
  'Rajasthan': {
    districts: ['Jaipur', 'Udaipur', 'Jodhpur', 'Ajmer', 'Kota'],
    villages: ['Sanganer', 'Salumbar', 'Osian', 'Kishangarh', 'Ramganjmandi'],
  },
  'Kerala': {
    districts: ['Wayanad', 'Idukki', 'Palakkad', 'Thrissur', 'Ernakulam'],
    villages: ['Kalpetta', 'Munnar', 'Chittur', 'Irinjalakuda', 'Angamaly'],
  },
  'Madhya Pradesh': {
    districts: ['Indore', 'Bhopal', 'Jabalpur', 'Ujjain', 'Rewa'],
    villages: ['Mhow', 'Sehore', 'Mandla', 'Nagda', 'Satna'],
  },
  'Uttar Pradesh': {
    districts: ['Varanasi', 'Lucknow', 'Agra', 'Gorakhpur', 'Prayagraj'],
    villages: ['Ramnagar', 'Mohanlalganj', 'Fatehpur Sikri', 'Padrauna', 'Phulpur'],
  },
  'West Bengal': {
    districts: ['Darjeeling', 'Bardhaman', 'Bankura', 'Birbhum', 'Hooghly'],
    villages: ['Mirik', 'Memari', 'Bishnupur', 'Suri', 'Chinsurah'],
  },
  'Odisha': {
    districts: ['Ganjam', 'Cuttack', 'Puri', 'Mayurbhanj', 'Khordha'],
    villages: ['Berhampur', 'Banki', 'Nimapara', 'Baripada', 'Jatni'],
  },
  'Andhra Pradesh': {
    districts: ['Anantapur', 'Guntur', 'Chittoor', 'Kurnool', 'Visakhapatnam'],
    villages: ['Gooty', 'Tenali', 'Madanapalle', 'Nandyal', 'Narsipatnam'],
  },
};

const FIRST_NAMES = [
  'Ramesh', 'Suresh', 'Lakshmi', 'Kamala', 'Rajesh', 'Sunita', 'Mohan', 'Priya',
  'Ganga', 'Sita', 'Arjun', 'Meena', 'Ravi', 'Savitri', 'Gopal', 'Anita',
  'Deepak', 'Radha', 'Shankar', 'Kavitha', 'Harish', 'Durga', 'Prakash', 'Leela',
  'Vinod', 'Padma', 'Sunil', 'Saroja', 'Manoj', 'Saraswati',
];

const LAST_NAMES = [
  'Sharma', 'Patel', 'Reddy', 'Nair', 'Yadav', 'Devi', 'Gowda', 'Naik',
  'Das', 'Behera', 'Mishra', 'Kumar', 'Singh', 'Rao', 'Pillai',
];

// ---- Helpers ----

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function randomBetween(min: number, max: number, rand: () => number): number {
  return min + rand() * (max - min);
}

function generateMonthlyData(rand: () => number, businessType: BusinessType): MonthlyRecord[] {
  const months: MonthlyRecord[] = [];
  const baseRevenue = randomBetween(15000, 120000, rand);
  const expenseRatio = randomBetween(0.55, 0.80, rand);

  for (let i = 0; i < 24; i++) {
    const date = new Date(2024, i, 1);
    const monthStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const monthIndex = date.getMonth();

    // Seasonality
    let seasonalMultiplier = 1;
    if (['Dairy Farm', 'Vegetable Trading', 'Poultry Farm'].includes(businessType)) {
      // Higher in winter
      seasonalMultiplier = monthIndex >= 9 || monthIndex <= 1 ? 1.2 : monthIndex >= 5 && monthIndex <= 7 ? 0.8 : 1;
    } else if (['Rice Mill', 'Cotton Weaving', 'Jaggery Unit'].includes(businessType)) {
      // Harvest season boost
      seasonalMultiplier = monthIndex >= 10 || monthIndex <= 0 ? 1.4 : 0.9;
    } else if (['Coffee Plantation'].includes(businessType)) {
      seasonalMultiplier = monthIndex >= 11 || monthIndex <= 2 ? 1.5 : 0.7;
    }

    // Festival boost (Oct-Nov)
    if (monthIndex === 9 || monthIndex === 10) seasonalMultiplier *= 1.15;

    // Growth trend
    const growthFactor = 1 + (i * 0.008);

    const revenue = Math.round(baseRevenue * seasonalMultiplier * growthFactor * randomBetween(0.9, 1.1, rand));
    const expenses = Math.round(revenue * expenseRatio * randomBetween(0.9, 1.1, rand));
    const loanRepayment = Math.round(randomBetween(2000, 8000, rand));

    months.push({
      month: monthStr,
      revenue,
      expenses,
      cashFlow: revenue - expenses - loanRepayment,
      loanRepayment,
      upiTransactions: Math.round(randomBetween(5, 80, rand)),
      upiVolume: Math.round(revenue * randomBetween(0.1, 0.5, rand)),
      inventory: Math.round(randomBetween(10000, 80000, rand)),
      savings: Math.round(randomBetween(5000, 50000, rand)),
    });
  }
  return months;
}

function generateTimeline(rand: () => number, enterprise: Partial<Enterprise>): TimelineEvent[] {
  const events: TimelineEvent[] = [];
  const types: TimelineEvent['type'][] = ['payment', 'weather', 'market', 'risk', 'recommendation', 'milestone'];

  const templates: Omit<TimelineEvent, 'date'>[] = [
    { type: 'payment', title: 'UPI payments increased 14%', description: 'Digital payment adoption improving steadily.' },
    { type: 'weather', title: 'Heavy rainfall predicted', description: 'IMD forecasts above-normal rainfall for the region.', severity: 'medium' },
    { type: 'market', title: `${enterprise.businessType} prices declined 8%`, description: 'Market prices dropped due to oversupply.' },
    { type: 'risk', title: 'Cash flow revised downward', description: 'AI model detected potential cash deficit in next 30 days.', severity: 'high' },
    { type: 'risk', title: 'AI detected liquidity risk', description: 'Working capital dropping below safe threshold.', severity: 'high' },
    { type: 'recommendation', title: 'Offer ₹50,000 working capital loan', description: 'Bridge financing recommended to cover seasonal gap.' },
    { type: 'milestone', title: 'Loan EMI paid on time', description: 'Consistent repayment for 6 consecutive months.' },
    { type: 'payment', title: 'Revenue spike detected', description: 'Festival season driving higher than expected sales.' },
    { type: 'market', title: 'Commodity prices stabilized', description: 'Market conditions improving after recent volatility.' },
    { type: 'recommendation', title: 'Diversify revenue streams', description: 'AI suggests adding value-added products.' },
  ];

  // Pick 6–10 random events in last 90 days
  const count = Math.floor(randomBetween(6, 10, rand));
  for (let i = 0; i < count; i++) {
    const template = pick(templates, rand);
    const daysAgo = Math.floor(randomBetween(1, 90, rand));
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    events.push({
      ...template,
      date: date.toISOString().split('T')[0],
    });
  }

  return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// ---- Main Generator ----

export function generateEnterprises(): Enterprise[] {
  const enterprises: Enterprise[] = [];
  const states = Object.keys(STATES_DISTRICTS);

  for (let i = 0; i < 100; i++) {
    const rand = seededRandom(i * 137 + 42);
    const state = pick(states, rand);
    const { districts, villages } = STATES_DISTRICTS[state];
    const businessType = pick(BUSINESS_TYPES, rand);
    const firstName = pick(FIRST_NAMES, rand);
    const lastName = pick(LAST_NAMES, rand);

    const monthlyData = generateMonthlyData(rand, businessType);
    const latestMonth = monthlyData[monthlyData.length - 1];

    const healthScore = Math.round(randomBetween(25, 95, rand));
    const riskScore = Math.round(100 - healthScore + randomBetween(-10, 10, rand));
    const clampedRisk = Math.max(5, Math.min(95, riskScore));

    const riskLevel: RiskLevel =
      clampedRisk < 30 ? 'low' : clampedRisk < 55 ? 'medium' : clampedRisk < 75 ? 'high' : 'critical';

    const enterprise: Partial<Enterprise> = {
      id: `ENT-${String(i + 1).padStart(4, '0')}`,
      businessName: `${firstName}'s ${businessType}`,
      ownerName: `${firstName} ${lastName}`,
      businessType,
      village: pick(villages, rand),
      district: pick(districts, rand),
      state,
      phone: `+91 ${Math.floor(7000000000 + rand() * 2999999999)}`,
      aadhar: `${Math.floor(1000 + rand() * 8999)} ${Math.floor(1000 + rand() * 8999)} ${Math.floor(1000 + rand() * 8999)}`,
      pan: `${String.fromCharCode(65 + Math.floor(rand() * 26))}${String.fromCharCode(65 + Math.floor(rand() * 26))}${String.fromCharCode(65 + Math.floor(rand() * 26))}P${String.fromCharCode(65 + Math.floor(rand() * 26))}${Math.floor(1000 + rand() * 8999)}${String.fromCharCode(65 + Math.floor(rand() * 26))}`,
      monthlyRevenue: latestMonth.revenue,
      monthlyExpenses: latestMonth.expenses,
      currentLoan: Math.round(randomBetween(50000, 500000, rand)),
      loanEMI: latestMonth.loanRepayment,
      savings: latestMonth.savings,
      creditScore: Math.round(randomBetween(550, 850, rand)),
      healthScore: Math.max(10, Math.min(98, healthScore)),
      riskScore: clampedRisk,
      riskLevel,
      upiActive: rand() > 0.15,
      avgUpiVolume: latestMonth.upiVolume,
      monthlyData,
    };

    enterprise.timeline = generateTimeline(rand, enterprise);

    enterprise.aiSummary = generateAISummary(enterprise as Enterprise);
    enterprise.recommendations = generateRecommendations(enterprise as Enterprise, rand);

    enterprises.push(enterprise as Enterprise);
  }

  return enterprises;
}

function generateAISummary(e: Enterprise): string {
  const cashTrend = e.monthlyData.length >= 2
    ? e.monthlyData[e.monthlyData.length - 1].cashFlow > e.monthlyData[e.monthlyData.length - 2].cashFlow ? 'improving' : 'declining'
    : 'stable';

  return `${e.businessName} is a ${e.businessType.toLowerCase()} in ${e.village}, ${e.district}. ` +
    `Monthly revenue is ₹${(e.monthlyRevenue / 1000).toFixed(0)}K with a health score of ${e.healthScore}/100. ` +
    `Cash flow trend is ${cashTrend}. Risk level: ${e.riskLevel}. ` +
    `${e.upiActive ? 'Digital payments active via UPI.' : 'Limited digital payment adoption.'}`;
}

function generateRecommendations(e: Enterprise, rand: () => number): string[] {
  const recs: string[] = [];
  if (e.riskLevel === 'high' || e.riskLevel === 'critical') {
    recs.push('Immediate attention required — consider restructuring loan repayment schedule.');
  }
  if (e.healthScore < 50) {
    recs.push('Provide financial literacy training and connect with SHG network.');
  }
  if (!e.upiActive) {
    recs.push('Enable UPI payments to improve cash flow visibility and reduce transaction costs.');
  }
  if (e.monthlyRevenue < 30000) {
    recs.push('Explore value-added product opportunities to increase revenue.');
  }
  recs.push('Schedule quarterly review with field officer for ongoing monitoring.');
  if (rand() > 0.5) {
    recs.push('Consider crop/product diversification to reduce commodity price dependency.');
  }
  return recs.slice(0, 4);
}

// ---- Dashboard Stats ----

export function generateDashboardStats(enterprises: Enterprise[]): DashboardStats {
  const totalLoans = enterprises.reduce((s, e) => s + e.currentLoan, 0);
  const avgRisk = enterprises.reduce((s, e) => s + e.riskScore, 0) / enterprises.length;
  const avgHealth = enterprises.reduce((s, e) => s + e.healthScore, 0) / enterprises.length;
  const totalCashFlow = enterprises.reduce((s, e) => s + (e.monthlyRevenue - e.monthlyExpenses), 0);

  const riskCounts: Record<RiskLevel, number> = { low: 0, medium: 0, high: 0, critical: 0 };
  enterprises.forEach(e => riskCounts[e.riskLevel]++);

  // Aggregate monthly trends from all enterprises (last 12 months)
  const monthlyTrends: DashboardStats['monthlyTrends'] = [];
  for (let i = 12; i < 24; i++) {
    let totalRev = 0, totalExp = 0, totalCf = 0;
    enterprises.forEach(e => {
      if (e.monthlyData[i]) {
        totalRev += e.monthlyData[i].revenue;
        totalExp += e.monthlyData[i].expenses;
        totalCf += e.monthlyData[i].cashFlow;
      }
    });
    const month = enterprises[0]?.monthlyData[i]?.month || `Month ${i}`;
    monthlyTrends.push({ month, revenue: totalRev, expenses: totalExp, cashFlow: totalCf });
  }

  return {
    totalEnterprises: enterprises.length,
    totalLoans: enterprises.filter(e => e.currentLoan > 0).length,
    totalLoanAmount: totalLoans,
    avgRiskScore: Math.round(avgRisk),
    avgHealthScore: Math.round(avgHealth),
    predictedCashFlow: totalCashFlow,
    defaultProbability: Math.round(enterprises.filter(e => e.riskLevel === 'critical' || e.riskLevel === 'high').length / enterprises.length * 100),
    predictionAccuracy: 94.7,
    portfolioGrowth: 12.3,
    enterprisesByRisk: [
      { level: 'low', count: riskCounts.low },
      { level: 'medium', count: riskCounts.medium },
      { level: 'high', count: riskCounts.high },
      { level: 'critical', count: riskCounts.critical },
    ],
    monthlyTrends,
  };
}

// ---- Forecast Generator ----

export function generateForecast(enterprise: Enterprise, horizon: Forecast['horizon']): Forecast {
  const days = horizon === '7d' ? 7 : horizon === '30d' ? 30 : horizon === '90d' ? 90 : 180;
  const lastMonth = enterprise.monthlyData[enterprise.monthlyData.length - 1];
  const dailyRev = lastMonth.revenue / 30;
  const dailyExp = lastMonth.expenses / 30;
  const rand = seededRandom(parseInt(enterprise.id.replace('ENT-', '')) * 17);

  const data: ForecastPoint[] = [];
  for (let i = 1; i <= days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const noise = randomBetween(0.85, 1.15, rand);
    const trend = 1 + (i * 0.001);
    const rev = Math.round(dailyRev * noise * trend);
    const exp = Math.round(dailyExp * randomBetween(0.9, 1.1, rand));
    const net = rev - exp;

    data.push({
      date: date.toISOString().split('T')[0],
      revenue: rev,
      expenses: exp,
      netCash: net,
      upperBound: Math.round(net * 1.3),
      lowerBound: Math.round(net * 0.7),
    });
  }

  const totalNet = data.reduce((s, d) => s + d.netCash, 0);

  return {
    enterpriseId: enterprise.id,
    horizon,
    data,
    confidence: Math.round(randomBetween(78, 96, rand)),
    trend: totalNet > 0 ? 'up' : totalNet < -1000 ? 'down' : 'stable',
    summary: `Predicted net cash flow of ₹${formatNum(totalNet)} over ${days} days with ${totalNet > 0 ? 'positive' : 'negative'} outlook.`,
  };
}

function formatNum(n: number): string {
  if (Math.abs(n) >= 100000) return `${(n / 100000).toFixed(1)}L`;
  if (Math.abs(n) >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toFixed(0);
}

// ---- Risk Factors ----

export function generateRiskFactors(enterprise: Enterprise): RiskFactor[] {
  const rand = seededRandom(parseInt(enterprise.id.replace('ENT-', '')) * 31);
  const baseRisk = enterprise.riskScore / 100;

  const factors: RiskFactor[] = [
    {
      type: 'liquidity',
      label: 'Liquidity Risk',
      probability: Math.min(0.95, baseRisk * randomBetween(0.8, 1.2, rand)),
      severity: Math.min(0.95, baseRisk * randomBetween(0.7, 1.3, rand)),
      trend: rand() > 0.5 ? 'increasing' : 'stable',
      explanation: 'Working capital ratio below safe threshold. Cash reserves may not cover upcoming EMIs.',
      recommendation: 'Consider short-term working capital loan or restructure payment schedule.',
    },
    {
      type: 'default',
      label: 'Default Risk',
      probability: Math.min(0.95, baseRisk * randomBetween(0.6, 1.0, rand)),
      severity: Math.min(0.95, baseRisk * randomBetween(0.8, 1.2, rand)),
      trend: rand() > 0.6 ? 'increasing' : 'decreasing',
      explanation: 'Loan-to-income ratio elevated. Revenue volatility increases default probability.',
      recommendation: 'Monitor closely. Consider partial prepayment incentive.',
    },
    {
      type: 'weather',
      label: 'Weather Risk',
      probability: randomBetween(0.1, 0.6, rand),
      severity: randomBetween(0.2, 0.7, rand),
      trend: 'stable',
      explanation: 'Monsoon forecast indicates potential crop impact in the region.',
      recommendation: 'Ensure crop insurance is active. Build emergency reserve.',
    },
    {
      type: 'commodity',
      label: 'Commodity Risk',
      probability: randomBetween(0.15, 0.55, rand),
      severity: randomBetween(0.2, 0.6, rand),
      trend: rand() > 0.5 ? 'increasing' : 'decreasing',
      explanation: `${enterprise.businessType} prices showing volatility in regional markets.`,
      recommendation: 'Diversify product mix. Consider forward contracts.',
    },
    {
      type: 'revenue',
      label: 'Revenue Risk',
      probability: Math.min(0.95, baseRisk * randomBetween(0.7, 1.1, rand)),
      severity: Math.min(0.95, baseRisk * randomBetween(0.6, 1.0, rand)),
      trend: rand() > 0.4 ? 'increasing' : 'stable',
      explanation: 'Revenue growth slowing. Seasonal demand cycle approaching low period.',
      recommendation: 'Plan for lean season with reserve fund allocation.',
    },
    {
      type: 'operational',
      label: 'Operational Risk',
      probability: randomBetween(0.1, 0.4, rand),
      severity: randomBetween(0.1, 0.5, rand),
      trend: 'stable',
      explanation: 'Limited labor availability and supply chain dependencies.',
      recommendation: 'Build supplier relationships and train backup workforce.',
    },
    {
      type: 'inventory',
      label: 'Inventory Risk',
      probability: randomBetween(0.1, 0.5, rand),
      severity: randomBetween(0.15, 0.45, rand),
      trend: rand() > 0.5 ? 'increasing' : 'stable',
      explanation: 'Inventory turnover ratio below optimal. Storage costs increasing.',
      recommendation: 'Optimize inventory levels. Consider just-in-time procurement.',
    },
    {
      type: 'market',
      label: 'Market Risk',
      probability: randomBetween(0.1, 0.45, rand),
      severity: randomBetween(0.2, 0.5, rand),
      trend: 'stable',
      explanation: 'Competitive pressure from larger aggregators in the region.',
      recommendation: 'Focus on quality differentiation and direct-to-consumer channels.',
    },
    {
      type: 'supply_chain',
      label: 'Supply Chain Risk',
      probability: randomBetween(0.05, 0.35, rand),
      severity: randomBetween(0.1, 0.4, rand),
      trend: 'decreasing',
      explanation: 'Input material sourcing stable but transportation costs rising.',
      recommendation: 'Negotiate bulk purchasing agreements with local suppliers.',
    },
  ];

  return factors;
}

// ---- Explainable AI ----

export function generateExplainableFactors(enterprise: Enterprise): ExplainableFeature[] {
  const rand = seededRandom(parseInt(enterprise.id.replace('ENT-', '')) * 53);

  const features: ExplainableFeature[] = [
    {
      feature: 'UPI Transaction Volume',
      impact: enterprise.upiActive ? randomBetween(0.1, 0.4, rand) : randomBetween(-0.3, -0.1, rand),
      direction: enterprise.upiActive ? 'positive' : 'negative',
      description: enterprise.upiActive ? 'Active digital payments indicate healthy cash flow' : 'Low digital payment adoption limits visibility',
    },
    {
      feature: 'Loan-to-Income Ratio',
      impact: enterprise.currentLoan / (enterprise.monthlyRevenue * 12) > 0.4
        ? randomBetween(-0.4, -0.15, rand) : randomBetween(0.05, 0.2, rand),
      direction: enterprise.currentLoan / (enterprise.monthlyRevenue * 12) > 0.4 ? 'negative' : 'positive',
      description: 'Debt servicing capacity relative to annual income',
    },
    {
      feature: 'Revenue Trend (6M)',
      impact: randomBetween(-0.2, 0.3, rand),
      direction: rand() > 0.4 ? 'positive' : 'negative',
      description: 'Revenue trajectory over last 6 months',
    },
    {
      feature: 'Seasonal Impact',
      impact: randomBetween(-0.15, 0.15, rand),
      direction: rand() > 0.5 ? 'positive' : 'negative',
      description: 'Current season alignment with business cycle',
    },
    {
      feature: 'Commodity Price Volatility',
      impact: randomBetween(-0.25, -0.05, rand),
      direction: 'negative',
      description: `${enterprise.businessType} market price fluctuations`,
    },
    {
      feature: 'EMI Repayment History',
      impact: enterprise.healthScore > 60 ? randomBetween(0.1, 0.35, rand) : randomBetween(-0.2, -0.05, rand),
      direction: enterprise.healthScore > 60 ? 'positive' : 'negative',
      description: 'Track record of timely loan repayments',
    },
    {
      feature: 'Rainfall Deviation',
      impact: randomBetween(-0.2, 0.1, rand),
      direction: rand() > 0.4 ? 'positive' : 'negative',
      description: 'Deviation from normal rainfall patterns in the district',
    },
    {
      feature: 'Savings Buffer',
      impact: enterprise.savings > 30000 ? randomBetween(0.1, 0.25, rand) : randomBetween(-0.15, 0, rand),
      direction: enterprise.savings > 30000 ? 'positive' : 'negative',
      description: 'Emergency fund adequacy for business continuity',
    },
  ];

  return features.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));
}

// ---- Alerts ----

export function generateAlerts(enterprises: Enterprise[]): Alert[] {
  const alerts: Alert[] = [];
  const rand = seededRandom(999);

  const alertTemplates: { type: AlertType; severity: RiskLevel; title: string; desc: string }[] = [
    { type: 'revenue_drop', severity: 'high', title: 'Revenue dropped 18% MoM', desc: 'Significant decline detected in monthly revenue.' },
    { type: 'cash_deficit', severity: 'critical', title: 'Cash deficit predicted in 15 days', desc: 'AI forecasts negative cash flow within 2 weeks.' },
    { type: 'loan_default', severity: 'critical', title: 'EMI payment missed', desc: 'Loan repayment not received by due date.' },
    { type: 'commodity_crash', severity: 'high', title: 'Milk prices dropped 12%', desc: 'Commodity market experiencing sharp decline.' },
    { type: 'weather_alert', severity: 'medium', title: 'Heavy rainfall warning', desc: 'IMD issued orange alert for the district.' },
    { type: 'inventory_risk', severity: 'medium', title: 'Inventory levels critical', desc: 'Stock below minimum threshold for continued operations.' },
    { type: 'payment_delay', severity: 'medium', title: 'Payment collection delayed', desc: 'Customer payments running behind schedule.' },
    { type: 'upi_drop', severity: 'low', title: 'UPI activity declined 25%', desc: 'Digital payment volume significantly reduced.' },
  ];

  for (let i = 0; i < 25; i++) {
    const template = pick(alertTemplates, rand);
    const ent = pick(enterprises, rand);
    const hoursAgo = Math.floor(randomBetween(1, 168, rand));
    const date = new Date();
    date.setHours(date.getHours() - hoursAgo);

    alerts.push({
      id: `ALT-${String(i + 1).padStart(4, '0')}`,
      type: template.type,
      severity: template.severity,
      title: template.title,
      description: template.desc,
      enterpriseId: ent.id,
      enterpriseName: ent.businessName,
      timestamp: date.toISOString(),
      read: rand() > 0.6,
    });
  }

  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

// ---- Commodity Data ----

export function generateCommodityData(): CommodityData[] {
  const commodities: { name: Commodity; price: number; unit: string }[] = [
    { name: 'Milk', price: 42, unit: '₹/litre' },
    { name: 'Rice', price: 38, unit: '₹/kg' },
    { name: 'Coffee', price: 320, unit: '₹/kg' },
    { name: 'Cotton', price: 6200, unit: '₹/quintal' },
    { name: 'Vegetables', price: 35, unit: '₹/kg' },
    { name: 'Turmeric', price: 12500, unit: '₹/quintal' },
  ];

  return commodities.map((c, idx) => {
    const rand = seededRandom(idx * 73 + 11);
    const history: { date: string; price: number }[] = [];
    const forecast: { date: string; price: number }[] = [];

    // 12 months history
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const noise = randomBetween(0.9, 1.1, rand);
      history.push({
        date: date.toISOString().split('T')[0],
        price: Math.round(c.price * noise * 100) / 100,
      });
    }

    // 3 months forecast
    for (let i = 1; i <= 3; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() + i);
      const trend = randomBetween(0.95, 1.08, rand);
      forecast.push({
        date: date.toISOString().split('T')[0],
        price: Math.round(c.price * trend * 100) / 100,
      });
    }

    const change = history[history.length - 1].price - history[history.length - 2].price;
    const changePercent = (change / history[history.length - 2].price) * 100;

    return {
      commodity: c.name,
      currentPrice: history[history.length - 1].price,
      change: Math.round(change * 100) / 100,
      changePercent: Math.round(changePercent * 10) / 10,
      unit: c.unit,
      trend: changePercent > 1 ? 'up' as const : changePercent < -1 ? 'down' as const : 'stable' as const,
      history,
      forecast,
      aiSummary: `${c.name} prices ${changePercent > 0 ? 'increased' : 'decreased'} by ${Math.abs(Math.round(changePercent))}% over the last month. ${changePercent > 0 ? 'Strong demand' : 'Oversupply'} expected to continue.`,
    };
  });
}

// ---- Weather Data ----

export function generateWeatherData(): WeatherData[] {
  const districts = [
    'Coimbatore', 'Mysuru', 'Pune', 'Jaipur', 'Wayanad',
    'Indore', 'Varanasi', 'Darjeeling', 'Ganjam', 'Anantapur',
  ];
  const rand = seededRandom(777);

  return districts.map(district => {
    const rainfall = Math.round(randomBetween(20, 300, rand));
    const temp = Math.round(randomBetween(22, 42, rand));
    let forecast: WeatherData['forecast'] = 'normal';
    let riskLevel: RiskLevel = 'low';

    if (rainfall > 250) { forecast = 'flood'; riskLevel = 'critical'; }
    else if (rainfall > 180) { forecast = 'heavy_rain'; riskLevel = 'high'; }
    else if (rainfall < 40) { forecast = 'drought'; riskLevel = 'high'; }
    else if (temp > 40) { forecast = 'heatwave'; riskLevel = 'medium'; }

    return {
      district,
      rainfall,
      temperature: temp,
      humidity: Math.round(randomBetween(40, 90, rand)),
      forecast,
      impact: forecast === 'normal'
        ? 'Normal conditions — no significant impact expected.'
        : `${forecast.replace('_', ' ')} conditions may affect agricultural output and supply chains.`,
      riskLevel,
    };
  });
}

// ---- Singleton cache ----

let _enterprises: Enterprise[] | null = null;
let _stats: DashboardStats | null = null;
let _alerts: Alert[] | null = null;
let _commodities: CommodityData[] | null = null;
let _weather: WeatherData[] | null = null;

export function getEnterprises(): Enterprise[] {
  if (!_enterprises) _enterprises = generateEnterprises();
  return _enterprises;
}

export function getEnterprise(id: string): Enterprise | undefined {
  return getEnterprises().find(e => e.id === id);
}

export function getDashboardStats(): DashboardStats {
  if (!_stats) _stats = generateDashboardStats(getEnterprises());
  return _stats;
}

export function getAlerts(): Alert[] {
  if (!_alerts) _alerts = generateAlerts(getEnterprises());
  return _alerts;
}

export function getCommodityData(): CommodityData[] {
  if (!_commodities) _commodities = generateCommodityData();
  return _commodities;
}

export function getWeatherData(): WeatherData[] {
  if (!_weather) _weather = generateWeatherData();
  return _weather;
}
