import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import API from "../api/axios";
import { CalendarPlus } from "lucide-react";

export default function CreateEvent() {
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    seats: 10,
    price: 0,
    images: [],
  });

  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  // Upload Images
  async function handleImageUpload(e) {
    const files = e.target.files;
    if (!files.length) return;
    setUploading(true);
    try {
      const formData = new FormData();
      for (let file of files) formData.append("images", file);

      const token = getToken();
      const res = await API.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setForm({ ...form, images: res.data.paths });
      toast.success("✅ Images uploaded successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed!");
    } finally {
      setUploading(false);
    }
  }

  // Submit Form
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const token = getToken();
      await API.post("/event/createEvent", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("🎉 Event created — pending approval");
      navigate("/events");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create event!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transition-all duration-300 hover:shadow-[0_0_35px_rgba(99,102,241,0.4)] border border-gray-100/50 p-8 sm:p-10 animate-fadeIn">
        
        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-1">
            Create New Event 🎪
          </h2>
          <p className="text-gray-500 text-sm font-medium">
            Fill out the details to create your{" "}
            <span className="font-semibold text-indigo-600">Eventia</span> event
          </p>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Title
            </label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Enter event title"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              required
              rows="3"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Describe your event"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Date & Time
            </label>
            <input
              required
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Location
            </label>
            <input
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Event location"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>

          {/* Seats */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Total Seats
            </label>
            <input
              required
              type="number"
              min="1"
              value={form.seats}
              onChange={(e) => setForm({ ...form, seats: Number(e.target.value) })}
              placeholder="Number of seats"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Price (₹)
            </label>
            <input
              required
              type="number"
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              placeholder="Event price"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>

          {/* Images */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Event Images
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full px-2 py-2 border border-gray-300 rounded-lg"
            />
            {uploading && (
              <p className="text-sm text-indigo-600 mt-1">Uploading...</p>
            )}
            {form.images.length > 0 && (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {form.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="preview"
                    className="w-full h-20 object-cover rounded-lg shadow"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            disabled={loading || uploading}
            className={`w-full py-2.5 flex justify-center items-center gap-2 rounded-lg font-semibold text-white transition-all duration-300 ${
              loading || uploading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-600 to-blue-500 hover:scale-[1.03] shadow-md hover:shadow-indigo-400/40 cursor-pointer"
            }`}
          >
            {loading ? (
              <span className="animate-pulse">Creating...</span>
            ) : (
              <>
                <CalendarPlus size={18} /> Create Event
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Want to go back?{" "}
          <a
            href="/events"
            className="text-indigo-600 font-semibold hover:underline"
          >
            View Events
          </a>
        </p>
      </div>
    </div>
  );
}
