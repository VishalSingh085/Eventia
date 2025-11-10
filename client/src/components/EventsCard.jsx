import React from "react";
// import { Heart } from "lucide-react";

export default function EventCard({ ev, onToggleFav, onView, isFav }) {
  const imageUrl = ev.image?.startsWith("http")
    ? ev.image
    : ev.image
    ? `${import.meta.env.VITE_API_URL}/${ev.image}`
    : null;

  return (
    <div
      className="group relative bg-gradient-to-br from-[#0b1120] via-[#121a33] to-[#0c132b]
                 rounded-2xl border border-slate-700 overflow-hidden
                 hover:shadow-[0_0_25px_-5px_rgba(99,102,241,0.6)]
                 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      {/* Image Section */}
      <div className="relative w-full h-52 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={ev.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-700 to-purple-700 text-white text-lg font-semibold"></div>
        )}

      

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-50 transition" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between min-h-[180px]">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition">
            {ev.title}
          </h3>
          <p className="text-sm text-slate-400">
            {new Date(ev.date).toLocaleString()}
          </p>
          <p className="text-sm text-slate-300 truncate">
            📍 {ev.location || "Location not specified"}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView(ev);
            }}
            className="py-2 px-5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                       text-white rounded-lg font-semibold
                       hover:from-pink-500 hover:to-indigo-500 transition duration-300
                       hover:shadow-[0_0_15px_rgba(236,72,153,0.6)]"
          >
            View Details
          </button>

          <div className="text-right">
            <span className="text-lg font-bold text-indigo-300 block">
              ₹{ev.price || 0}
            </span>
            <span className="text-xs text-slate-400">
              🎟 Seats: {ev.seats || 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
