import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { LogIn } from "lucide-react";

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("🎉 Login successful!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid credentials!");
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
            Welcome Back 👋
          </h2>
          <p className="text-gray-500 text-sm font-medium">
            Login to continue to <span className="font-semibold text-indigo-600">Eventia</span>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="space-y-5">
          {/* Email + Password row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
            <div className="flex-1">
              <label className="block text-gray-600 text-sm font-medium mb-1">
                Email
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            <div className="flex-1 mt-4 sm:mt-0">
              <label className="block text-gray-600 text-sm font-medium mb-1">
                Password
              </label>
              <input
                required
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="••••••••"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            disabled={loading}
            className={`w-full py-2.5 flex justify-center items-center gap-2 rounded-lg font-semibold text-white transition-all duration-300 ${
              loading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-600 to-blue-500 hover:scale-[1.03] shadow-md hover:shadow-indigo-400/40 cursor-pointer"
            }`}
          >
            {loading ? (
              <span className="animate-pulse">Logging in...</span>
            ) : (
              <>
                <LogIn size={18} /> Login
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Register now
          </a>
        </p>
      </div>
    </div>
  );
}
