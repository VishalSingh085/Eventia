import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function AllBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get("/booking/all")
      .then((res) => setBookings(res.data.bookings || res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6 ">
    <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 bg-clip-text  drop-shadow-md animate-pulse">
        🌟 All Bookings 🌟
      </h2>

      <div className="overflow-x-auto bg-white rounded-2xl shadow-xl border border-gray-200">
        <table className="min-w-full text-sm text-gray-800">
          <thead className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left font-semibold">Ticket ID</th>
              <th className="py-3 px-4 text-left font-semibold">User</th>
              <th className="py-3 px-4 text-left font-semibold">Event</th>
              <th className="py-3 px-4 text-left font-semibold">Seats</th>
              <th className="py-3 px-4 text-center font-semibold">Status</th>
              <th className="py-3 px-4 text-center font-semibold">Date</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length > 0 ? (
              bookings.map((b, index) => (
                <tr
                  key={b._id || index}
                  className="hover:bg-indigo-50 transition duration-150 ease-in-out border-b"
                >
                  <td className="py-3 px-4">{b.ticket_id || "—"}</td>
                  <td className="py-3 px-4">
                    {b.user_id?.name || "Unknown User"}
                  </td>
                  <td className="py-3 px-4">{b.event_id?.title || "N/A"}</td>
                  <td className="py-3 px-4">{b.seats || 1}</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        b.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : b.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {b.status || "Pending"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-gray-500">
                    {new Date(b.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
