import React, { useEffect, useState } from "react";
import { adminListVisitors } from "../../api/visitorAPI";

const AdminVisitorHistory = () => {
    const [visitors, setVisitors] = useState([]);
    const [status, setStatus] = useState("All");
    const [search, setSearch] = useState("");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const loadVisitors = async () => {
        setRefreshing(true);
        setError("");

        try {
            const data = await adminListVisitors({
                status: status === "All" ? "" : status,
                search,
                from: from || "",
                to: to || "",
            });

            setVisitors(data);
        } catch (err) {
            console.error(err);
            setError(err.message || "Failed to load visitor history");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadVisitors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status]);

    const handleExportCsv = () => {
        if (!visitors.length) {
            alert("No data to export.");
            return;
        }

        const headers = [
            "Id",
            "VisitorCode",
            "FullName",
            "Email",
            "Phone",
            "Purpose",
            "Reason",
            "RecipientName",
            "RecipientPhone",
            "Department",
            "Status",
            "CreatedAt",
            "CheckInTime",
            "CheckOutTime",
            "ApprovalTime",
            "RejectionTime",
            "RejectionComment",
        ];

        const rows = visitors.map((v) => [
            v.id,
            v.visitorCode || "",
            v.fullName || "",
            v.email || "",
            v.phone || "",
            v.purpose || "",
            (v.reason || "").replace(/\r?\n/g, " "), // flatten newlines
            v.recipientName || "",
            v.recipientPhone || "",
            v.department || "",
            v.status || "",
            v.createdAt ? new Date(v.createdAt).toISOString() : "",
            v.checkInTime ? new Date(v.checkInTime).toISOString() : "",
            v.checkOutTime ? new Date(v.checkOutTime).toISOString() : "",
            v.approvalTime ? new Date(v.approvalTime).toISOString() : "",
            v.rejectionTime ? new Date(v.rejectionTime).toISOString() : "",
            (v.rejectionComment || "").replace(/\r?\n/g, " "),
        ]);

        const csvContent =
            headers.join(",") +
            "\n" +
            rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "visitor_history.csv";
        a.click();
        URL.revokeObjectURL(url);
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

        return <span className={`${base} bg-gray-100 text-gray-700`}>{status}</span>;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading visitor history...
            </div>
        );
    }

    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h1 className="text-2xl font-semibold mb-4">Visitor History</h1>

            {error && (
                <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">
                    {error}
                </div>
            )}

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
                <select
                    className="border p-2 rounded"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="PendingApproval">Pending</option>
                    <option value="CheckedIn">Approved</option>
                    <option value="CheckedOut">Checked Out</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <input
                    type="date"
                    className="border p-2 rounded"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                />

                <input
                    type="date"
                    className="border p-2 rounded"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Search name/email/phone"
                    className="border p-2 rounded flex-1 min-w-[180px]"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && loadVisitors()}
                />

                <button
                    onClick={loadVisitors}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {refreshing ? "Refreshing..." : "Apply"}
                </button>

                <button
                    onClick={handleExportCsv}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Export CSV
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto bg-white shadow rounded">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Purpose</th>
                            <th className="p-3 text-left">Status</th>
                            <th className="p-3 text-left">Requested</th>
                            <th className="p-3 text-left">Check-In</th>
                            <th className="p-3 text-left">Check-Out</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visitors.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="p-3 text-center">
                                    No visitor records found.
                                </td>
                            </tr>
                        ) : (
                            visitors.map((v) => (
                                <tr key={v.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3">{v.fullName}</td>
                                    <td className="p-3">{v.email}</td>
                                    <td className="p-3">{v.purpose}</td>
                                    <td className="p-3">{statusBadge(v.status)}</td>
                                    <td className="p-3">
                                        {v.createdAt ? new Date(v.createdAt).toLocaleString() : "—"}
                                    </td>
                                    <td className="p-3">
                                        {v.checkInTime ? new Date(v.checkInTime).toLocaleString() : "—"}
                                    </td>
                                    <td className="p-3">
                                        {v.checkOutTime ? new Date(v.checkOutTime).toLocaleString() : "—"}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminVisitorHistory;