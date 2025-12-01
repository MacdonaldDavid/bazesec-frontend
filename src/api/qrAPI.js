import { API_BASE } from "./config";
const API = `${API_BASE}/api/qrcode`;

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
});

// GET all QR codes
export const fetchAllQRCodes = async () => {
    const res = await fetch(API, { headers: authHeader() });
    if (!res.ok) throw new Error("Failed to load QR codes");
    const data = await res.json();
    return data.data;
};

// Generate a QR for a location
export const generateQRCode = async (location) => {
    const res = await fetch(`${API}/generate/${location}`, {
        method: "POST",
        headers: authHeader(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
};

// Get one QR
export const fetchQRCodeForLocation = async (location) => {
    const res = await fetch(`${API}/${location}`, {
        headers: authHeader(),
    });
    if (!res.ok) throw new Error("Failed to load QR");
    return await res.json();
};