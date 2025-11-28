import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getVisitorStatus } from "../api/visitorAPI";

const VisitorPending = () => {
    const navigate = useNavigate();
    const visitorId = localStorage.getItem("visitorId");

    const [info, setInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    // Redirect if no session
    useEffect(() => {
        if (!visitorId) {
            navigate("/visitor-login");
        }
    }, [visitorId, navigate]);

    const loadStatus = async () => {
        if (!visitorId) return;

        setRefreshing(true);
        setError("");

        try {
            const data = await getVisitorStatus(visitorId);
            setInfo(data);

            if (data.status === "CheckedIn") {
                // Approved → redirect
                navigate("/visitor/dashboard");
            }

            if (data.status === "Rejected") {
                // Rejected → clear session & redirect
                alert("Your visit request was rejected by an officer.");
                localStorage.removeItem("visitorId");
                navigate("/visitor-login");
            }

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    // Load once
    useEffect(() => {
        loadStatus();
    }, []);

    // Auto-refresh every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            loadStatus();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-600">
                Checking your status...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="bg-white shadow-md p-6 rounded-lg w-full max-w-md">
                <h2 className="text-xl font-semibold text-center mb-4">
                    Visit Request Pending
                </h2>

                {error && (
                    <p className="bg-red-100 text-red-600 p-2 rounded text-sm mb-3">
                        {error}
                    </p>
                )}

                <div className="space-y-2 text-gray-700">
                    <p><strong>Name:</strong> {info.fullName}</p>
                    <p><strong>Email:</strong> {info.email}</p>
                    <p><strong>Purpose:</strong> {info.purpose}</p>
                    <p><strong>Reason:</strong> {info.reason}</p>

                    <p>
                        <strong>Status:</strong>{" "}
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                            {info.status}
                        </span>
                    </p>
                </div>

                <button
                    onClick={loadStatus}
                    disabled={refreshing}
                    className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    {refreshing ? "Refreshing..." : "Refresh Status"}
                </button>

                <p className="text-center mt-3 text-sm text-gray-500">
                    An officer is reviewing your request.
                </p>
            </div>
        </div>
    );
};

export default VisitorPending;