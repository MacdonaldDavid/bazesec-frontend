import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { submitTip } from "../api/tipAPI";

const AnonymousTip = () => {
  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    preferredContact: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);

    try {
      const res = await submitTip(form);

      setFeedback({
        type: "success",
        message: res.message || "Your anonymous tip has been submitted.",
      });

      // Clear form except category/location for convenience
      setForm({
        title: "",
        category: form.category,
        description: "",
        location: form.location,
        preferredContact: "",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Failed to submit tip.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="
          bg-gradient-to-br 
          from-indigo-900/60 
          to-emerald-900/60 
          border border-indigo-500/30 
          rounded-2xl 
          p-6 md:p-8 
          shadow-xl
        ">
          {/* TITLE */}
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">
            Submit an Anonymous Tip
          </h1>

          {/* DESCRIPTION */}
          <p className="text-sm md:text-base text-gray-300 mb-6 leading-relaxed">
            Use this form to report concerns or suspicious activity around campus.
            Your identity is protected — only authorized administrators may access
            the submitted information for security purposes. Please be truthful and responsible.
          </p>

          {/* FEEDBACK MESSAGE */}
          {feedback && (
            <div
              className={`mb-4 rounded-lg px-4 py-3 text-sm ${feedback.type === "success"
                ? "bg-emerald-900/60 border border-emerald-500/60 text-emerald-100"
                : "bg-red-900/60 border border-red-500/60 text-red-100"
                }`}
            >
              {feedback.message}
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* CATEGORY + LOCATION */}
            <div className="grid md:grid-cols-2 gap-4">

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="
                    w-full 
                    bg-gray-900 
                    border border-gray-700 
                    rounded-lg 
                    px-3 py-2 
                    text-sm 
                    text-gray-100
                    focus:outline-none 
                    focus:ring focus:ring-indigo-500/60
                  "
                >
                  <option value="">Select category</option>
                  <option value="Theft">Theft</option>
                  <option value="Harassment">Harassment</option>
                  <option value="Vandalism">Vandalism</option>
                  <option value="Suspicious Activity">Suspicious Activity</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Block C, Car Park, Library..."
                  className="
                    w-full 
                    bg-gray-900 
                    border border-gray-700 
                    rounded-lg 
                    px-3 py-2 
                    text-sm
                    text-gray-100
                    placeholder-gray-500
                    focus:outline-none 
                    focus:ring focus:ring-indigo-500/60
                  "
                />
              </div>
            </div>

            {/* TITLE */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Title (optional)
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Short summary"
                className="
                  w-full 
                  bg-gray-900 
                  border border-gray-700 
                  rounded-lg 
                  px-3 py-2 
                  text-sm
                  text-gray-100 
                  placeholder-gray-500
                  focus:outline-none 
                  focus:ring focus:ring-indigo-500/60
                "
              />
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Describe what happened..."
                className="
                  w-full 
                  bg-gray-900 
                  border border-gray-700 
                  rounded-lg 
                  px-3 py-2 
                  text-sm
                  text-gray-100
                  placeholder-gray-500
                  focus:outline-none 
                  focus:ring focus:ring-indigo-500/60
                "
              />
            </div>

            {/* PREFERRED CONTACT */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Preferred Contact (optional)
              </label>
              <input
                type="text"
                name="preferredContact"
                value={form.preferredContact}
                onChange={handleChange}
                placeholder="Email or phone (optional)"
                className="
                  w-full 
                  bg-gray-900 
                  border border-gray-700 
                  rounded-lg 
                  px-3 py-2 
                  text-sm
                  text-gray-100
                  placeholder-gray-500
                  focus:outline-none 
                  focus:ring focus:ring-indigo-500/60
                "
              />
              <p className="text-xs text-gray-400 mt-1">
                Only admins/security can see this (optional).
              </p>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full md:w-auto 
                bg-indigo-600 
                hover:bg-indigo-500 
                text-white 
                rounded-lg 
                px-6 py-2.5 
                text-sm font-medium 
                transition
                disabled:opacity-60
              "
            >
              {loading ? "Submitting..." : "Submit Tip Anonymously"}
            </button>

          </form>
        </div>
      </main>
    </div>
  );
};

export default AnonymousTip;