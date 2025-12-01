import { API_BASE } from "./config";
const API = `${API_BASE}/api/emergency`;

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
});

// Get latest active emergency
export const fetchLatestEmergency = async () => {
    const res = await fetch(`${API}/latest`, {
        headers: authHeader(),
    });

    const json = await res.json();
    return json.data; // null if no active emergency
};

// Get all emergencies (active + resolved)
export const fetchAllEmergencies = async () => {
    const res = await fetch(API, {
        headers: authHeader(),
    });

    const json = await res.json();
    return json.data || [];
};

// Admin: Create emergency
export const createEmergency = async (payload) => {
    const res = await fetch(API, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify(payload),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to create emergency");
    return json.data;
};

// Admin: Resolve emergency
export const resolveEmergency = async (id, resolutionNote) => {
    const res = await fetch(`${API}/${id}/resolve`, {
        method: "PATCH",
        headers: authHeader(),
        body: JSON.stringify({ resolutionNote }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to resolve emergency");
    return json;
};

// admin delete emergency
export const deleteEmergency = async (id) => {
    const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: authHeader(),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.message || "Failed to delete emergency");
    return json;
};
