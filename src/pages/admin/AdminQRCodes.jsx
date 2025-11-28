import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { fetchAllQRCodes, generateQRCode } from "../../api/qrAPI";
import { useNavigate } from "react-router-dom";

const AdminQRCodes = () => {
    const [qrList, setQrList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState({});
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.role !== "Admin") {
        return (
            <div className="min-h-screen bg-gray-950 text-gray-200 flex items-center justify-center">
                <p className="text-lg">❌ You are not authorized to view this page.</p>
            </div>
        );
    }

    const loadData = async () => {
        try {
            const data = await fetchAllQRCodes();
            setQrList(data);
        } catch {
            alert("Failed to load QR codes");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const generate = async (location) => {
        try {
            setGenerating((prev) => ({ ...prev, [location]: true }));
            const res = await generateQRCode(location);
            alert(`QR for ${location} generated successfully!`);
            loadData();
        } catch (err) {
            alert(err.message);
        } finally {
            setGenerating((prev) => ({ ...prev, [location]: false }));
        }
    };

    const formatDate = (isoString) => {
        if (!isoString) return "Never generated";
        const date = new Date(isoString);
        return date.toLocaleString();
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 text-gray-200 p-8">
                <Navbar />
                <p className="mt-10 text-center">Loading QR codes...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <Navbar />

            <div className="max-w-6xl mx-auto px-6 py-10">
                <button
                    onClick={() => navigate("/admin")}
                    className="mb-4 text-indigo-400 hover:underline"
                >
                    ← Back to Dashboard
                </button>

                <h1 className="text-4xl font-bold mb-2">QR Code Management</h1>
                <p className="text-gray-400 mb-8">
                    Only Admins can generate or regenerate location QR codes.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {qrList.map((item) => (
                        <div
                            key={item.location}
                            className="bg-gray-900 border border-gray-800 p-6 rounded-xl shadow"
                        >
                            <h2 className="text-2xl font-semibold">{item.location}</h2>

                            {/* Last generated timestamp */}
                            <p className="text-gray-400 text-sm mt-1">
                                Last generated:{" "}
                                <span className="text-gray-300 font-medium">
                                    {formatDate(item.lastGenerated)}
                                </span>
                            </p>

                            {/* QR Image */}
                            {item.exists ? (
                                <img
                                    src={item.qrUrl}
                                    alt={`${item.location} QR`}
                                    className="mt-4 border border-gray-700 rounded-lg"
                                />
                            ) : (
                                <div className="mt-4 p-6 border border-gray-700 rounded-lg text-center text-gray-500">
                                    No QR Yet
                                </div>
                            )}

                            {/* Generate / Regenerate */}
                            <button
                                onClick={() => generate(item.location)}
                                disabled={generating[item.location]}
                                className={`mt-4 w-full py-2 rounded-lg font-medium transition ${generating[item.location]
                                    ? "bg-gray-600 cursor-not-allowed"
                                    : "bg-indigo-600 hover:bg-indigo-700"
                                    }`}
                            >
                                {generating[item.location]
                                    ? "Generating..."
                                    : "Generate / Regenerate"}
                            </button>

                            {/* Download */}
                            {item.exists && (
                                <a
                                    href={item.qrUrl}
                                    download={`${item.location}.png`}
                                    className="mt-3 w-full block text-center py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
                                >
                                    Download QR
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminQRCodes;