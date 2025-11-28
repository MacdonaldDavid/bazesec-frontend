import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getVisitorStatus, checkoutVisitor } from "../api/visitorAPI";

const VisitorDashboard = () => {
    const navigate = useNavigate();
    const visitorId = localStorage.getItem("visitorId");

    const [info, setInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [checkingOut, setCheckingOut] = useState(false);
    const [error, setError] = useState("");

    // Redirect if no visitor session exists
    useEffect(() => {
        if (!visitorId) {
            navigate("/visitor-login");
        }
    }, [visitorId, navigate]);

    // Load visitor data
    const loadStatus = async () => {
        if (!visitorId) return;

        setError("");

        try {
            const data = await getVisitorStatus(visitorId);
            setInfo(data);

            if (data.status === "PendingApproval") {
                navigate("/visitor/pending");
            }

            if (data.status === "Rejected") {
                alert("Your request has been rejected.");
                localStorage.removeItem("visitorId");
                navigate("/visitor-login");
            }

            if (data.status === "CheckedOut") {
                localStorage.removeItem("visitorId");
                navigate("/visitor-login");
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStatus();
    }, []);

    const handleCheckout = async () => {
        if (!visitorId) return;

        setCheckingOut(true);

        try {
            await checkoutVisitor(visitorId);

            // Clear visitor session
            localStorage.removeItem("visitorId");

            alert("You have successfully checked out.");
            navigate("/visitor-login");
        } catch (err) {
            setError(err.message);
        } finally {
            setCheckingOut(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-700">
                Loading your dashboard...
            </div>
        );
    }

    if (!info) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-700">
                Unable to load visitor details.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
            <div className="bg-white shadow-md p-6 rounded-lg w-full max-w-md">
                <h2 className="text-2xl font-semibold text-center">Visitor Dashboard</h2>

                {error && (
                    <p className="bg-red-100 text-red-600 p-2 mt-3 rounded text-sm">
                        {error}
                    </p>
                )}

                <div className="mt-4 space-y-2 text-gray-700">
                    <p><strong>Name:</strong> {info.fullName}</p>
                    <p><strong>Email:</strong> {info.email}</p>
                    <p><strong>Phone:</strong> {info.phone || "N/A"}</p>
                    <p><strong>Purpose:</strong> {info.purpose}</p>
                    <p><strong>Reason:</strong> {info.reason}</p>

                    <p>
                        <strong>Status:</strong>{" "}
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                            {info.status}
                        </span>
                    </p>

                    <p>
                        <strong>Checked In:</strong>{" "}
                        {info.checkInTime ? new Date(info.checkInTime).toLocaleString() : "N/A"}
                    </p>

                    {info.approvalTime && (
                        <p>
                            <strong>Approved:</strong>{" "}
                            {new Date(info.approvalTime).toLocaleString()}
                        </p>
                    )}
                </div>

                <button
                    onClick={handleCheckout}
                    disabled={checkingOut}
                    className="mt-6 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
                >
                    {checkingOut ? "Checking Out..." : "Check Out"}
                </button>

                <p className="text-center mt-3 text-xs text-gray-500">
                    Thank you for visiting Baze University.
                </p>
            </div>
        </div>
    );
};

export default VisitorDashboard;