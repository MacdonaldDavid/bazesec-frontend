import React, { useEffect, useState } from "react";
import { fetchAllEmergencies } from "../api/emergencyAPI";
import EmergencyCard from "../components/EmergencyCard";

const EmergencyPage = () => {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await fetchAllEmergencies();
                setAlerts(data);
            } catch (err) {
                console.error(err);
            }
        };

        load();
    }, []);

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Emergency Alerts</h1>

            <div className="grid gap-4">
                {alerts.map((a) => (
                    <EmergencyCard key={a.id} alert={a} onClick={() => { }} />
                ))}
            </div>

            {alerts.length === 0 && (
                <p className="text-center text-gray-400 mt-10">
                    No emergency alerts found.
                </p>
            )}
        </div>
    );
};

export default EmergencyPage;