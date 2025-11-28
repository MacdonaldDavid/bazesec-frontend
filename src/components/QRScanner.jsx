import React, { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

const QRScanner = ({ onScan }) => {
    const scannerRef = useRef(null);

    useEffect(() => {
        const scanner = new Html5Qrcode("qr-reader");
        scannerRef.current = scanner;

        // Start camera safely
        const startResult = scanner.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: 250,
            },
            (decodedText) => {
                onScan(decodedText);
                scanner.stop().catch(() => { });
            },
            (errorMessage) => {
                // ignore scanning failures
            }
        );

        // startResult may be a Promise OR undefined
        if (startResult && typeof startResult.catch === "function") {
            startResult.catch((err) =>
                console.error("Camera start error:", err)
            );
        }

        return () => {
            if (scannerRef.current) {
                const clearResult = scannerRef.current.clear();

                // clearResult may not be a Promise — check first
                if (clearResult && typeof clearResult.catch === "function") {
                    clearResult.catch(() => { });
                }
            }
        };
    }, [onScan]);

    return (
        <div className="flex justify-center mt-4">
            <div
                id="qr-reader"
                className="rounded-xl overflow-hidden border border-gray-700"
                style={{ width: "280px", height: "280px" }}
            ></div>
        </div>
    );
};

export default QRScanner;