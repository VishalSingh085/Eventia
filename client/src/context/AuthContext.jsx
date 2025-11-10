import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eventia_user"));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem("eventia_user", JSON.stringify(user));
    else localStorage.removeItem("eventia_user");
  }, [user]);

  async function login(email, password) {
    const res = await API.post("/user/login", { email, password });
    const { token, user: userData } = res.data;
    if (token) {
      localStorage.setItem("eventia_token", token);
      localStorage.setItem("eventia_user", JSON.stringify(userData));
      setUser(userData);
    }
    return res.data;
  }

  async function register(payload) {
    return API.post("/user/register", payload);
  }

  function logout() {
    localStorage.removeItem("eventia_token");
    localStorage.removeItem("eventia_user");
    setUser(null);
  }

  const getToken = () => localStorage.getItem("eventia_token");

  return (
    <AuthContext.Provider
      value={{ user, login, logout, register, getToken, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
