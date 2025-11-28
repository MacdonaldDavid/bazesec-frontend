import React, { useState, useEffect } from "react";
import PersonnelForm from "./PersonnelForm";

const PersonnelModal = ({ person, guardpost, onClose, onSave, readOnly = false }) => {
    // Local state for the personnel being added/edited
    const [personnelData, setPersonnelData] = useState({
        name: "",
        email: "",
        status: "Active",
        guardpost: guardpost || "",
        id: null,
    });

    // Populate the form if editing an existing person
    useEffect(() => {
        if (person) {
            setPersonnelData({ ...person, guardpost: guardpost });
        }
    }, [person, guardpost]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPersonnelData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(personnelData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 w-96 text-gray-900">
                <h2 className="text-xl font-bold mb-4">
                    {readOnly ? "View Personnel" : person ? "Edit Personnel" : "Add Personnel"}
                </h2>

                <PersonnelForm
                    personnelData={personnelData}
                    handleChange={handleChange}
                    guardpost={guardpost}
                    readOnly={readOnly} // pass down
                />

                <div className="flex justify-end gap-2 mt-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 text-white"
                    >
                        Close
                    </button>
                    {!readOnly && (
                        <button
                            onClick={handleSubmit}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Save
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PersonnelModal;
