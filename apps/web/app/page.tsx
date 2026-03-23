"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [date, setDate] = useState("2026-03-25"); 
  const [slots, setSlots] = useState<string[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state 
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Fetch available sessions [cite: 16, 18]
  useEffect(() => {
    setIsLoading(true);
    fetch(`http://localhost:3001/bookings/available?date=${date}`)
      .then((res) => res.json())
      .then((data) => {
        setSlots(data.availableSlots);
        setSelectedSlot(null);
        setMessage("");
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setIsLoading(false));
  }, [date]);

  // Book session logic [cite: 34, 36, 37]
  const handleBook = async () => {
    if (!selectedSlot) return;
    setIsLoading(true);
    setIsModalOpen(false); // Close modal on confirm

    try {
      const response = await fetch("http://localhost:3001/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user_01", 
          date: date,
          timeSlot: selectedSlot,
        }),
      });

      if (response.ok) {
        setMessage("✅ Booking successful! Your session is confirmed.");
        setSlots(slots.filter((s) => s !== selectedSlot)); 
        setSelectedSlot(null);
      } else {
        const errorData = await response.json();
        setMessage(`❌ Error: ${errorData.message || "Slot unavailable."}`);
      }
    } catch (error) {
      setMessage("❌ Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col items-center py-20 px-4 antialiased font-sans">
      
      {/* Branding */}
      <div className="mb-12 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-xl">B</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tighter">Booking<span className="text-blue-600">Pro</span></h1>
      </div>

      {/* Main Card [cite: 10] */}
      <div className="bg-white p-10 rounded-3xl shadow-2xl shadow-blue-500/5 w-full max-w-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-8 text-left tracking-tight">Select Date & Time Slot</h2>

        {message && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium border ${message.startsWith('✅') ? 'bg-green-50 text-green-800 border-green-200' : 'bg-red-50 text-red-800 border-red-200'}`}>
            {message}
          </div>
        )}

        {/* Date Picker [cite: 11] */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-600 mb-2.5">Pick a Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3.5 text-black focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition-all outline-none font-medium"
          />
        </div>

        {/* Slots Grid [cite: 12] */}
        <div className="mb-10">
          <label className="block text-sm font-medium text-gray-600 mb-3">Available Sessions</label>
          {isLoading && slots.length === 0 ? (
            <div className="text-center py-8 text-gray-500 animate-pulse">Loading slots...</div>
          ) : slots.length === 0 ? (
            <p className="text-gray-400 text-sm italic">No slots available for this date.</p>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              {slots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => { setSelectedSlot(slot); setIsModalOpen(true); }} // Open modal 
                  className="py-2.5 px-2 rounded-lg border text-[13px] font-semibold bg-white text-gray-700 border-gray-200 hover:border-blue-500 hover:text-blue-600 transition-all"
                >
                  {slot}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal [cite: 14, 67] */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Booking</h3>
            <p className="text-gray-600 mb-6">
              You are about to book a session on <span className="font-bold text-blue-600">{date}</span> at <span className="font-bold text-blue-600">{selectedSlot}</span>.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleBook}
                className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-20 text-center text-gray-400 text-xs">
        <p>&copy; 2026 Operater Inc. | Technical Assessment</p>
      </footer>
    </div>
  );
}