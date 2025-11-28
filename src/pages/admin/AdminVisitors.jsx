import React, { useEffect, useState } from "react";
import {
    adminListVisitors,
    adminApproveVisitor,
    adminRejectVisitor,
    adminCheckInVisitor,
    adminCheckoutVisitor,
} from "../../api/visitorAPI";
import { useNavigate } from "react-router-dom";

const AdminVisitors = () => {
    const navigate = useNavigate();

    // DATA + UI STATE
    const [visitors, setVisitors] = useState([]);
    const [filter, setFilter] = useState("PendingApproval");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    // PAGINATION
    const [page, setPage] = useState(1);
    const pageSize = 10;

    // MODAL
    const [selected, setSelected] = useState(null);
    const [rejectReason, setRejectReason] = useState("");
    const [approving, setApproving] = useState(false);
    const [rejecting, setRejecting] = useState(false);

    // LOAD VISITORS
    const loadVisitors = async () => {
        setLoading(true);
        try {
            const data = await adminListVisitors({
                status: filter === "All" ? "" : filter,
                search,
            });
            setVisitors(data || []);
        } catch (err) {
            console.error(err);
            alert("Failed to load visitor list");
        }
        setLoading(false);
    };

    useEffect(() => {
        loadVisitors();
    }, [filter]);

    // PAGINATION CALC
    const totalPages = Math.ceil(visitors.length / pageSize);
    const paginatedVisitors = visitors.slice((page - 1) * pageSize, page * pageSize);

    const statusBadge = (status) => {
        const base = "px-2 py-1 rounded text-xs";

        if (status === "PendingApproval") return <span className={`${base} bg-yellow-100 text-yellow-700`}>Pending</span>;
        if (status === "CheckedIn") return <span className={`${base} bg-green-100 text-green-700`}>Checked In</span>;
        if (status === "CheckedOut") return <span className={`${base} bg-blue-100 text-blue-700`}>Checked Out</span>;
        if (status === "Rejected") return <span className={`${base} bg-red-100 text-red-700`}>Rejected</span>;
    };

    // CSV EXPORT FUNCTION
    const exportCSV = () => {
        if (visitors.length === 0) return alert("No visitor data to export.");

        const headers = [
            "ID",
            "VisitorCode",
            "FullName",
            "Email",
            "Phone",
            "Purpose",
            "Reason",
            "Status",
            "CreatedAt",
            "ApprovalTime",
            "CheckInTime",
            "CheckOutTime",
            "RejectionComment",
        ];

        const rows = visitors.map((v) => [
            v.id,
            v.visitorCode || "",
            v.fullName,
            v.email,
            v.phone || "",
            v.purpose,
            v.reason,
            v.status,
            v.createdAt,
            v.approvalTime || "",
            v.checkInTime || "",
            v.checkOutTime || "",
            v.rejectionComment || "",
        ]);

        const csvContent =
            headers.join(",") +
            "\n" +
            rows.map((row) => row.map((val) => `"${val}"`).join(",")).join("\n");

        const blob = new Blob([csvContent], { type: "text/csv" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "BazeSecVisitors.csv";
        link.click();
    };

    const handleApprove = async (id) => {
        setApproving(true);
        try {
            await adminApproveVisitor(id);
            alert("Visitor approved & checked in.");
            setSelected(null);
            loadVisitors();
        } catch (err) {
            alert(err.message);
        }
        setApproving(false);
    };

    const handleReject = async (id) => {
        if (!rejectReason.trim()) return alert("Rejection reason required.");

        setRejecting(true);
        try {
            await adminRejectVisitor(id, rejectReason);
            alert("Visitor rejected.");
            setRejectReason("");
            setSelected(null);
            loadVisitors();
        } catch (err) {
            alert(err.message);
        }
        setRejecting(false);
    };

    const handleManualCheckIn = async (id) => {
        try {
            await adminCheckInVisitor(id);
            alert("Visitor manually checked in.");
            setSelected(null);
            loadVisitors();
        } catch (err) {
            alert(err.message);
        }
    };

    const handleManualCheckOut = async (id) => {
        try {
            await adminCheckoutVisitor(id);
            alert("Visitor manually checked out.");
            setSelected(null);
            loadVisitors();
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading)
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading visitors...
            </div>
        );

    return (
        <div className="p-6 max-w-6xl mx-auto">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Visitor Management</h1>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap items-center gap-4 mb-4">
                <select
                    className="border p-2 rounded"
                    value={filter}
                    onChange={(e) => {
                        setFilter(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="PendingApproval">Pending Approval</option>
                    <option value="CheckedIn">Checked In</option>
                    <option value="CheckedOut">Checked Out</option>
                    <option value="Rejected">Rejected</option>
                    <option value="All">All Visitors</option>
                </select>

                <input
                    type="text"
                    placeholder="Search..."
                    className="border p-2 rounded flex-1"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button
                    onClick={loadVisitors}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Search
                </button>
            </div>

            <div className="w-full flex justify-between items-center gap-3 mb-6">
                <button
                    onClick={() => navigate("/admin")}
                    className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                    ← Back to Admin Dashboard
                </button>
                <button
                    onClick={exportCSV}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Export CSV
                </button>
            </div>


            {/* TABLE */}
            <div className="overflow-x-auto bg-white shadow rounded">
                <table className="w-full text-sm text-gray-900">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Purpose</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-left">Requested</th>
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {paginatedVisitors.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-4 text-center text-gray-500">
                                    No visitors found.
                                </td>
                            </tr>
                        ) : (
                            paginatedVisitors.map((v) => (
                                <tr key={v.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3">{v.fullName}</td>
                                    <td className="p-3">{v.purpose}</td>
                                    <td className="p-3">{statusBadge(v.status)}</td>
                                    <td className="p-3">
                                        {new Date(v.createdAt).toLocaleString()}
                                    </td>
                                    <td className="p-3">
                                        <button
                                            className="text-blue-600 hover:underline"
                                            onClick={() => setSelected(v)}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-4">
                    <button
                        disabled={page === 1}
                        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                        onClick={() => setPage(page - 1)}
                    >
                        Prev
                    </button>

                    {[...Array(totalPages)].map((_, idx) => (
                        <button
                            key={idx}
                            className={`px-3 py-1 rounded ${page === idx + 1
                                ? "bg-blue-600 text-white"
                                : "bg-gray-200 hover:bg-gray-300"
                                }`}
                            onClick={() => setPage(idx + 1)}
                        >
                            {idx + 1}
                        </button>
                    ))}

                    <button
                        disabled={page === totalPages}
                        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>
                </div>
            )}

            {/* MODAL */}
            {selected && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded w-full max-w-md shadow-lg text-gray-900">
                        <h2 className="text-xl font-bold mb-3">Visitor Details</h2>

                        {/* TIMELINE */}
                        <div className="mb-4  pl-4 space-y-3">
                            {/* Requested */}
                            <div className="relative">
                                <div className="absolute -left-4 top-1 w-3 h-3 bg-blue-600 rounded-full"></div>
                                <p className="text-sm">
                                    <strong>Requested:</strong> {new Date(selected.createdAt).toLocaleString()}
                                </p>
                            </div>

                            {/* Approved */}
                            <div className="relative">
                                <div className={`absolute -left-4 top-1 w-3 h-3 rounded-full
                  ${selected.approvalTime
                                        ? "bg-green-600"
                                        : "border border-gray-500 bg-white"
                                    }
                `}></div>
                                <p className="text-sm">
                                    <strong>Approved:</strong>{" "}
                                    {selected.approvalTime
                                        ? new Date(selected.approvalTime).toLocaleString()
                                        : "—"}
                                </p>
                            </div>

                            {/* Check In */}
                            <div className="relative">
                                <div className={`absolute -left-4 top-1 w-3 h-3 rounded-full
                  ${selected.checkInTime
                                        ? "bg-green-600"
                                        : "border border-gray-500 bg-white"
                                    }
                `}></div>
                                <p className="text-sm">
                                    <strong>Checked In:</strong>{" "}
                                    {selected.checkInTime
                                        ? new Date(selected.checkInTime).toLocaleString()
                                        : "—"}
                                </p>
                            </div>

                            {/* Check Out */}
                            <div className="relative">
                                <div className={`absolute -left-4 top-1 w-3 h-3 rounded-full
                  ${selected.checkOutTime
                                        ? "bg-blue-600"
                                        : "border border-gray-500 bg-white"
                                    }
                `}></div>
                                <p className="text-sm">
                                    <strong>Checked Out:</strong>{" "}
                                    {selected.checkOutTime
                                        ? new Date(selected.checkOutTime).toLocaleString()
                                        : "—"}
                                </p>
                            </div>

                            {/* Rejected */}
                            {selected.status === "Rejected" && (
                                <div className="relative">
                                    <div className="absolute -left-4 top-1 w-3 h-3 bg-red-600 rounded-full"></div>
                                    <p className="text-sm">
                                        <strong>Rejected:</strong>{" "}
                                        {new Date(selected.rejectionTime).toLocaleString()}
                                        <br />
                                        <strong>Reason:</strong> {selected.rejectionComment || "—"}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* DETAILS */}
                        <div className="space-y-1 text-sm mb-4">
                            <p><strong>Name:</strong> {selected.fullName}</p>
                            <p><strong>Email:</strong> {selected.email}</p>
                            <p><strong>Phone:</strong> {selected.phone || "—"}</p>
                            <p><strong>Purpose:</strong> {selected.purpose}</p>
                            <p><strong>Reason:</strong> {selected.reason}</p>
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="space-y-2">
                            {selected.status === "PendingApproval" && (
                                <>
                                    <button
                                        onClick={() => handleApprove(selected.id)}
                                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                                    >
                                        {approving ? "Approving..." : "Approve & Check In"}
                                    </button>

                                    <textarea
                                        className="w-full border p-2 rounded"
                                        placeholder="Reason for rejection"
                                        value={rejectReason}
                                        onChange={(e) => setRejectReason(e.target.value)}
                                    />

                                    <button
                                        onClick={() => handleReject(selected.id)}
                                        className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
                                    >
                                        {rejecting ? "Rejecting..." : "Reject"}
                                    </button>
                                </>
                            )}

                            {/* Manual check-in */}
                            {selected.status !== "Rejected" &&
                                !selected.checkInTime &&
                                selected.approvalTime && (
                                    <button
                                        onClick={() => handleManualCheckIn(selected.id)}
                                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                                    >
                                        Manual Check In
                                    </button>
                                )}

                            {/* Manual check-out */}
                            {selected.checkInTime && !selected.checkOutTime && (
                                <button
                                    onClick={() => handleManualCheckOut(selected.id)}
                                    className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
                                >
                                    Manual Check Out
                                </button>
                            )}
                        </div>

                        <button
                            onClick={() => setSelected(null)}
                            className="mt-4 w-full bg-gray-300 py-2 rounded hover:bg-gray-400 text-white"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminVisitors;
