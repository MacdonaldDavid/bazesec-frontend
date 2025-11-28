import React, { useEffect, useState } from "react";
import { fetchLatestEmergency } from "../api/emergencyAPI";
import { useLocation } from "react-router-dom";

const EmergencyBanner = () => {
    const [alert, setAlert] = useState(null);
    const [visible, setVisible] = useState(false);
    const [expanded, setExpanded] = useState(false);

    const location = useLocation();

    // Severity color map
    const severityColors = {
        Critical: {
            banner: "bg-red-700",
            panel: "bg-red-900 bg-opacity-40",
            badge: "bg-red-700 text-white",
        },
        Warning: {
            banner: "bg-yellow-500",
            panel: "bg-yellow-600 bg-opacity-40",
            badge: "bg-yellow-500 text-black",
        },
        Info: {
            banner: "bg-blue-700",
            panel: "bg-blue-900 bg-opacity-40",
            badge: "bg-blue-700 text-white",
        },
    };

    useEffect(() => {
        const loadAlert = async () => {
            try {
                const latest = await fetchLatestEmergency();
                setAlert(latest);

                if (latest && latest.id) {
                    setTimeout(() => setVisible(true), 50);
                }
            } catch (err) {
                console.error("Failed to load emergency alert", err);
            }
        };

        loadAlert();
    }, []);

    // Auto-collapse on navigation
    useEffect(() => {
        setExpanded(false);
    }, [location.pathname]);

    if (!alert || !alert.id) return null;

    const colors = severityColors[alert.severity] || severityColors.Critical;

    return (
        <div className="w-full">
            {/* Banner Header */}
            <div
                onClick={() => setExpanded((prev) => !prev)}
                className={`
          ${colors.banner} text-white text-center py-2 px-4 cursor-pointer shadow-lg
          transition-all duration-500 ease-in-out transform
          ${visible ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}
        `}
            >
                🚨 <strong>{alert.title}</strong> — Tap to view details
            </div>

            {/* Expandable Panel */}
            <div
                className={`
          overflow-hidden transition-all duration-500 ease-in-out text-white px-4 backdrop-blur-md
          ${expanded ? "max-h-[500px] py-4 opacity-100" : "max-h-0 py-0 opacity-0"}
          ${colors.panel}
        `}
            >
                <p className="mb-2">{alert.message}</p>

                <div className="flex gap-3 flex-wrap">
                    <span className={`px-3 py-1 rounded-full text-xs ${colors.badge}`}>
                        {alert.severity}
                    </span>

                    {alert.location && (
                        <span className="px-3 py-1 rounded-full text-xs bg-gray-700 text-gray-200">
                            📍 {alert.location}
                        </span>
                    )}
                </div>

                <p className="text-xs text-gray-300 mt-3">
                    Posted: {new Date(alert.createdAt).toLocaleString()}
                </p>
            </div>
        </div>
    );
};

export default EmergencyBanner;