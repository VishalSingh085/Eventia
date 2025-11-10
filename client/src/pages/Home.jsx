import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import Footer from "../components/Footer";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    API.get("/event/getAllEvents")
      .then(res => {
        // pick first 6 approved events
        const evs = (res.data.events || []).filter(e => e.status === "approved").slice(0, 6);
        setFeatured(evs);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4">
      <section className="mt-8 hero-gradient p-8 rounded-2xl text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Discover experiences. Book once. Remember forever.
        </h1>
        <p className="mt-4 text-slate-200 max-w-2xl mx-auto">
          Eventia brings local events, food pop-ups and community festivals together — modern, safe, and delightful.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link to="/events" className="btn-accent bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-black">Browse Events</Link>
          <Link to="/events/createEvent" className="btn-accent border border-slate-700 text-white">Host an Event</Link>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured events</h2>
          <Link to="/events" className="text-slate-400 text-sm">See all</Link>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featured.map(ev => (
            <article key={ev._id} className="bg-[#0b1220] p-4 rounded-xl border border-slate-800">
              <h3 className="font-semibold text-white">{ev.title}</h3>
              <p className="text-sm text-slate-400">{new Date(ev.date).toLocaleDateString()}</p>
              <p className="mt-2 text-slate-300">{ev.location}</p>
              <div className="mt-3 flex justify-between items-center">
                <Link to={`/events/${ev._id}`} className="text-indigo-300 text-sm">View</Link>
                <span className="text-sm text-slate-400">Seats: {ev.seats}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    <Footer/>
      {/* <footer className="mt-16 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Eventia — built with ❤️
      </footer> */}
    </div>
  );
}
