import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { fetchKeysByLocation } from "../api/keyAPI";
import KeyCard from "../components/KeyCard";

const LocationKeys = () => {
    const { location } = useParams();
    const navigate = useNavigate();
    const [keys, setKeys] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const data = await fetchKeysByLocation(location);
                setKeys(data);
            } catch (err) {
                console.error(err);
                alert("Failed to load keys");
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [location]);

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <Navbar />

            <div className="max-w-5xl mx-auto px-6 py-10">
                <button
                    onClick={() => navigate("/key-management")}
                    className="mb-4 text-indigo-400 hover:underline"
                >
                    ← Back
                </button>

                <h1 className="text-3xl font-bold mb-6">{location}</h1>

                {loading ? (
                    <p>Loading keys...</p>
                ) : keys.length === 0 ? (
                    <p className="text-gray-400">No keys found in this location.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {keys.map((key) => (
                            <KeyCard
                                key={key.id}
                                keyItem={key}
                                onClick={() =>
                                    navigate(`/key-management/scan/${location}/${key.id}`)
                                }
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LocationKeys;