const steps = ["Dates & Price", "Your Details", "Confirmation"];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isActive = stepNum === currentStep;
        const isComplete = stepNum < currentStep;

        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition ${
                  isActive || isComplete
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-300 text-slate-600"
                }`}
              >
                {isComplete ? "✓" : stepNum}
              </div>
              <span
                className={`mt-1.5 text-xs font-medium ${
                  isActive ? "text-indigo-600" : "text-slate-500"
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-16 md:w-24 h-0.5 mx-2 mb-5 ${
                  stepNum < currentStep ? "bg-indigo-600" : "bg-slate-300"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
