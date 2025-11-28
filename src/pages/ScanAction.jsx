import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import QRScanner from "../components/QRScanner";
import { checkoutKey, checkinKey, getKeyById } from "../api/keyAPI";

const ScanAction = () => {
    const { location, keyId } = useParams();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [keyItem, setKeyItem] = useState(null);
    const [scannerActive, setScannerActive] = useState(true);

    // 🔥 Load key info so we know if it's checkout or checkin
    useEffect(() => {
        const load = async () => {
            try {
                const data = await getKeyById(keyId);
                setKeyItem(data);
            } catch (err) {
                console.error(err);
                setMessage("❌ Failed to load key data");
            }
        };

        load();
    }, [keyId]);

    const handleScan = async (scannedText) => {
        if (!scannerActive) return;

        setScannerActive(false); // stop multiple scans
        try {
            const url = new URL(scannedText);
            const payload = url.searchParams.get("payload");

            if (!payload) {
                setMessage("❌ Invalid QR code");
                setScannerActive(true);
                return;
            }

            if (!keyItem) {
                setMessage("❌ Key data not loaded");
                setScannerActive(true);
                return;
            }

            // 🔥 Determine action based on key state
            let response;

            if (keyItem.status === "Available") {
                // CHECK OUT
                response = await checkoutKey(keyId, payload);
                setMessage("🔑 Key successfully checked out!");
            } else {
                // CHECK IN
                response = await checkinKey(keyId, payload);
                setMessage("🔄 Key successfully returned!");
            }

            setTimeout(() => {
                navigate(`/key-management/${location}`);
            }, 1200);

        } catch (err) {
            console.error(err);
            setMessage("❌ Invalid QR code format");
            setScannerActive(true);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-200 px-6 flex flex-col items-center py-10">
            <h1 className="text-2xl font-bold mb-4">
                {keyItem?.status === "Available" ? "Scan to Checkout" : "Scan to Return"}
            </h1>

            {scannerActive && <QRScanner onScan={handleScan} />}

            {message && (
                <p className="mt-6 text-lg font-semibold text-center">
                    {message}
                </p>
            )}
        </div>
    );
};

export default ScanAction;