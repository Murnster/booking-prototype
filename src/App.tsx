import { useState, useEffect } from "react";
import HeroSection from "./components/HeroSection";
import BookingWizard from "./components/BookingWizard";
import AdminPanel from "./components/AdminPanel";
import { generateMockBookings } from "./utils/mockData";
import type { Booking } from "./types";

type Page = "public" | "admin";

function App() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [page, setPage] = useState<Page>("public");

  useEffect(() => {
    setBookings(generateMockBookings());
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setPage("public")}
          className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors"
        >
          StorageBook
        </button>
        <button
          onClick={() => setPage(page === "admin" ? "public" : "admin")}
          className="text-sm text-slate-500 hover:text-slate-800 transition-colors"
        >
          {page === "admin" ? "Back to site" : "Admin"}
        </button>
      </nav>

      {page === "public" ? (
        <>
          <HeroSection />
          <BookingWizard bookings={bookings} setBookings={setBookings} />
        </>
      ) : (
        <AdminPanel bookings={bookings} setBookings={setBookings} />
      )}
    </div>
  );
}

export default App;
