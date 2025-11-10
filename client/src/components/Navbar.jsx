import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass =
    "text-lg font-medium hover:text-[#FFD700] transition-colors duration-300 cursor-pointer tracking-wide";

  const handleClose = () => setMenuOpen(false);

  return (
    <header className="bg-gradient-to-r from-[#4b6cb7] via-[#182848] to-[#4b6cb7] shadow-lg text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          onClick={handleClose}
          className="flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
        >
          <span className="font-extrabold text-2xl tracking-wide text-[#FFD700]">
            Eventia 🎭
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/events" className={linkClass}>
            Events
          </Link>

          {user?.role === "organizer" && (
            <Link to="/events/createEvent" className={linkClass}>
              Create Event
            </Link>
          )}

          {user && (user.role === "organizer" || user.role === "admin") && (
            <Link to="/my-events" className={linkClass}>
              My Events
            </Link>
          )}

          {user?.role === "admin" && (
            <>
              <Link to="/admin/events" className={linkClass}>
                Admin Panel
              </Link>
              <Link to="/admin/users" className={linkClass}>
                Manage Users
              </Link>
            </>
          )}

          {user && (user.role === "user" || user.role === "organizer") && (
            <Link to="/my-bookings" className={linkClass}>
              My Bookings
            </Link>
          )}

          {user && (user.role === "organizer" || user.role === "admin") && (
            <Link to="/bookings/all" className={linkClass}>
              All Bookings
            </Link>
          )}

          {/* Auth Buttons */}
          {!user ? (
            <div className="flex items-center gap-4 ml-4">
              <Link
                to="/login"
                className="px-4 py-2 bg-[#FFD700] text-[#182848] font-semibold rounded-lg hover:bg-yellow-400 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 border border-[#FFD700] rounded-lg hover:bg-white hover:text-[#182848] transition"
              >
                Register
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3 ml-4">
              <span className="text-sm bg-white/20 px-3 py-1 rounded-md">
                {user.name} ({user.role})
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-400 transition"
              >
                Logout
              </button>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none text-white"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a1a2e] text-white shadow-lg animate-slideDown">
          <nav className="flex flex-col px-6 py-4 space-y-4">
            <Link to="/events" onClick={handleClose} className={linkClass}>
              Events
            </Link>

            {user?.role === "organizer" && (
              <Link
                to="/events/createEvent"
                onClick={handleClose}
                className={linkClass}
              >
                Create Event
              </Link>
            )}

            {user && (user.role === "organizer" || user.role === "admin") && (
              <Link to="/my-events" onClick={handleClose} className={linkClass}>
                My Events
              </Link>
            )}

            {user?.role === "admin" && (
              <>
                <Link
                  to="/admin/events"
                  onClick={handleClose}
                  className={linkClass}
                >
                  Admin Panel
                </Link>
                <Link
                  to="/admin/users"
                  onClick={handleClose}
                  className={linkClass}
                >
                  Manage Users
                </Link>
              </>
            )}

            {user && (user.role === "user" || user.role === "organizer") && (
              <Link
                to="/my-bookings"
                onClick={handleClose}
                className={linkClass}
              >
                My Bookings
              </Link>
            )}

            {user && (user.role === "organizer" || user.role === "admin") && (
              <Link
                to="/bookings/all"
                onClick={handleClose}
                className={linkClass}
              >
                All Bookings
              </Link>
            )}

            {!user ? (
              <>
                <Link to="/login" onClick={handleClose} className={linkClass}>
                  Login
                </Link>
                <Link to="/register" onClick={handleClose} className={linkClass}>
                  Register
                </Link>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold">
                  {user.name} ({user.role})
                </span>
                <button
                  onClick={() => {
                    logout();
                    handleClose();
                  }}
                  className="text-red-400 hover:text-red-300"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
