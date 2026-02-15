export interface Booking {
  id: string;
  unitId: number; // 1–10
  startDate: string; // ISO date "YYYY-MM-DD"
  endDate: string; // ISO date "YYYY-MM-DD"
  name?: string;
  email?: string;
  address?: string;
}

export interface PriceBreakdown {
  days: number;
  dailyRate: number; // $25
  weeklyRate: number; // $150 (applied per full 7-day block)
  total: number;
}
