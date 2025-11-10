import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [seats, setSeats] = useState(1);
 

  useEffect(() => {
    API.get(`/event/${id}`).then(res => setEvent(res.data.event)).catch(() => {});
  }, [id]);

  function toggleFav() {
    const arr = favIds.includes(id) ? favIds.filter(x => x !== id) : [id, ...favIds];
    setFavIds(arr);
    localStorage.setItem("eventia_favs", JSON.stringify(arr));
  }

  async function bookNow() {
    try {
      await API.post("/booking/create", { event_id: id, seatsBooked: seats });
      alert("Booked successfully!");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  if (!event) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-[#061025] p-6 rounded-2xl border border-slate-800">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold">{event.title}</h1>
            <p className="text-slate-400">{event.location} • {new Date(event.date).toLocaleString()}</p>
            <p className="mt-4 text-slate-200">{event.description}</p>
          </div>
          <div className="flex flex-col gap-3 items-end">
           
            <div className="text-right">
              <div className="text-sm text-slate-400">Price</div>
              <div className="text-lg font-semibold">₹{event.price || 0}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <input type="number" min={1} max={event.seats || 1} value={seats} onChange={e=>setSeats(Number(e.target.value))} className="w-24 p-2 bg-slate-900 rounded" />
          <button onClick={bookNow} className="py-2 px-4 bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] rounded-lg text-black font-semibold">Book Now</button>
        </div>
      </div>
    </div>
  );
}
