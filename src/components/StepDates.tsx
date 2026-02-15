import { calculatePrice } from "../utils/pricing";
import { isRangeAvailable } from "../utils/availability";
import AvailabilityCalendar from "./AvailabilityCalendar";
import type { Booking, PriceBreakdown } from "../types";

interface StepDatesProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (v: string) => void;
  onEndDateChange: (v: string) => void;
  onContinue: () => void;
  bookings: Booking[];
}

export default function StepDates({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onContinue,
  bookings,
}: StepDatesProps) {
  const today = new Date().toISOString().split("T")[0];
  const hasRange = startDate && endDate && endDate > startDate;

  let price: PriceBreakdown | null = null;
  let available = false;

  if (hasRange) {
    price = calculatePrice(startDate, endDate);
    available = isRangeAvailable(startDate, endDate, bookings);
  }

  function handleCalendarSelect(date: string) {
    if (!startDate || (startDate && endDate)) {
      // No start yet, or both set — begin a new selection
      onStartDateChange(date);
      onEndDateChange("");
    } else {
      // Start is set, pick the end
      if (date > startDate) {
        onEndDateChange(date);
      } else {
        // Clicked before start — reset start to this date
        onStartDateChange(date);
        onEndDateChange("");
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Calendar */}
      <AvailabilityCalendar
        bookings={bookings}
        startDate={startDate}
        endDate={endDate}
        onSelectDate={handleCalendarSelect}
      />

      {/* Inline hint */}
      {!startDate && (
        <p className="text-sm text-slate-500 text-center">
          Click a date to set your start date.
        </p>
      )}
      {startDate && !endDate && (
        <p className="text-sm text-slate-500 text-center">
          Now click another date to set your end date.
        </p>
      )}

      {/* Manual date inputs as fallback */}
      <details className="group">
        <summary className="text-sm text-slate-500 cursor-pointer hover:text-slate-700 transition">
          Or enter dates manually
        </summary>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              min={today}
              onChange={(e) => {
                onStartDateChange(e.target.value);
                if (endDate && e.target.value >= endDate) onEndDateChange("");
              }}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              min={startDate || today}
              onChange={(e) => onEndDateChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
            />
          </div>
        </div>
      </details>

      {hasRange && price && (
        <>
          {available ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg p-4">
              <p className="font-medium">Units available for your dates!</p>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
              <p className="font-medium">
                Sorry, all units are fully booked for part of this range.
              </p>
              <p className="text-sm mt-1">
                Try adjusting your dates to find availability.
              </p>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-slate-800">Price Breakdown</h3>
            <div className="text-sm text-slate-600 space-y-1">
              <p>Duration: {price.days} day{price.days !== 1 ? "s" : ""}</p>
              {Math.floor(price.days / 7) > 0 && (
                <p>
                  {Math.floor(price.days / 7)} full week
                  {Math.floor(price.days / 7) !== 1 ? "s" : ""} × ${price.weeklyRate}
                </p>
              )}
              {price.days % 7 > 0 && (
                <p>
                  {price.days % 7} extra day{price.days % 7 !== 1 ? "s" : ""} × ${price.dailyRate}
                </p>
              )}
            </div>
            <p className="text-xl font-bold text-slate-900 pt-1">
              Total: ${price.total}
            </p>
          </div>
        </>
      )}

      <button
        onClick={onContinue}
        disabled={!hasRange || !available}
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-lg px-6 py-3 font-medium transition"
      >
        Continue
      </button>
    </div>
  );
}
