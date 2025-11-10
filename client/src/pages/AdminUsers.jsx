import React, { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function AdminUsers() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (user?.role === "admin") {
      fetchUsers();
    }
  }, [user]);

  async function fetchUsers() {
    try {
      const res = await API.get("/user", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setUsers(res.data.users);
    } catch (err) {
      toast.error("Failed to load users");
    }
  }

  async function handleToggleUser(id) {
    try {
      await API.put(`/user/toggle/${id}`, {}, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      toast.success("User status updated");
      fetchUsers();
    } catch (err) {
      toast.error("Failed to update user status");
    }
  }

  async function handleDeleteUser(id) {
    try {
      await API.delete(`/user/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (err) {
      toast.error("Failed to delete user");
    }
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center text-purple-700">
        👥 Admin Panel - Manage Users
      </h2>

      {users.map((u) => (
        <div
          key={u._id}
          className="border p-3 rounded mb-3 flex justify-between items-center bg-white shadow-sm"
        >
          <div>
            <p>
              <strong>{u.name}</strong> ({u.email})
            </p>
            <p>Status: {u.isActive ? "🟢 Active" : "🔴 Deactivated"}</p>
          </div>
          <div>
            <button
              onClick={() => handleToggleUser(u._id)}
              className={`px-2 py-1 rounded mr-2 ${
                u.isActive ? "bg-yellow-500" : "bg-green-500"
              } text-white`}
            >
              {u.isActive ? "Deactivate" : "Activate"}
            </button>
            <button
              onClick={() => handleDeleteUser(u._id)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
