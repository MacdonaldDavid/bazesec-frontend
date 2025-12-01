import { API_BASE } from "./config";
const API_URL = `${API_BASE}/api/personnel`;

// GET all personnel (grouped by guardpost)
export const fetchPersonnel = async () => {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to load personnel");
    const json = await res.json();
    return json.data; // backend returns { message, data }
};

// CREATE
export const createPersonnel = async (person) => {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(person),
    });

    if (!res.ok) throw new Error("Failed to create personnel");
    const data = await res.json();
    return data.data;
};

// UPDATE
export const updatePersonnel = async (id, person) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(person),
    });

    if (!res.ok) throw new Error("Failed to update personnel");
    const data = await res.json();
    return data.data;
};

// DELETE
export const deletePersonnel = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete personnel");
    return true;
};
