import React from "react";
import { FaTimes } from "react-icons/fa";
import { API_BASE } from "../api/config";

const ItemModal = ({ item, onClose, onStatusChange, role }) => {
    if (!item) return null;

    const API = `${API_BASE}/api/lostfound`;

    const handleStatusChange = async (id, action) => {
        try {
            const res = await fetch(`${API}/${id}/${action}`, { method: "PATCH" });

            if (!res.ok) throw new Error("Failed to update status");

            const data = await res.json();
            alert(data.message || "Status updated");

            const newStatus = action === "claim" ? "Claimed" : "Returned";
            onStatusChange(id, newStatus);
            onClose();
        } catch (err) {
            console.error(err);
            alert("Error updating status");
        }
    };

    // ADMIN DELETE
    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to PERMANENTLY delete this item?")) return;

        try {
            const res = await fetch(`${API}/${item.id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Failed to delete item");

            alert("Item deleted successfully.");
            onStatusChange(item.id, "DELETE");
            onClose();
        } catch (err) {
            console.error(err);
            alert("Error deleting item");
        }
    };

    const statusColors = {
        Reported: "bg-red-100 text-red-600",
        Claimed: "bg-yellow-100 text-yellow-700",
        Returned: "bg-green-100 text-green-700",
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div
                className="bg-gray-900 border border-gray-800 rounded-xl max-w-md w-full p-6 relative shadow-2xl transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-300 hover:text-white transition"
                >
                    <FaTimes size={20} />
                </button>

                {/* Title */}
                <h2 className="text-2xl font-bold text-white mb-2">{item.title}</h2>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 whitespace-pre-line">
                    {item.description}
                </p>

                {/* Category + Status */}
                <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 text-xs bg-indigo-700 text-white rounded-full shadow">
                        {item.category || "Uncategorized"}
                    </span>

                    <span
                        className={`px-3 py-1 text-xs rounded-full font-medium ${statusColors[item.status] || "bg-gray-300 text-gray-800"
                            }`}
                    >
                        {item.status}
                    </span>
                </div>

                {/* Reporter Contact */}
                <p className="text-gray-400 text-xs mb-2">
                    <span className="font-semibold">Reporter Contact:</span>{" "}
                    {item.reporterContact || "Not provided"}
                </p>

                {/* Images */}
                <div className="mt-4">
                    {item.images && item.images.length > 0 ? (
                        <div className="grid grid-cols-2 gap-3">
                            {item.images.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={
                                        img.startsWith("http")
                                            ? img
                                            : `${import.meta.env.VITE_API_URL}/${img.replace(/\\/g, "/")}`
                                    }
                                    alt={`item-${idx}`}
                                    className="w-full h-40 object-cover rounded-lg border border-gray-700"
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 italic">
                            No images available for this item.
                        </p>
                    )}
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 mt-6">

                    {/* SECURITY & ADMIN — Claim / Return */}
                    {(role === "Security" || role === "Admin") && (
                        <>
                            {item.status === "Reported" && (
                                <button
                                    onClick={() => handleStatusChange(item.id, "claim")}
                                    className="px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-white rounded-lg text-sm transition"
                                >
                                    Mark as Claimed
                                </button>
                            )}

                            {item.status === "Claimed" && (
                                <button
                                    onClick={() => handleStatusChange(item.id, "return")}
                                    className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg text-sm transition"
                                >
                                    Mark as Returned
                                </button>
                            )}
                        </>
                    )}

                    {/* ADMIN DELETE */}
                    {role === "Admin" && (
                        <button
                            onClick={handleDelete}
                            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg text-sm transition"
                        >
                            Delete Item
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ItemModal;