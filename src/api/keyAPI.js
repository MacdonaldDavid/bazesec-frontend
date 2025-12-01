import { API_BASE } from "./config";
const API = `${API_BASE}/api/key`;

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
});

// GET – grouped by location
export const fetchAllKeys = async () => {
    const res = await fetch(API, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    });
    if (!res.ok) throw new Error("Failed to load keys");
    const json = await res.json();
    return json.data; // dictionary grouped by location
};

export const fetchKeysByLocation = async (location) => {
    const res = await fetch(`${API}/location/${location}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    });

    const json = await res.json();

    if (!res.ok) throw new Error(json.message || "Failed to load keys");

    return json.data || []; // MUST return array
};

// GET a single key by ID
export const getKeyById = async (id) => {
    const res = await fetch(`${API}/${id}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    });

    const json = await res.json();

    if (!res.ok) throw new Error(json.message || "Failed to load key");

    return json.data; // return actual key object
};

// 🔐 CHECKOUT with encrypted payload
export const checkoutKey = async (keyId, payload) => {
    const res = await fetch(`${API}/${keyId}/checkout`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({ payload }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to check out key");
    return data;
};

// 🔐 CHECKIN with encrypted payload (we might use this later)
export const checkinKey = async (keyId, payload) => {
    const res = await fetch(`${API}/${keyId}/checkin`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({ payload }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to return key");
    return data;
};

// 🔹 ADMIN ONLY – CREATE KEY
export const createKey = async ({ name, location }) => {
    const res = await fetch(API, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({ name, location }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to create key");
    return data.data;
};

// 🔹 ADMIN ONLY – UPDATE KEY
export const updateKey = async (id, { name, location }) => {
    const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify({ name, location }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to update key");
    return data.data;
};

// 🔹 ADMIN ONLY – DELETE KEY
export const deleteKey = async (id) => {
    const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    });

    if (!res.ok) throw new Error("Failed to delete key");
    return true;
};