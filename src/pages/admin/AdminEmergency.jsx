import React, { useEffect, useState } from "react";
import {
    fetchAllEmergencies,
    createEmergency,
    resolveEmergency,
} from "../../api/emergencyAPI";

const AdminEmergency = () => {
    const [alerts, setAlerts] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        message: "",
        severity: "Critical",
        location: "",
    });

    const load = async () => {
        const data = await fetchAllEmergencies();
        setAlerts(data);
    };

    useEffect(() => {
        load();
    }, []);

    const handleCreate = async () => {
        if (!formData.title || !formData.message) {
            alert("Please fill all fields");
            return;
        }

        try {
            await createEmergency(formData);
            alert("Emergency alert created!");
            setFormData({ title: "", message: "", severity: "Critical", location: "" });
            load();
        } catch (err) {
            alert(err.message);
        }
    };

    const handleResolve = async (id) => {
        const note = prompt("Add resolution note (optional):");
        await resolveEmergency(id, note || "");
        alert("Alert resolved!");
        load();
    };

    return (
        <div className="max-w-3xl mx-auto p-6 text-gray-100">
            <h1 className="text-3xl font-bold mb-6">Admin — Emergency Alerts</h1>

            {/* Create Emergency */}
            <div className="bg-gray-900 p-5 rounded-xl border border-gray-700 mb-10">
                <h2 className="text-xl font-semibold mb-4">Create Emergency Alert</h2>

                <input
                    type="text"
                    className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-3"
                    placeholder="Title"
                    value={formData.title}
                    onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                />

                <textarea
                    className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-3"
                    placeholder="Message / Description"
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                />

                <select
                    className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-3"
                    value={formData.severity}
                    onChange={(e) =>
                        setFormData((p) => ({ ...p, severity: e.target.value }))
                    }
                >
                    <option value="Critical">Critical</option>
                    <option value="Warning">Warning</option>
                    <option value="Info">Info</option>
                </select>

                <input
                    type="text"
                    className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-4"
                    placeholder="Location (optional)"
                    value={formData.location}
                    onChange={(e) =>
                        setFormData((p) => ({ ...p, location: e.target.value }))
                    }
                />

                <button
                    onClick={handleCreate}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg"
                >
                    Create Alert
                </button>
            </div>

            {/* All Alerts */}
            <h2 className="text-2xl font-semibold mb-4">All Alerts</h2>

            <div className="grid gap-4">
                {alerts.map((alert) => (
                    <div
                        key={alert.id}
                        className="bg-gray-900 p-5 rounded-xl border border-gray-700"
                    >
                        <h3 className="text-xl font-bold">{alert.title}</h3>
                        <p className="text-gray-300 mt-1">{alert.message}</p>
                        <p className="text-sm text-gray-500 mt-1">
                            Created: {new Date(alert.createdAt).toLocaleString()}
                        </p>

                        {alert.status === "Resolved" ? (
                            <p className="text-green-400 text-sm mt-2">
                                ✔ Resolved ({alert.resolutionNote || "No notes"})
                            </p>
                        ) : (
                            <button
                                onClick={() => handleResolve(alert.id)}
                                className="mt-3 px-3 py-1 bg-green-600 rounded hover:bg-green-500"
                            >
                                Mark as Resolved
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminEmergency;