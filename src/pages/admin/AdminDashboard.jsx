import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));
    const role = user?.role || "Visitor";

    // Admin-only cards (clean, unified)
    const cards = [
        {
            title: "Visitor Management",
            description: "Approve or reject requests, view history, export records.",
            path: "/admin/visitors",
        },
        {
            title: "Key Management",
            description: "Manage keys, logs, locations and access control.",
            path: "/admin/keys",
        },
        {
            title: "QR Codes",
            description: "Generate and manage QR codes for system modules.",
            path: "/admin/qr-codes",
        },
        {
            title: "Personnel",
            description: "Manage guards and personnel information.",
            path: "/personnel",
        },
        {
            title: "Anonymous Tips",
            description: "Review and manage anonymous security tips.",
            path: "/admin/tips",
        },
        {
            title: "Emergency Alerts",
            description: "Create urgent alerts and manage current or past emergencies.",
            icon: "🚨",
            type: "emergency",
            path: "/admin/emergency",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            {/* Main Container */}
            <div className="max-w-6xl mx-auto px-4 py-8 text-gray-900">
                {/* Header */}
                <h1 className="text-3xl font-bold mb-1">Admin Dashboard</h1>
                <p className="text-gray-600 mb-6">
                    Welcome{user ? `, ${user.username || user.email}` : ""}. You are logged in as{" "}
                    <span className="font-semibold">{role}</span>.
                </p>

                {/* Cards Grid */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {cards.map((card, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col justify-between border border-gray-200"
                        >
                            <div>
                                <h2 className="text-lg font-semibold mb-1">{card.title}</h2>
                                <p className="text-sm text-gray-600 mb-4">{card.description}</p>
                            </div>

                            <button
                                onClick={() => navigate(card.path)}
                                className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                            >
                                Open
                            </button>
                        </div>
                    ))}
                </div>

                {/* Footer / Stats Placeholder */}
                <div className="mt-10 text-center text-gray-500 text-sm">
                    BazeSec Admin Panel — manage campus security operations.
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;