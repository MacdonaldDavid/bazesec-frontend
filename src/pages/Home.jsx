import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import EmergencyCard from "../components/EmergencyCard";
import {
  FiSearch,
  FiUsers,
  FiKey,
  FiAlertCircle,
} from "react-icons/fi";

import {
  fetchAllEmergencies,
  deleteEmergency
} from "../api/emergencyAPI";

const Home = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || "Visitor";
  const isAdmin = role === "Admin";

  const [alerts, setAlerts] = useState([]);

  // ✅ Name fallback logic
  const displayName =
    user?.full_name ||
    (user?.first_name && user?.last_name
      ? `${user.first_name} ${user.last_name}`
      : null) ||
    user?.username ||
    user?.email ||
    "User";

  const modules = [
    {
      title: "Lost & Found",
      description: "Report and manage missing items on campus.",
      icon: <FiSearch size={28} />,
      path: "/lost-and-found",
      color: "bg-blue-600 hover:bg-blue-500",
    },
    {
      title: "Personnel",
      description: "Manage and view campus security personnel.",
      icon: <FiUsers size={28} />,
      path: "/personnel",
      color: "bg-purple-600 hover:bg-purple-500",
    },
    {
      title: "Key Management",
      description: "Track and manage room and facility keys.",
      icon: <FiKey size={28} />,
      path: "/key-management",
      color: "bg-green-600 hover:bg-green-500",
    },
    {
      title: "Anonymous Tip",
      description: "Submit or review security tips anonymously.",
      icon: <FiAlertCircle size={28} />,
      path: "/anonymous-tip",
      color: "bg-yellow-600 hover:bg-yellow-500",
    },
  ];

  const loadAlerts = async () => {
    try {
      const data = await fetchAllEmergencies();
      setAlerts(data);
    } catch (err) {
      console.error("Failed to load emergency alerts:", err);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this alert?")) return;

    try {
      await deleteEmergency(id);
      loadAlerts();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete alert.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200">
      <Navbar />

      {/* HEADER */}
      <div className="bg-gray-900 text-white py-12 px-6 text-center shadow-md">
        <h1 className="text-4xl font-bold">BazeSec Dashboard</h1>

        {/* 👇 UPDATED NAME DISPLAY */}
        <p className="text-white mt-2 text-md">
          Welcome back, {displayName}
        </p>
        <p className="text-gray-300 text-sm">You're logged in as<span className="ml-1 font-semibold">{role}</span></p>
      </div>

      {/* MODULE GRID */}
      <div className="max-w-6xl mx-auto py-12 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {modules.map((module, index) => (
          <div
            key={index}
            onClick={() => navigate(module.path)}
            className="cursor-pointer bg-white shadow-lg p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-transform hover:-translate-y-1"
          >
            <div
              className={`w-14 h-14 ${module.color} text-white rounded-xl flex items-center justify-center mb-4`}
            >
              {module.icon}
            </div>

            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {module.title}
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed">
              {module.description}
            </p>
          </div>
        ))}
      </div>

      {/* ALERTS */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          Emergency Alerts
        </h2>

        {alerts.length === 0 && (
          <p className="text-gray-500">No emergency alerts found.</p>
        )}

        <div className="grid gap-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="relative">
              <EmergencyCard alert={alert} />

              {isAdmin && (
                <button
                  onClick={() => handleDelete(alert.id)}
                  className="
                    absolute top-3 right-3 px-3 py-1 
                    bg-red-700 text-white text-xs rounded-lg 
                    hover:bg-red-600 transition
                  "
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;