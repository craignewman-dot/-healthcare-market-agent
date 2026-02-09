
export interface ServiceLineData {
  name: string;
  marketShare: number; // Percentage
  growth: number; // YoY percentage
  totalVolume: number;
  competitors: CompetitorShare[];
  revenue: number;
}

export interface CompetitorShare {
  name: string;
  share: number; // Percentage
}

export interface MarketKPIs {
  totalMarketShare: number;
  yoyGrowth: number;
  patientSatisfaction: number;
  leakageRate: number;
}

export interface StrategicRecommendation {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  category: 'Expansion' | 'Retention' | 'Operations';
}

export interface SystemInfo {
  name: string;
  website: string;
  marketContext: string;
  discoveredServiceLines: string[];
}
