import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ItemCard from "../components/ItemCard";
import ItemModal from "../components/ItemModal";
import ImagePreview from "../components/ImagePreview";

const LostAndFound = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Search + Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  // Report form
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    reporterContact: "",
  });
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // Auth
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role || "Visitor";
  const token = localStorage.getItem("token");

  const API_URL = "http://localhost:5108/api/lostfound";

  // Normalize backend images
  const normalize = (data) =>
    (data.items || data).map((item) => ({
      ...item,
      images: (item.images || []).map((img) =>
        img.startsWith("http")
          ? img
          : `http://localhost:5108/${img.replace(/\\/g, "/")}`
      ),
    }));

  // Fetch items from API
  const fetchItems = async (query = "") => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}${query}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch lost & found items");

      const data = await res.json();
      setItems(normalize(data));
    } catch (err) {
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle search + filter
  const handleSearch = () => {
    let query = "?";

    if (filter !== "all") query += `status=${filter}&`;
    if (searchTerm.trim()) query += `q=${searchTerm}`;

    fetchItems(query);
  };

  // Form handlers
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    setImagePreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const handleRemoveImage = (i) => {
    setImages(images.filter((_, idx) => idx !== i));
    setImagePreviews(imagePreviews.filter((_, idx) => idx !== i));
  };

  // Submit lost item report
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    Object.keys(formData).forEach((key) => form.append(key, formData[key]));
    images.forEach((img) => form.append("images", img));

    try {
      const res = await fetch(`${API_URL}/report`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });

      if (!res.ok) throw new Error("Failed to report item");

      // Refresh list
      await fetchItems();

      // Reset form
      setFormData({
        title: "",
        description: "",
        category: "",
        reporterContact: "",
      });
      setImages([]);
      setImagePreviews([]);
      setShowForm(false);
    } catch (err) {
      console.error("Error reporting item:", err);
    }
  };

  // Local instant UI update for modal actions
  const handleItemStatusChange = (id, newStatus) => {
    if (newStatus === "DELETE") {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }

    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200">
      <Navbar />

      {/* Header */}
      <div className="text-center bg-gray-900 text-white py-12 shadow-lg border-b border-gray-800">
        <h1 className="text-4xl font-bold">Lost & Found</h1>
        <p className="text-sm text-gray-200 mt-2">
          Report and search for lost or found items on campus
        </p>
      </div>

      {/* Search & Filter */}
      <div className="max-w-5xl mx-auto flex gap-4 p-4 mt-4 text-gray-600">
        <input
          type="text"
          placeholder="Search items..."
          className="flex-1 border border-gray-600 p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-600"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="border border-gray-600 p-3 rounded-lg text-gray-600 focus:ring-1 focus:ring-gray-600"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="Reported">Lost</option>
          <option value="Claimed">Claimed</option>
          <option value="Returned">Returned</option>
        </select>

        <button
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 shadow transition"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {/* Report Form */}
      {(role === "Student" ||
        role === "Staff" ||
        role === "Admin" ||
        role === "Security") && (
        <div className="max-w-3xl mx-auto mt-8">
          <div className="flex items-center justify-between">
            <h2></h2>

            <button
              onClick={() => setShowForm((s) => !s)}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg shadow-md"
            >
              {showForm ? "Collapse" : "Report Item"}
            </button>
          </div>

          <div
            className={`mt-4 overflow-hidden transition-[max-height] duration-300 ${
              showForm ? "max-h-[1200px]" : "max-h-0"
            }`}
          >
            <div className="bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-800 text-gray-200">
              <form className="grid gap-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="title"
                  placeholder="Item Title"
                  className="border border-gray-700 bg-gray-800 p-3 rounded-lg"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="description"
                  placeholder="Description"
                  className="border border-gray-700 bg-gray-800 p-3 rounded-lg min-h-[80px]"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="category"
                  placeholder="Category (e.g., phone, wallet)"
                  className="border border-gray-700 bg-gray-800 p-3 rounded-lg"
                  value={formData.category}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="reporterContact"
                  placeholder="Your Contact (optional)"
                  className="border border-gray-700 bg-gray-800 p-3 rounded-lg"
                  value={formData.reporterContact}
                  onChange={handleChange}
                />

                <input
                  type="file"
                  multiple
                  onChange={handleImageChange}
                  className="border border-gray-700 bg-gray-800 p-3 rounded-lg"
                />

                <ImagePreview images={imagePreviews} onRemove={handleRemoveImage} />

                <div className="flex items-center justify-end gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        title: "",
                        description: "",
                        category: "",
                        reporterContact: "",
                      });
                      setImages([]);
                      setImagePreviews([]);
                      setShowForm(false);
                    }}
                    className="bg-gray-700 text-gray-200 px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="bg-indigo-500 text-white px-5 py-2 rounded-lg hover:bg-indigo-400 font-semibold"
                  >
                    Submit Item
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Items List */}
      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {loading ? (
          <p className="text-center text-gray-600 col-span-full">Loading...</p>
        ) : items.length === 0 ? (
          <p className="text-center text-gray-600 col-span-full">No items found.</p>
        ) : (
          items.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              role={role}
              onOpen={() => setSelectedItem(item)}
            />
          ))
        )}
      </div>

      {/* Item Modal */}
      {selectedItem && (
        <ItemModal
          item={selectedItem}
          role={role}
          onClose={() => setSelectedItem(null)}
          onStatusChange={handleItemStatusChange}
        />
      )}
    </div>
  );
};

export default LostAndFound;