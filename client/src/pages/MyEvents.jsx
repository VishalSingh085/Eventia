import React, { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function MyEvents() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    seats: "",
    price: "",
  });

  // ✅ Fetch my created events
  const fetchMyEvents = async () => {
    try {
      const res = await API.get("/event/mine");
      setEvents(res.data.events);
    } catch (err) {
      toast.error("Failed to load your events");
    }
  };

  useEffect(() => {
    fetchMyEvents();
  }, []);

  // ✅ Start editing
  const startEdit = (event) => {
    setEditId(event._id);
    setForm({
      title: event.title,
      description: event.description,
      date: event.date.split("T")[0],
      location: event.location,
      seats: event.seats,
      price: event.price,
    });
  };

  // ✅ Update event
  const updateEvent = async () => {
    try {
      await API.put(`/event/${editId}`, form);
      toast.success("Event updated!");
      setEditId(null);
      fetchMyEvents();
    } catch {
      toast.error("Update failed");
    }
  };

  // ✅ Delete event
  const deleteEvent = async (id) => {
    if (!confirm("Are you sure you want to delete this event?")) return;
    try {
      await API.delete(`/event/${id}`);
      toast.success("Event deleted!");
      fetchMyEvents();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">My Created Events</h2>

      {/* ✏️ Edit Form */}
      {editId && (
        <div className="p-4 mb-5 border rounded bg-gray-50">
          <h3 className="font-semibold mb-3">Edit Event</h3>

          <input
            className="border p-2 w-full mb-2"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            className="border p-2 w-full mb-2"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <input
            type="date"
            className="border p-2 w-full mb-2"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <input
            className="border p-2 w-full mb-2"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />

          <input
            type="number"
            className="border p-2 w-full mb-2"
            placeholder="Seats"
            value={form.seats}
            onChange={(e) => setForm({ ...form, seats: e.target.value })}
          />

          <input
            type="number"
            className="border p-2 w-full mb-2"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded mr-2"
            onClick={updateEvent}
          >
            Update
          </button>
          <button
            className="px-4 py-2 bg-gray-500 text-white rounded"
            onClick={() => setEditId(null)}
          >
            Cancel
          </button>
        </div>
      )}

      {/* 🎫 Events List */}
      <div className="grid grid-cols-1 gap-4">
        {events.map((ev) => (
          <div
            key={ev._id}
            className="p-4 border rounded shadow-sm bg-white flex justify-between items-start"
          >
            <div>
              <h3 className="font-bold text-lg">{ev.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{ev.description}</p>
              <p className="text-sm text-gray-500">
                📍 {ev.location} | 🗓 {new Date(ev.date).toLocaleDateString()}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => startEdit(ev)}
                className="px-3 py-1 bg-yellow-500 text-white text-sm rounded"
              >
                Edit
              </button>
              <button
                onClick={() => deleteEvent(ev._id)}
                className="px-3 py-1 bg-red-600 text-white text-sm rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {events.length === 0 && (
          <p className="text-gray-500 text-center mt-6">
            You haven't created any events yet.
          </p>
        )}
      </div>
    </div>
  );
}
