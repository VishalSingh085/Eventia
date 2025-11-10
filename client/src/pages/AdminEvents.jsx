import React, { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function AdminEvents() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);

  // Fetch all events
  useEffect(() => {
    if (user?.role === "admin") {
      fetchEvents();
    }
  }, [user]);

  async function fetchEvents() {
    try {
      const res = await API.get("/event/getAllEvents");
      setEvents(res.data.events);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load events");
    }
  }

  async function updateStatus(id, status) {
    try {
      const res = await API.put(`/booking/status/${id}`, { status });
      toast.success(res.data.message);
      fetchEvents(); // reload list
    } catch (err) {
      toast.error(err.response?.data?.message || "Error updating status");
    }
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center"> 🌟Admin Panel - Event Approvals🌟</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-white shadow-md rounded-xl p-4 border border-gray-200"
          >
            <h3 className="font-semibold text-lg text-purple-700">
              {event.title}
            </h3>
            <p className="text-sm text-gray-600">{event.description}</p>
            <p className="text-sm text-gray-500 mt-1">
              <b>Date:</b> {new Date(event.date).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-500">
              <b>Status:</b>{" "}
              <span
                className={`px-2 py-1 rounded ${
                  event.status === "approved"
                    ? "bg-green-100 text-green-600"
                    : event.status === "rejected"
                    ? "bg-red-100 text-red-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {event.status}
              </span>
            </p>

            {event.status === "pending" && (
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => updateStatus(event._id, "approved")}
                  className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Approve
                </button>
                <button
                  onClick={() => updateStatus(event._id, "rejected")}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
