import React, { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);


  useEffect(() => {
  API.get("/booking/mine")
    .then((res) => setBookings(res.data.bookings || []))
    .catch((err) => {
      console.error("Booking fetch error:", err.response?.data || err.message);
      alert("Failed to load your bookings");
    });
}, []);


  async function cancelBooking(id) {
    if (!confirm("Cancel this booking?")) return;
    try {
      await API.put(`/booking/cancel/${id}`);
      setBookings(bookings.filter((b) => b._id !== id));
      toast.success("Booking cancelled");
    } catch (err) {
      toast.error(err.response?.data?.message || "Cancel failed");
    }
  }

  if (!bookings.length)
    return (
      <div className="text-center mt-10 text-slate-400">
        You haven’t booked any events yet.
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-white">My Bookings</h2>
      <div className="space-y-3">
        {bookings.map((b) => (
          <div
            key={b._id}
            className="bg-gradient-to-r from-[#081226] to-[#071027] border border-slate-700 rounded-xl p-4 flex justify-between items-center shadow-md"
          >
            <div>
              <h3 className="font-semibold text-lg text-white">
                {b.event_id?.title || "Event"}
              </h3>
              <p className="text-sm text-slate-400">
                {new Date(b.event_id?.date).toLocaleString()} |{" "}
                {b.event_id?.location}
              </p>
              <p className="text-sm text-slate-400 mt-1">
                Status:{" "}
                <span
                  className={`font-semibold ${
                    b.status === "cancelled" ? "text-red-400" : "text-green-400"
                  }`}
                >
                  {b.status}
                </span>
              </p>
            </div>
            {b.status !== "cancelled" && (
              <button
                onClick={() => cancelBooking(b._id)}
                className="py-1 px-3 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm"
              >
                Cancel
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
