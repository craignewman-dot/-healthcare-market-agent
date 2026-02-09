
import { ServiceLineData, MarketKPIs } from './types';

export const COLORS = {
  primary: '#002D40',
  secondary: '#00C2A0',
  accent: '#005A70',
  background: '#F4F7F9',
  chart: ['#002D40', '#00C2A0', '#005A70', '#56D9FE', '#A3E635', '#FBBF24'],
};

export const MOCK_KPIS: MarketKPIs = {
  totalMarketShare: 34.2,
  yoyGrowth: 5.8,
  patientSatisfaction: 4.8,
  leakageRate: 12.4,
};

export const MOCK_SERVICE_LINES: ServiceLineData[] = [
  {
    name: 'Cardiovascular',
    marketShare: 42,
    growth: 8.5,
    totalVolume: 12500,
    revenue: 45000000,
    competitors: [
      { name: 'Helix System', share: 42 },
      { name: 'Unity Health', share: 28 },
      { name: 'Regional Medical', share: 20 },
      { name: 'Others', share: 10 },
    ],
  },
  {
    name: 'Oncology',
    marketShare: 29,
    growth: 4.2,
    totalVolume: 8400,
    revenue: 38000000,
    competitors: [
      { name: 'Helix System', share: 29 },
      { name: 'City Cancer Center', share: 35 },
      { name: 'Unity Health', share: 25 },
      { name: 'Others', share: 11 },
    ],
  },
  {
    name: 'Orthopedics',
    marketShare: 31,
    growth: 12.1,
    totalVolume: 9200,
    revenue: 28000000,
    competitors: [
      { name: 'Helix System', share: 31 },
      { name: 'OrthoDirect', share: 30 },
      { name: 'Unity Health', share: 24 },
      { name: 'Others', share: 15 },
    ],
  },
  {
    name: 'Neurology',
    marketShare: 22,
    growth: -2.4,
    totalVolume: 4100,
    revenue: 15000000,
    competitors: [
      { name: 'Helix System', share: 22 },
      { name: 'Regional Medical', share: 45 },
      { name: 'Unity Health', share: 18 },
      { name: 'Others', share: 15 },
    ],
  },
];
