import { API_BASE } from "./config";
const API = `${API_BASE}/api/AnonymousTips`;

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
});

// ---------------------------------------------
// SUBMIT NEW TIP (Any authenticated user)
// POST /api/AnonymousTips
// ---------------------------------------------
export const submitTip = async (payload) => {
    const res = await fetch(API, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify(payload),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to submit tip");

    return json;
};

// ---------------------------------------------
// ADMIN: GET ALL TIPS
// GET /api/AnonymousTips/admin
// ---------------------------------------------
export const fetchAllTips = async () => {
    const res = await fetch(`${API}/admin`, {
        headers: authHeader(),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to load tips");

    return json.data || [];
};

// ---------------------------------------------
// ADMIN: GET TIP BY ID
// GET /api/AnonymousTips/{id}
// ---------------------------------------------
export const fetchTipById = async (id) => {
    const res = await fetch(`${API}/${id}`, {
        headers: authHeader(),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to load tip details");

    return json.data;
};

// ---------------------------------------------
// ADMIN: UPDATE TIP STATUS
// PATCH /api/AnonymousTips/{id}/status
// ---------------------------------------------
export const updateTipStatus = async (id, updates) => {
    const res = await fetch(`${API}/${id}/status`, {
        method: "PATCH",
        headers: authHeader(),
        body: JSON.stringify(updates),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to update tip status");

    return json;
};