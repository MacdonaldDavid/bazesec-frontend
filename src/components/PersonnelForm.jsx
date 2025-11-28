import React from "react";

const PersonnelForm = ({ personnelData, handleChange, guardpost, readOnly = false }) => {
    const inputStyle = readOnly
        ? "w-full p-2 mb-4 rounded bg-gray-100 text-gray-700 cursor-not-allowed"
        : "w-full border p-2 mb-4 rounded";

    const selectStyle = readOnly
        ? "w-full p-2 pr-4 mb-4 rounded bg-gray-100 text-gray-700 cursor-not-allowed appearance-none"
        : "w-full border p-2 mb-4 rounded";

    return (
        <form>
            {/* Name */}
            <label className="block mb-1 font-medium">Name</label>
            <input
                type="text"
                name="name"
                value={personnelData.name}
                onChange={handleChange}
                className={inputStyle}
                placeholder="Enter full name"
                required
                readOnly={readOnly}
            />

            {/* Email */}
            <label className="block mb-1 font-medium">Email</label>
            <input
                type="email"
                name="email"
                value={personnelData.email}
                onChange={handleChange}
                className={inputStyle}
                placeholder="Enter email"
                required
                readOnly={readOnly}
            />

            {/* Guardpost */}
            <label className="block mb-1 font-medium">Guardpost</label>
            <select
                name="guardpost"
                value={personnelData.guardpost || guardpost}
                onChange={handleChange}
                className={selectStyle}
                required
                disabled={readOnly}
            >
                <option value="">Select guardpost</option>
                {[
                    "FrontGate", "Terminal", "Baze Hospital", "Block A", "Block B",
                    "Block C", "Block D", "Block E", "Block F", "MPH",
                    "Female Hostel", "Male Hostel", "Unisex Hostel",
                ].map((gp) => (
                    <option key={gp} value={gp}>
                        {gp}
                    </option>
                ))}
            </select>

            {/* Status */}
            <label className="block mb-1 font-medium">Status</label>
            <select
                name="status"
                value={personnelData.status}
                onChange={handleChange}
                className={selectStyle}
                required
                disabled={readOnly}
            >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
            </select>
        </form>
    );
};

export default PersonnelForm;
