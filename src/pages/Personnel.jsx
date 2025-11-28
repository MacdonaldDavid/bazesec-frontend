import React, { useState, useEffect } from "react";
import PersonnelModal from "../components/PersonnelModal";
import Navbar from "../components/Navbar";

const API_URL = "http://localhost:5108/api/personnel";

// Default guardpost structure
const ALL_GUARDPOSTS = {
  FrontGate: [],
  Terminal: [],
  "Baze Hospital": [],
  "Block A": [],
  "Block B": [],
  "Block C": [],
  "Block D": [],
  "Block E": [],
  "Block F": [],
  MPH: [],
  "Female Hostel": [],
  "Male Hostel": [],
  "Unisex Hostel": [],
};

// API Helpers
const fetchPersonnel = async (query = "") => {
  const res = await fetch(`${API_URL}${query}`);
  if (!res.ok) throw new Error("Failed to load personnel");
  return (await res.json()).data;
};

const createPersonnel = async (person) =>
  (await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  }).then((r) => r.json())).data;

const updatePersonnel = async (id, person) =>
  (await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(person),
  }).then((r) => r.json())).data;

const deletePersonnel = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete personnel");
  return true;
};

const Personnel = () => {
  const [guardData, setGuardData] = useState(ALL_GUARDPOSTS);
  const [selectedGuardpost, setSelectedGuardpost] = useState(null);

  // GLOBAL SEARCH
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchActive, setSearchActive] = useState(false);

  // GUARDPOST FILTER
  const [gpSearchTerm, setGpSearchTerm] = useState("");
  const [gpStatusFilter, setGpStatusFilter] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState(null);
  const [readOnly, setReadOnly] = useState(false);

  const [loading, setLoading] = useState(true);

  // Load personnel
  const loadPersonnel = async (query = "") => {
    setLoading(true);
    try {
      const backendData = await fetchPersonnel(query);

      const merged = { ...ALL_GUARDPOSTS };
      Object.keys(backendData).forEach((gp) => {
        merged[gp] = backendData[gp];
      });

      setGuardData(merged);
    } catch (err) {
      console.error(err);
      alert("Failed to load personnel");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPersonnel(); // initial load
  }, []);

  // =======================================================
  // GLOBAL SEARCH (LIKE LOST & FOUND)
  // =======================================================
  const handleGlobalSearch = () => {
    let query = "?";
    let hasParam = false;

    if (statusFilter) {
      query += `status=${encodeURIComponent(statusFilter)}&`;
      hasParam = true;
    }

    if (searchTerm.trim()) {
      query += `q=${encodeURIComponent(searchTerm.trim())}`;
      hasParam = true;
    }

    // No filters → exit search mode & show full guardpost list
    if (!hasParam) {
      setSearchActive(false);
      loadPersonnel("");
      return;
    }

    setSearchActive(true);
    loadPersonnel(query);
  };

  // =======================================================
  // SAVE (ADD/EDIT)
  // =======================================================
  const handleSave = async (person) => {
    const gp = person.guardpost ?? selectedGuardpost;
    if (!gp) return;

    try {
      const saved = person.id
        ? await updatePersonnel(person.id, person)
        : await createPersonnel(person);

      setGuardData((prev) => {
        const updated = { ...prev };

        Object.keys(updated).forEach((key) => {
          updated[key] = updated[key].filter((p) => p.id !== saved.id);
        });

        updated[saved.guardpost].push(saved);
        return updated;
      });

      setModalOpen(false);
      setEditingPerson(null);
      setReadOnly(false);
    } catch (err) {
      alert("Error saving personnel");
    }
  };

  // Delete
  const handleDelete = async (person) => {
    if (!window.confirm("Delete this personnel?")) return;

    try {
      await deletePersonnel(person.id);

      setGuardData((prev) => {
        const updated = { ...prev };
        updated[person.guardpost] = updated[person.guardpost].filter(
          (p) => p.id !== person.id
        );
        return updated;
      });
    } catch {
      alert("Failed to delete personnel");
    }
  };

  // Flattened list for global search results
  const allPersonnel = Object.keys(guardData).flatMap((gp) =>
    guardData[gp].map((p) => ({ ...p, guardpost: gp }))
  );

  // Guardpost-level filters
  const personnelInGuardpost = selectedGuardpost
    ? guardData[selectedGuardpost]
    : [];

  const filteredPersonnel = personnelInGuardpost
    .filter((p) =>
      gpSearchTerm
        ? p.name.toLowerCase().includes(gpSearchTerm.toLowerCase()) ||
        p.email.toLowerCase().includes(gpSearchTerm.toLowerCase())
        : true
    )
    .filter((p) => (gpStatusFilter ? p.status === gpStatusFilter : true));

  // Loading screen
  if (loading)
    return (
      <div className="min-h-screen bg-gray-950 text-gray-200">
        <Navbar />
        <div className="p-6">
          <h1 className="text-xl">Loading personnel…</h1>
        </div>
      </div>
    );

  // =======================================================
  // UI
  // =======================================================
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <Navbar />

      <div className="p-6">
        <h1 className="text-3xl font-bold text-white mb-1">Personnel Tracker</h1>
        <p className="text-gray-400 mb-6">Manage and view campus security personnel.</p>

        {/* ===================== GLOBAL SEARCH ===================== */}
        {!selectedGuardpost && (
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search personnel..."
              className="bg-gray-900 border border-gray-700 text-gray-200 p-2 rounded-lg flex-1 min-w-[240px]"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-gray-900 border border-gray-700 text-gray-200 p-2 rounded-lg min-w-[160px]"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              onClick={handleGlobalSearch}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 shadow transition"
            >
              Search
            </button>
          </div>
        )}

        {/* ===================== GLOBAL SEARCH RESULTS ===================== */}
        {searchActive && !selectedGuardpost && (
          <div>
            <h2 className="text-xl font-bold mb-4 text-white">
              Search Results{searchTerm ? ` for “${searchTerm}”` : ""}
            </h2>

            {allPersonnel.length === 0 ? (
              <p className="text-gray-400">No personnel found.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {allPersonnel.map((p) => (
                  <div
                    key={p.id}
                    className="bg-gray-900 border border-gray-800 p-4 rounded-xl hover:shadow-xl transition"
                  >
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    <p className="text-gray-400 text-sm">{p.email}</p>
                    <p className="text-gray-500 text-xs mt-1">Guardpost: {p.guardpost}</p>

                    <p className="mt-3 text-sm">
                      Status:{" "}
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${p.status === "Active"
                          ? "bg-green-700 text-green-100"
                          : "bg-red-700 text-red-100"
                          }`}
                      >
                        {p.status}
                      </span>
                    </p>

                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        onClick={() => {
                          setEditingPerson(p);
                          setReadOnly(true);
                          setModalOpen(true);
                        }}
                        className="px-3 py-1 bg-blue-500 text-white rounded"
                      >
                        View
                      </button>
                      <button
                        onClick={() => {
                          setEditingPerson(p);
                          setReadOnly(false);
                          setModalOpen(true);
                        }}
                        className="px-3 py-1 bg-yellow-500 text-white rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p)}
                        className="px-3 py-1 bg-red-600 text-white rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===================== GUARDPOST GRID ===================== */}
        {!selectedGuardpost && !searchActive && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.keys(guardData).map((gp) => (
              <div
                key={gp}
                className="bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-indigo-500 hover:shadow-xl cursor-pointer transition-all"
                onClick={() => {
                  setSelectedGuardpost(gp);
                  setGpSearchTerm("");
                  setGpStatusFilter("");
                }}
              >
                <h2 className="text-xl font-semibold text-white">{gp}</h2>
                <p className="text-gray-400 mt-1">
                  {guardData[gp].length} Personnel Assigned
                </p>
              </div>
            ))}
          </div>
        )}

        {/* ===================== GUARDPOST VIEW ===================== */}
        {selectedGuardpost && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setSelectedGuardpost(null);
                    setGpSearchTerm("");
                    setGpStatusFilter("");
                  }}
                  className="px-3 py-2 bg-gray-800 text-gray-200 rounded-lg hover:bg-gray-700 text-sm"
                >
                  ← Back
                </button>
                <h2 className="text-2xl font-bold text-white">{selectedGuardpost}</h2>
              </div>

              <button
                onClick={() => {
                  setEditingPerson(null);
                  setReadOnly(false);
                  setModalOpen(true);
                }}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 shadow text-sm"
              >
                + Add Personnel
              </button>
            </div>

            {/* LOCAL FILTERS */}
            <div className="flex gap-4 mb-6">
              <input
                type="text"
                placeholder="Search in this guardpost..."
                value={gpSearchTerm}
                onChange={(e) => setGpSearchTerm(e.target.value)}
                className="bg-gray-900 border border-gray-700 text-gray-200 p-2 rounded-lg flex-1"
              />

              <select
                value={gpStatusFilter}
                onChange={(e) => setGpStatusFilter(e.target.value)}
                className="bg-gray-900 border border-gray-700 text-gray-200 p-2 rounded-lg"
              >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* CARD GRID */}
            {filteredPersonnel.length === 0 ? (
              <p className="text-gray-400">No personnel assigned.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPersonnel.map((p) => (
                  <div
                    key={p.id}
                    className="bg-gray-900 border border-gray-800 p-5 rounded-xl hover:shadow-xl transition-all"
                  >
                    <h3 className="text-lg font-semibold text-white">{p.name}</h3>
                    <p className="text-gray-400 text-sm">{p.email}</p>

                    <p className="mt-3 text-sm">
                      Status:{" "}
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${p.status === "Active"
                          ? "bg-green-700 text-green-100"
                          : "bg-red-700 text-red-100"
                          }`}
                      >
                        {p.status}
                      </span>
                    </p>

                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        onClick={() => {
                          setEditingPerson(p);
                          setReadOnly(true);
                          setModalOpen(true);
                        }}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-400"
                      >
                        View
                      </button>

                      <button
                        onClick={() => {
                          setEditingPerson(p);
                          setReadOnly(false);
                          setModalOpen(true);
                        }}
                        className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-400"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(p)}
                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MODAL */}
        {modalOpen && (
          <PersonnelModal
            person={editingPerson}
            guardpost={selectedGuardpost}
            onClose={() => {
              setModalOpen(false);
              setEditingPerson(null);
              setReadOnly(false);
            }}
            onSave={handleSave}
            readOnly={readOnly}
          />
        )}
      </div>
    </div>
  );
};

export default Personnel;