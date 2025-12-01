import { API_BASE } from "./config";
const API = `${API_BASE}/api/visitor`;

// ---------- PUBLIC VISITOR APIS ----------

// 1. Submit a visit request (always goes to PendingApproval)
export const requestVisit = async (payload) => {
    const res = await fetch(`${API}/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to submit request");

    return json.data;
};

// 2. Check visitor status by ID
export const getVisitorStatus = async (id) => {
    const res = await fetch(`${API}/status/${id}`);
    const json = await res.json();

    if (!res.ok) throw new Error(json.message || "Failed to fetch status");

    return json.data;
};

// 3. Checkout visitor
export const checkoutVisitor = async (id) => {
    const res = await fetch(`${API}/checkout/${id}`, {
        method: "PATCH",
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to checkout");

    return json.data;
};

// ---------- ADMIN APIS (Requires JWT) ----------

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
});

// 4. Admin: List all visitors (filters optional)
export const adminListVisitors = async ({
    status = "",
    search = "",
    from = "",
    to = "",
} = {}) => {
    const params = new URLSearchParams();

    if (status) params.append("status", status);
    if (search) params.append("search", search);
    if (from) params.append("from", from);
    if (to) params.append("to", to);

    const res = await fetch(`${API}/admin/list?${params.toString()}`, {
        headers: authHeader(),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to load visitor list");

    return json.data;
};

// 5. Admin: Approve visitor
export const adminApproveVisitor = async (id, approvalNote = "") => {
    const res = await fetch(`${API}/admin/${id}/approve`, {
        method: "PATCH",
        headers: authHeader(),
        body: JSON.stringify({ approvalNote }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to approve visitor");

    return json.data;
};

// 6. Admin: Reject visitor
export const adminRejectVisitor = async (id, rejectionComment = "") => {
    const res = await fetch(`${API}/admin/${id}/reject`, {
        method: "PATCH",
        headers: authHeader(),
        body: JSON.stringify({ rejectionComment }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to reject visitor");

    return json.data;
};

// 7. Admin checks in visitor
export const adminCheckInVisitor = async (id) => {
    const res = await fetch(`${API_BASE}/api/visitor/admin/${id}/checkin`, {
        method: "PATCH",
        headers: authHeader(),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to check in visitor");
    return json.data;
};

// 8. Admin checks out visitor
export const adminCheckoutVisitor = async (id) => {
    const res = await fetch(`${API_BASE}/api/visitor/admin/${id}/checkout`, {
        method: "PATCH",
        headers: authHeader(),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to check out visitor");
    return json.data;
};