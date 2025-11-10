import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import CreateEvent from "./pages/CreateEvent";
import MyBookings from "./pages/MyBookings";
import AllBookings from "./pages/AllBookings";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Toaster } from "react-hot-toast";
import MyEvents from "./pages/MyEvents";
import AdminEvents from "./pages/AdminEvents";
import AdminUsers from "./pages/AdminUsers";

export default function App() {
  return (
    <>
      {" "}
      <Toaster position="top-center" />
      <AuthProvider>
        <Router>
          <div className="min-h-screen">
            <Navbar />
            <main className="pt-6">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/:id" element={<EventDetail />} />
                <Route
                  path="/events/createEvent"
                  element={
                    <ProtectedRoute roles={["organizer", "admin"]}>
                      <CreateEvent />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-bookings"
                  element={
                    <ProtectedRoute>
                      <MyBookings />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/bookings/all"
                  element={
                    <ProtectedRoute roles={["admin", "organizer"]}>
                      <AllBookings />
                    </ProtectedRoute>
                  }
                />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/my-events"
                  element={
                    <ProtectedRoute roles={["admin", "organizer"]}>
                      <MyEvents />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/events"
                  element={
                    <ProtectedRoute roles={["admin"]}>
                      <AdminEvents />
                    </ProtectedRoute>
                  }
                />
             
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute roles={["admin"]}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              /> </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </>
  );
}
