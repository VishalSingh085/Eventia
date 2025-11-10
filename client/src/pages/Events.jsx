import React, { useEffect, useState } from "react";
import API from "../api/axios.jsx";
import EventCard from "../components/EventsCard.jsx";

import { useNavigate } from "react-router-dom";
import EventSkeleton from "./EventSkeleton.jsx";
export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    API.get("/event/getAllEvents")
      .then((res) => setEvents(res.data.events || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function viewEvent(ev) {
    navigate(`/events/${ev._id}`);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Centered Heading */}
      <h1 className="text-4xl font-extrabold text-center mb-8  bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
        Explore Exciting Events 🎭
      </h1>

      {loading ? (
        <EventSkeleton />
      ) : events.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((ev) => (
            <EventCard key={ev._id} ev={ev} onView={viewEvent} />
          ))}
        </div>
      ) : (
        <p className="text-center text-slate-400 mt-10 text-lg">
          😔 No events available right now.
        </p>
      )}
    </div>
  );
}
