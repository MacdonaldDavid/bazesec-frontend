import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";
import {
    fetchAllKeys,
    createKey,
    updateKey,
    deleteKey,
} from "../../api/keyAPI";

const LOCATIONS = [
    "FrontGate",
    "Block A",
    "Block B",
    "Block C",
    "Block D",
    "Block E",
    "Block F",
];

const AdminKeyManagement = () => {
    const [keysByLocation, setKeysByLocation] = useState({});
    const [loading, setLoading] = useState(true);

    const [modalOpen, setModalOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        location: "Block A",
    });

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    // 🔐 Frontend guard
    if (!user || user.role !== "Admin") {
        return (
            <div className="min-h-screen bg-gray-950 text-gray-200 flex items-center justify-center">
                <p className="text-lg">❌ You are not authorized to view this page.</p>
            </div>
        );
    }

    const loadKeys = async () => {
        setLoading(true);
        try {
            const data = await fetchAllKeys();
            setKeysByLocation(data);
        } catch (err) {
            console.error(err);
            alert("Failed to load keys");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadKeys();
    }, []);

    const openAddModal = () => {
        setFormData({ name: "", location: "Block A" });
        setEditingId(null);
        setEditMode(false);
        setModalOpen(true);
    };

    const openEditModal = (keyItem) => {
        setFormData({ name: keyItem.name, location: keyItem.location });
        setEditingId(keyItem.id);
        setEditMode(true);
        setModalOpen(true);
    };

    const handleSubmit = async () => {
        if (!formData.name.trim()) {
            alert("Key name is required");
            return;
        }

        try {
            if (editMode) {
                await updateKey(editingId, formData);
                alert("Key updated successfully");
            } else {
                await createKey(formData);
                alert("Key created successfully");
            }

            setModalOpen(false);
            await loadKeys();
        } catch (err) {
            console.error(err);
            alert(err.message || "Error occurred");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this key?")) return;

        try {
            await deleteKey(id);
            alert("Key deleted successfully");
            loadKeys();
        } catch (err) {
            console.error(err);
            alert("Failed to delete key");
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 py-10">
                <button
                    onClick={() => navigate("/admin")}
                    className="text-indigo-400 hover:underline mb-4"
                >
                    ← Back to Dashboard
                </button>

                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-4xl font-bold">Admin Key Management</h1>
                    <button
                        onClick={openAddModal}
                        className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-medium"
                    >
                        + Add Key
                    </button>
                </div>

                {loading ? (
                    <p>Loading keys...</p>
                ) : (
                    LOCATIONS.map((loc) => (
                        <div key={loc} className="mb-10">
                            <h2 className="text-2xl font-semibold mb-3">{loc}</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {(keysByLocation[loc] || []).map((key) => (
                                    <div
                                        key={key.id}
                                        className="bg-gray-900 border border-gray-800 p-5 rounded-xl shadow"
                                    >
                                        <h3 className="text-lg font-semibold">{key.name}</h3>
                                        <p className="text-gray-400 text-sm mt-1">
                                            Status: {key.status}
                                        </p>

                                        <div className="mt-4 flex gap-3">
                                            <button
                                                onClick={() => openEditModal(key)}
                                                className="px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(key.id)}
                                                className="px-3 py-1 bg-red-600 hover:bg-red-500 rounded-lg text-sm"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl w-full max-w-md">
                        <h2 className="text-2xl font-bold mb-4">
                            {editMode ? "Edit Key" : "Add Key"}
                        </h2>

                        <label className="block text-sm mb-1">Key Name</label>
                        <input
                            type="text"
                            className="w-full bg-gray-800 p-2 rounded mb-4 outline-none border border-gray-700"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, name: e.target.value }))
                            }
                        />

                        <label className="block text-sm mb-1">Location</label>
                        <select
                            className="w-full bg-gray-800 p-2 rounded mb-4 outline-none border border-gray-700"
                            value={formData.location}
                            onChange={(e) =>
                                setFormData((prev) => ({ ...prev, location: e.target.value }))
                            }
                        >
                            {LOCATIONS.map((loc) => (
                                <option key={loc} value={loc}>
                                    {loc}
                                </option>
                            ))}
                        </select>

                        <div className="flex justify-end gap-3 mt-4">
                            <button
                                onClick={() => setModalOpen(false)}
                                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm"
                            >
                                {editMode ? "Save Changes" : "Add Key"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminKeyManagement;
