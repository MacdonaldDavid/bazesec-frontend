import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { requestVisit } from "../api/visitorAPI";

const VisitorLogin = () => {
  const navigate = useNavigate();

  const purposes = [
    { value: "VisitStaff", label: "Visit Staff" },
    { value: "VisitStudent", label: "Visit Student" },
    { value: "DeliverParcel", label: "Deliver Parcel" },
    { value: "CollectDocument", label: "Collect Document" },
    { value: "AttendEvent", label: "Attend Event" },
    { value: "MeetingDepartment", label: "Meeting with Department" },
    { value: "Maintenance", label: "Maintenance / Contractor Visit" },
    { value: "Other", label: "Other (Specify Reason)" },
  ];

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    purpose: "",
    reason: "",
    recipientName: "",
    recipientPhone: "",
    department: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validate 11-digit phone numbers
  const isValidPhone = (phone) => /^\d{11}$/.test(phone);

  const validateForm = () => {
    if (!form.fullName.trim()) return "Full name is required.";
    if (!form.email.trim() || !form.email.includes("@"))
      return "Valid email is required.";
    if (!form.purpose) return "Please select your purpose of visit.";
    if (!form.reason.trim() || form.reason.length < 10)
      return "Please provide a reason of at least 10 characters.";

    // Visit Staff / Student → require 11-digit phone
    if (
      form.purpose === "VisitStaff" ||
      form.purpose === "VisitStudent"
    ) {
      if (!isValidPhone(form.recipientPhone))
        return "Staff/Student phone number must be 11 digits.";
    }

    // Deliver Parcel → require recipient name or phone
    if (form.purpose === "DeliverParcel") {
      if (
        !form.recipientName.trim() &&
        !isValidPhone(form.recipientPhone)
      ) {
        return "Please provide either the recipient name or a valid 11-digit recipient phone number.";
      }
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const data = await requestVisit(form);

      // Store visitor session
      localStorage.setItem("visitorId", data.id);

      navigate("/visitor/pending");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Dynamic fields
  const isVisitStaffOrStudent =
    form.purpose === "VisitStaff" || form.purpose === "VisitStudent";

  const isParcel = form.purpose === "DeliverParcel";
  const isDepartment = form.purpose === "MeetingDepartment";
  const isOther = form.purpose === "Other";

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4 text-gray-900"
      >
        <h2 className="text-2xl font-semibold text-center">Visitor Check-In</h2>

        {error && (
          <div className="bg-red-100 text-red-600 p-2 rounded text-sm">
            {error}
          </div>
        )}

        {/* Full Name */}
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          className="w-full p-2 border rounded"
          value={form.fullName}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="w-full p-2 border rounded"
          value={form.email}
          onChange={handleChange}
          required
        />

        {/* Phone */}
        <input
          type="text"
          name="phone"
          placeholder="Your Phone Number"
          className="w-full p-2 border rounded"
          value={form.phone}
          onChange={handleChange}
        />

        {/* Purpose Select */}
        <select
          name="purpose"
          className="w-full p-2 border rounded"
          value={form.purpose}
          onChange={handleChange}
          required
        >
          <option value="">Select Purpose of Visit</option>
          {purposes.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>

        {/* Visit Staff / Student */}
        {isVisitStaffOrStudent && (
          <input
            type="text"
            name="recipientPhone"
            placeholder="Staff/Student Phone Number (11 digits)"
            className="w-full p-2 border rounded"
            value={form.recipientPhone}
            onChange={handleChange}
          />
        )}

        {/* Deliver Parcel */}
        {isParcel && (
          <>
            <input
              type="text"
              name="recipientName"
              placeholder="Recipient Name"
              className="w-full p-2 border rounded"
              value={form.recipientName}
              onChange={handleChange}
            />

            <input
              type="text"
              name="recipientPhone"
              placeholder="Recipient Phone Number (11 digits)"
              className="w-full p-2 border rounded"
              value={form.recipientPhone}
              onChange={handleChange}
            />
          </>
        )}

        {/* Meeting Department */}
        {isDepartment && (
          <input
            type="text"
            name="department"
            placeholder="Department Name"
            className="w-full p-2 border rounded"
            value={form.department}
            onChange={handleChange}
          />
        )}

        {/* Reason (always required) */}
        <textarea
          name="reason"
          placeholder="Explain your reason for visit (min. 10 characters)"
          className="w-full p-2 border rounded"
          value={form.reason}
          onChange={handleChange}
          required
        />

        {/* Submit */}
        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>

        <p className="text-center text-xs text-gray-500">
          Your request will be reviewed by an officer.
        </p>
      </form>
    </div>
  );
};

export default VisitorLogin;