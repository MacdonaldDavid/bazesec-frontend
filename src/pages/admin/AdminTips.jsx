import React, { useEffect, useState } from "react";
import { fetchAllTips, fetchTipById, updateTipStatus } from "../../api/tipAPI";
import Navbar from "../../components/Navbar";
import { FaSearch, FaTimes } from "react-icons/fa";

const statusColors = {
    New: "bg-red-900/50 text-red-300 border border-red-600/40",
    InReview: "bg-yellow-900/40 text-yellow-300 border border-yellow-600/40",
    Resolved: "bg-green-900/40 text-green-300 border border-green-600/40",
    Dismissed: "bg-gray-800 text-gray-400 border border-gray-600/40",
};

const priorityColors = {
    Low: "text-blue-300",
    Medium: "text-gray-300",
    High: "text-red-300",
};

const AdminTips = () => {
    const [tips, setTips] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    const [filterStatus, setFilterStatus] = useState("");
    const [search, setSearch] = useState("");

    const loadTips = async () => {
        try {
            const data = await fetchAllTips();
            setTips(data);
            setFiltered(data);
        } catch (err) {
            console.error(err);
            alert("Failed to load tips.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTips();
    }, []);

    const applyFilters = () => {
        let result = [...tips];

        if (filterStatus) {
            result = result.filter((t) => t.status === filterStatus);
        }

        if (search.trim() !== "") {
            result = result.filter(
                (t) =>
                    t.title?.toLowerCase().includes(search.toLowerCase()) ||
                    t.description?.toLowerCase().includes(search.toLowerCase()) ||
                    t.location?.toLowerCase().includes(search.toLowerCase())
            );
        }

        setFiltered(result);
    };

    useEffect(() => {
        applyFilters();
    }, [search, filterStatus, tips]);

    const openTip = async (id) => {
        try {
            const data = await fetchTipById(id);
            setSelected(data);
        } catch (err) {
            console.error(err);
            alert("Failed to load tip details.");
        }
    };

    const handleUpdateStatus = async () => {
        try {
            await updateTipStatus(selected.id, {
                status: selected.status,
                priority: selected.priority,
                internalNotes: selected.internalNotes,
            });

            alert("Tip updated successfully.");

            setSelected(null);
            loadTips();
        } catch (err) {
            alert(err.message || "Update failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <Navbar />

            <main className="px-4 py-10 max-w-6xl mx-auto">
                <h1 className="text-3xl font-semibold mb-6">Anonymous Tips</h1>

                {/* FILTER BAR */}
                <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">

                    {/* SEARCH */}
                    <div className="flex items-center w-full md:w-1/2 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2">
                        <FaSearch className="text-gray-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Search tips..."
                            className="bg-transparent text-gray-100 w-full focus:outline-none"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* STATUS FILTER */}
                    <div>
                        <select
                            className="bg-gray-800 border border-gray-700 text-gray-100 px-3 py-2 rounded-lg text-sm"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="New">New</option>
                            <option value="InReview">In Review</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Dismissed">Dismissed</option>
                        </select>
                    </div>
                </div>

                {/* LOADING */}
                {loading && <p className="text-gray-400">Loading tips…</p>}

                {/* TABLE */}
                {!loading && filtered.length === 0 && (
                    <p className="text-gray-400">No tips found.</p>
                )}

                {!loading && filtered.length > 0 && (
                    <div className="overflow-x-auto border border-gray-800 rounded-xl">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-900 border-b border-gray-800">
                                <tr className="text-left text-gray-300">
                                    <th className="p-3">Title</th>
                                    <th className="p-3">Category</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Priority</th>
                                    <th className="p-3">Location</th>
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {filtered.map((tip) => (
                                    <tr key={tip.id} className="hover:bg-gray-900/60">
                                        <td className="p-3">{tip.title || "Untitled"}</td>
                                        <td className="p-3 text-gray-300">{tip.category}</td>
                                        <td className="p-3">
                                            <span
                                                className={`px-2 py-1 rounded-lg text-xs ${statusColors[tip.status]}`}
                                            >
                                                {tip.status}
                                            </span>
                                        </td>
                                        <td className={`p-3 ${priorityColors[tip.priority]}`}>
                                            {tip.priority}
                                        </td>
                                        <td className="p-3">{tip.location || "—"}</td>
                                        <td className="p-3">
                                            {new Date(tip.createdAt).toLocaleString()}
                                        </td>
                                        <td className="p-3">
                                            <button
                                                onClick={() => openTip(tip.id)}
                                                className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs"
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* MODAL */}
                {selected && (
                    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                        <div
                            className="bg-gray-900 w-full max-w-2xl rounded-xl border border-gray-700 p-6 relative"
                        >
                            {/* CLOSE */}
                            <button
                                onClick={() => setSelected(null)}
                                className="absolute top-3 right-3 text-gray-400 hover:text-gray-200"
                            >
                                <FaTimes />
                            </button>

                            <h2 className="text-xl font-semibold mb-4">{selected.title || "Untitled Tip"}</h2>

                            <div className="space-y-3 text-gray-300">

                                <p>
                                    <span className="font-medium text-gray-200">Category:</span>{" "}
                                    {selected.category}
                                </p>

                                <p>
                                    <span className="font-medium text-gray-200">Location:</span>{" "}
                                    {selected.location || "—"}
                                </p>

                                <p>
                                    <span className="font-medium text-gray-200">Description:</span>
                                    <br />
                                    <span className="text-gray-300">{selected.description}</span>
                                </p>

                                <p>
                                    <span className="font-medium text-gray-200">Reporter Role:</span>{" "}
                                    {selected.reporterRole}
                                </p>

                                {/* STATUS */}
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <select
                                        value={selected.status}
                                        onChange={(e) =>
                                            setSelected({ ...selected, status: e.target.value })
                                        }
                                        className="
                      bg-gray-800 border border-gray-700 
                      text-gray-100 px-3 py-2 rounded-lg text-sm w-full
                    "
                                    >
                                        <option value="New">New</option>
                                        <option value="InReview">In Review</option>
                                        <option value="Resolved">Resolved</option>
                                        <option value="Dismissed">Dismissed</option>
                                    </select>
                                </div>

                                {/* PRIORITY */}
                                <div>
                                    <label className="block text-sm font-medium mb-1">Priority</label>
                                    <select
                                        value={selected.priority}
                                        onChange={(e) =>
                                            setSelected({ ...selected, priority: e.target.value })
                                        }
                                        className="
                      bg-gray-800 border border-gray-700 
                      text-gray-100 px-3 py-2 rounded-lg text-sm w-full
                    "
                                    >
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>

                                {/* NOTES */}
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Internal Notes
                                    </label>
                                    <textarea
                                        rows="4"
                                        className="
                      bg-gray-800 border border-gray-700 
                      text-gray-100 px-3 py-2 rounded-lg text-sm w-full
                      placeholder-gray-500
                    "
                                        value={selected.internalNotes || ""}
                                        onChange={(e) =>
                                            setSelected({ ...selected, internalNotes: e.target.value })
                                        }
                                        placeholder="Optional admin notes..."
                                    ></textarea>
                                </div>

                                <button
                                    onClick={handleUpdateStatus}
                                    className="
                    w-full bg-indigo-600 hover:bg-indigo-500 
                    text-white rounded-lg px-4 py-2 mt-3 font-medium
                  "
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminTips;