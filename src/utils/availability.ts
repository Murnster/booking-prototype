import type { Booking } from "../types";

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function getOccupancyForDate(
  dateStr: string,
  bookings: Booking[]
): number {
  const date = parseDate(dateStr);
  return bookings.filter((b) => {
    const start = parseDate(b.startDate);
    const end = parseDate(b.endDate);
    return start <= date && date <= end;
  }).length;
}

export function isRangeAvailable(
  startDate: string,
  endDate: string,
  bookings: Booking[]
): boolean {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  const current = new Date(start);

  while (current <= end) {
    const dateStr = current.toISOString().split("T")[0];
    if (getOccupancyForDate(dateStr, bookings) >= 10) {
      return false;
    }
    const next = addDays(current, 1);
    current.setTime(next.getTime());
  }

  return true;
}
