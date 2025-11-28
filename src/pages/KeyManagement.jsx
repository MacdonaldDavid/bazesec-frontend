import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { fetchAllKeys } from "../api/keyAPI";
import { useNavigate } from "react-router-dom";

const LOCATIONS = [
  "FrontGate",
  "Block A",
  "Block B",
  "Block C",
  "Block D",
  "Block E",
  "Block F",
];

const KeyManagement = () => {
  const [keys, setKeys] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadKeys = async () => {
      try {
        const data = await fetchAllKeys();
        setKeys(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load keys");
      } finally {
        setLoading(false);
      }
    };

    loadKeys();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-200 p-8">
        <Navbar />
        <p className="mt-10 text-center">Loading key locations...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-4">Key Management</h1>
        <p className="text-gray-400 mb-8">
          Select a location to view and manage available keys.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LOCATIONS.map((loc) => (
            <div
              key={loc}
              onClick={() => navigate(`/key-management/${loc}`)}
              className="cursor-pointer bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-indigo-500 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{loc}</h2>

              <p className="text-gray-400 mt-2 text-sm">
                {keys[loc]?.length || 0} Keys
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyManagement;