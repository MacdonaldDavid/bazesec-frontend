import React from "react";

const severityColors = {
    Critical: "bg-red-700 text-red-100",
    Warning: "bg-yellow-600 text-yellow-100",
    Info: "bg-blue-700 text-blue-100",
};

const EmergencyCard = ({ alert, onClick }) => {
    return (
        <div
            className="bg-gray-900 border border-gray-800 p-5 rounded-xl shadow hover:border-indigo-500 transition cursor-pointer"
            onClick={onClick}
        >
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold">{alert.title}</h2>

                <span
                    className={`px-3 py-1 text-xs rounded-full ${severityColors[alert.severity]
                        }`}
                >
                    {alert.severity}
                </span>
            </div>

            <p className="text-gray-300 text-sm line-clamp-3">{alert.message}</p>

            <p className="text-xs text-gray-500 mt-3">
                Posted: {new Date(alert.createdAt).toLocaleString()}
            </p>

            {alert.status === "Resolved" && (
                <p className="text-xs text-green-400 mt-1">✔ Resolved</p>
            )}
        </div>
    );
};

export default EmergencyCard;