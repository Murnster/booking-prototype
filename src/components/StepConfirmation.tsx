import type { PriceBreakdown } from "../types";

interface StepConfirmationProps {
  startDate: string;
  endDate: string;
  name: string;
  email: string;
  address: string;
  price: PriceBreakdown;
}

function formatDisplayDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function StepConfirmation({
  startDate,
  endDate,
  name,
  email,
  address,
  price,
}: StepConfirmationProps) {
  return (
    <div className="space-y-6">
      <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg p-4 text-center">
        <p className="text-lg font-semibold">Booking Confirmed!</p>
        <p className="text-sm mt-1">
          A confirmation email will be sent to {email}.
        </p>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
        <h3 className="font-semibold text-slate-800 text-lg">
          Booking Summary
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-500">Name</p>
            <p className="text-slate-800 font-medium">{name}</p>
          </div>
          <div>
            <p className="text-slate-500">Email</p>
            <p className="text-slate-800 font-medium">{email}</p>
          </div>
          <div>
            <p className="text-slate-500">Start Date</p>
            <p className="text-slate-800 font-medium">
              {formatDisplayDate(startDate)}
            </p>
          </div>
          <div>
            <p className="text-slate-500">End Date</p>
            <p className="text-slate-800 font-medium">
              {formatDisplayDate(endDate)}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-slate-500">Drop-off Address</p>
            <p className="text-slate-800 font-medium">{address}</p>
          </div>
        </div>

        <hr className="border-slate-200" />

        <div className="flex justify-between items-center">
          <div className="text-sm text-slate-600">
            {price.days} day{price.days !== 1 ? "s" : ""}
          </div>
          <div className="text-2xl font-bold text-slate-900">
            ${price.total}
          </div>
        </div>
      </div>
    </div>
  );
}
