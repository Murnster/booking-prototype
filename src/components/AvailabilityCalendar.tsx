import { useState, useMemo } from "react";
import { getOccupancyForDate } from "../utils/availability";
import type { Booking } from "../types";

interface AvailabilityCalendarProps {
  bookings: Booking[];
  startDate: string;
  endDate: string;
  onSelectDate: (date: string) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getMonthDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const startPad = firstDay.getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < startPad; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  return cells;
}

function getAvailabilityColor(occupancy: number): string {
  if (occupancy >= 10) return "bg-red-100 text-red-400";
  if (occupancy >= 7) return "bg-orange-100 text-orange-700 hover:bg-orange-200";
  if (occupancy >= 4) return "bg-amber-50 text-amber-700 hover:bg-amber-100";
  return "bg-emerald-50 text-emerald-700 hover:bg-emerald-100";
}

function getAvailabilityLabel(occupancy: number): string {
  const available = 10 - occupancy;
  if (available <= 0) return "Full";
  return `${available} open`;
}

export default function AvailabilityCalendar({
  bookings,
  startDate,
  endDate,
  onSelectDate,
}: AvailabilityCalendarProps) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const todayStr = formatDate(now);

  const cells = useMemo(() => getMonthDays(viewYear, viewMonth), [viewYear, viewMonth]);

  // Pre-compute occupancy for every day in the visible month
  const occupancyMap = useMemo(() => {
    const map: Record<string, number> = {};
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = formatDate(new Date(viewYear, viewMonth, d));
      map[dateStr] = getOccupancyForDate(dateStr, bookings);
    }
    return map;
  }, [viewYear, viewMonth, bookings]);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function isInSelectedRange(dateStr: string): boolean {
    if (!startDate || !endDate) return false;
    return dateStr >= startDate && dateStr <= endDate;
  }

  function isSelectionEndpoint(dateStr: string): boolean {
    return dateStr === startDate || dateStr === endDate;
  }

  return (
    <div className="space-y-3">
      {/* Month navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevMonth}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="font-semibold text-slate-800">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </h3>
        <button
          onClick={nextMonth}
          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-slate-500 py-1"
          >
            {day}
          </div>
        ))}

        {/* Day cells */}
        {cells.map((date, i) => {
          if (!date) {
            return <div key={`pad-${i}`} />;
          }

          const dateStr = formatDate(date);
          const isPast = dateStr < todayStr;
          const occupancy = occupancyMap[dateStr] ?? 0;
          const isFull = occupancy >= 10;
          const disabled = isPast || isFull;
          const inRange = isInSelectedRange(dateStr);
          const isEndpoint = isSelectionEndpoint(dateStr);

          let cellClass =
            "relative flex flex-col items-center justify-center rounded-lg py-1.5 text-sm transition cursor-pointer ";

          if (isPast) {
            cellClass += "bg-slate-50 text-slate-300 cursor-not-allowed";
          } else if (isEndpoint) {
            cellClass += "bg-indigo-600 text-white ring-2 ring-indigo-600 ring-offset-1";
          } else if (inRange) {
            cellClass += "bg-indigo-100 text-indigo-700";
          } else {
            cellClass += getAvailabilityColor(occupancy);
          }

          if (disabled && !isPast) {
            cellClass += " cursor-not-allowed";
          }

          return (
            <button
              key={dateStr}
              disabled={disabled}
              onClick={() => onSelectDate(dateStr)}
              className={cellClass}
              title={isPast ? "Past date" : `${getAvailabilityLabel(occupancy)}`}
            >
              <span className="font-medium leading-none">{date.getDate()}</span>
              {!isPast && (
                <span className="text-[10px] leading-none mt-0.5 opacity-75">
                  {10 - occupancy > 0 ? `${10 - occupancy}` : "0"}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs text-slate-500 pt-1">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-emerald-50 border border-emerald-200" />
          7-10 open
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-amber-50 border border-amber-200" />
          4-6 open
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-orange-100 border border-orange-200" />
          1-3 open
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-red-100 border border-red-200" />
          Full
        </span>
      </div>
    </div>
  );
}
