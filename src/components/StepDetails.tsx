interface ContactInfo {
  name: string;
  email: string;
  address: string;
}

interface StepDetailsProps {
  contactInfo: ContactInfo;
  onChange: (info: ContactInfo) => void;
  onBack: () => void;
  onConfirm: () => void;
}

export default function StepDetails({
  contactInfo,
  onChange,
  onBack,
  onConfirm,
}: StepDetailsProps) {
  const { name, email, address } = contactInfo;
  const isValid = name.trim() && email.trim() && address.trim();

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition";

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => onChange({ ...contactInfo, name: e.target.value })}
            placeholder="Jane Smith"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => onChange({ ...contactInfo, email: e.target.value })}
            placeholder="jane@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Drop-off Address
          </label>
          <textarea
            value={address}
            onChange={(e) =>
              onChange({ ...contactInfo, address: e.target.value })
            }
            placeholder="123 Main St, City, State 12345"
            rows={3}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg px-6 py-3 font-medium transition"
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          disabled={!isValid}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-lg px-6 py-3 font-medium transition"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
