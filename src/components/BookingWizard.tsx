import { useState } from "react";
import StepIndicator from "./StepIndicator";
import StepDates from "./StepDates";
import StepDetails from "./StepDetails";
import StepConfirmation from "./StepConfirmation";
import { calculatePrice } from "../utils/pricing";
import type { Booking } from "../types";

interface BookingWizardProps {
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
}

export default function BookingWizard({
  bookings,
  setBookings,
}: BookingWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [contactInfo, setContactInfo] = useState({
    name: "",
    email: "",
    address: "",
  });

  function handleConfirm() {
    const newBooking: Booking = {
      id: `user-${Date.now()}`,
      unitId: 1, // assigned automatically in a real system
      startDate,
      endDate,
      name: contactInfo.name,
      email: contactInfo.email,
      address: contactInfo.address,
    };
    setBookings((prev) => [...prev, newBooking]);
    setCurrentStep(3);
  }

  return (
    <section id="booking" className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-2">
          Book Your Storage
        </h2>
        <p className="text-slate-500 text-center mb-10">
          Follow the steps below to reserve your container.
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          <StepIndicator currentStep={currentStep} />

          {currentStep === 1 && (
            <StepDates
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={setStartDate}
              onEndDateChange={setEndDate}
              onContinue={() => setCurrentStep(2)}
              bookings={bookings}
            />
          )}

          {currentStep === 2 && (
            <StepDetails
              contactInfo={contactInfo}
              onChange={setContactInfo}
              onBack={() => setCurrentStep(1)}
              onConfirm={handleConfirm}
            />
          )}

          {currentStep === 3 && (
            <StepConfirmation
              startDate={startDate}
              endDate={endDate}
              name={contactInfo.name}
              email={contactInfo.email}
              address={contactInfo.address}
              price={calculatePrice(startDate, endDate)}
            />
          )}
        </div>
      </div>
    </section>
  );
}
