import type { PriceBreakdown } from "../types";

export function calculatePrice(
  startDate: string,
  endDate: string
): PriceBreakdown {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  const dailyRate = 25;
  const weeklyRate = 150;
  const fullWeeks = Math.floor(days / 7);
  const remainderDays = days % 7;
  const total = fullWeeks * weeklyRate + remainderDays * dailyRate;

  return { days, dailyRate, weeklyRate, total };
}
