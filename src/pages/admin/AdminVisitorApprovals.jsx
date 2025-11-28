import React, { useEffect, useState } from "react";
import {
    adminListVisitors,
    adminApproveVisitor,
    adminRejectVisitor,
} from "../../api/visitorAPI";

const AdminVisitorApprovals = () => {
    const [visitors, setVisitors] = useState([]);
    const [filter, setFilter] = useState("PendingApproval");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const [selected, setSelected] = useState(null);
    const [rejectReason, setRejectReason] = useState("");
    const [rejecting, setRejecting] = useState(false);
    const [approving, setApproving] = useState(false);
    const [error, setError] = useState("");
    const [showMore, setShowMore] = useState(false);

    const loadVisitors = async () => {
        setRefreshing(true);
        try {
            const data = await adminListVisitors({
                status: filter === "All" ? "" : filter,
                search,
            });
            setVisitors(data);
        } catch (err) {
            console.error(err);
            setError("Failed to load visitor list");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadVisitors();
    }, [filter]);

    const handleApprove = async (id) => {
        setApproving(true);
        try {
            await adminApproveVisitor(id);
            alert("Visitor approved successfully!");
            setSelected(null);
            loadVisitors();
        } catch (err) {
            setError(err.message);
        } finally {
            setApproving(false);
        }
    };

    const handleReject = async (id) => {
        if (!rejectReason.trim()) {
            alert("Please provide a rejection reason.");
            return;
        }

        setRejecting(true);
        try {
            await adminRejectVisitor(id, rejectReason);
            alert("Visitor rejected successfully.");
            setSelected(null);
            loadVisitors();
        } catch (err) {
            setError(err.message);
        } finally {
            setRejecting(false);
        }
    };

    const statusBadge = (status) => {
        const base = "px-2 py-1 rounded text-xs";

        if (status === "PendingApproval")
            return <span className={`${base} bg-yellow-100 text-yellow-700`}>Pending</span>;

        if (status === "CheckedIn")
            return <span className={`${base} bg-green-100 text-green-700`}>Approved</span>;

        if (status === "CheckedOut")
            return <span className={`${base} bg-blue-100 text-blue-700`}>Checked Out</span>;

        if (status === "Rejected")
            return <span className={`${base} bg-red-100 text-red-700`}>Rejected</span>;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading visitor list...
            </div>
        );
    }

    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h1 className="text-2xl font-semibold mb-4">Visitor Approvals</h1>

            {/* error handling  */}
            {error && (
                <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">
                    {error}
                </div>
            )}


            {/* Filters + Search */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
                <select
                    className="border p-2 rounded"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="PendingApproval">Pending Approval</option>
                    <option value="CheckedIn">Approved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="CheckedOut">Checked Out</option>
                    <option value="All">All Visitors</option>
                </select>

                <input
                    type="text"
                    placeholder="Search by name/email/phone"
                    className="border p-2 rounded flex-1"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && loadVisitors()}
                />

                <button
                    onClick={loadVisitors}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {refreshing ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {/* Summary Badges */}
            <div className="flex gap-4 mt-2 mb-4">
                <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-sm">
                    Pending: {visitors.filter(v => v.status === "PendingApproval").length}
                </div>

                <div className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm">
                    Approved: {visitors.filter(v => v.status === "CheckedIn").length}
                </div>

                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                    Checked Out: {visitors.filter(v => v.status === "CheckedOut").length}
                </div>

                <div className="bg-red-100 text-red-800 px-3 py-1 rounded text-sm">
                    Rejected: {visitors.filter(v => v.status === "Rejected").length}
                </div>
            </div>

            {/* Visitors Table */}
            <div className="overflow-x-auto bg-white shadow rounded">
                <table className="w-full text-sm">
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
                        {visitors.length === 0 ? (
                            <tr>
                                <td className="p-3 text-center" colSpan="5">
                                    No visitors found.
                                </td>
                            </tr>
                        ) : (
                            visitors.map((v) => (
                                <tr
                                    key={v.id}
                                    className={
                                        `border-b hover:bg-gray-50 ` +
                                        (v.status === "PendingApproval" ? "bg-yellow-50" : "")
                                    }
                                >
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

            {/* VIEW / APPROVE / REJECT MODAL */}
            {selected && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                        <h2 className="text-xl font-semibold mb-3">Visitor Details</h2>

                        <div className="space-y-1 text-sm">
                            <p><strong>Name:</strong> {selected.fullName}</p>
                            <p><strong>Email:</strong> {selected.email}</p>
                            <p><strong>Phone:</strong> {selected.phone || "N/A"}</p>
                            <p><strong>Purpose:</strong> {selected.purpose}</p>
                            <p><strong>Reason:</strong> {selected.reason}</p>
                            <button
                                className="text-blue-600 text-sm underline mt-1"
                                onClick={() => setShowMore(!showMore)}
                            >
                                {showMore ? "Hide extra details" : "Show extra details"}
                            </button>

                            {showMore && (
                                <div className="mt-3 text-sm space-y-1 bg-gray-50 p-3 rounded border">
                                    <p><strong>Visitor Code:</strong> {selected.visitorCode || "N/A"}</p>
                                    <p><strong>ID:</strong> {selected.id}</p>
                                    <p><strong>Submitted At:</strong> {new Date(selected.createdAt).toLocaleString()}</p>

                                    {selected.approvalTime && (
                                        <p><strong>Approval Time:</strong> {new Date(selected.approvalTime).toLocaleString()}</p>
                                    )}

                                    {selected.checkInTime && (
                                        <p><strong>Check-In Time:</strong> {new Date(selected.checkInTime).toLocaleString()}</p>
                                    )}

                                    {selected.checkOutTime && (
                                        <p><strong>Check-Out Time:</strong> {new Date(selected.checkOutTime).toLocaleString()}</p>
                                    )}

                                    {selected.rejectionComment && (
                                        <p><strong>Rejection Comment:</strong> {selected.rejectionComment}</p>
                                    )}
                                </div>
                            )}

                            {selected.recipientName && (
                                <p><strong>Recipient:</strong> {selected.recipientName}</p>
                            )}

                            {selected.recipientPhone && (
                                <p><strong>Recipient Phone:</strong> {selected.recipientPhone}</p>
                            )}

                            {selected.department && (
                                <p><strong>Department:</strong> {selected.department}</p>
                            )}

                            <p><strong>Status:</strong> {statusBadge(selected.status)}</p>
                            <p>
                                <strong>Requested:</strong>{" "}
                                {new Date(selected.createdAt).toLocaleString()}
                            </p>
                        </div>

                        {/* Approve / Reject Buttons */}
                        {selected.status === "PendingApproval" && (
                            <div className="mt-4 space-y-2">
                                <button
                                    disabled={approving}
                                    onClick={() => handleApprove(selected.id)}
                                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                                >
                                    {approving ? "Approving..." : "Approve Visitor"}
                                </button>

                                <textarea
                                    placeholder="Reason for rejection (required)"
                                    className="w-full p-2 border rounded"
                                    value={rejectReason}
                                    onChange={(e) => setRejectReason(e.target.value)}
                                />

                                <button
                                    disabled={rejecting}
                                    onClick={() => handleReject(selected.id)}
                                    className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
                                >
                                    {rejecting ? "Rejecting..." : "Reject Visitor"}
                                </button>
                            </div>
                        )}

                        <button
                            className="mt-4 w-full bg-gray-300 py-2 rounded hover:bg-gray-400"
                            onClick={() => {
                                setSelected(null);
                                setRejectReason("");
                            }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Global Approve/Reject Loading Overlay */}
            {(approving || rejecting) && (
                <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-50">
                    <div className="bg-white p-4 rounded shadow text-center">
                        {approving ? "Approving visitor..." : "Rejecting visitor..."}
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminVisitorApprovals;