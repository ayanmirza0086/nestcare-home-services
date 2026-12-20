import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/apiClient";
import { getCurrentUser } from "../utils/auth";

export default function RequestForm() {

  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    type: "Electrical",
    description: "",
    location: "",
  });

  const issueTypes = useMemo(
    () => ["Electrical", "Plumbing", "Furniture", "Other"],
    []
  );


  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!form.name.trim() || !form.description.trim() || !form.location.trim()) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const currentUser = getCurrentUser();
      const payload = {
        ...form,
        // backend uses createdBy from JWT, but we keep name if backend expects it
        name: currentUser?.name || form.name,
      };

      const data = await api.request("/api/requests", {
        method: "POST",
        body: payload,
        token: localStorage.getItem("authToken"),
      });

      alert(`Request submitted successfully! ID: ${data.request.id}`);
      setForm({ name: "", type: "Electrical", description: "", location: "" });
      navigate("/dashboard");
    } catch (error) {
      console.error("Error submitting request:", error);
      alert("Error submitting request!");
    }

  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Submit Repair Request</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name Field */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Issue Type */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Issue Type
          </label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {issueTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Room / Location
          </label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g., Room 12, Building A"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the issue in detail..."
            rows="5"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Submit Request
          </button>
          <button
            type="button"
            onClick={() =>
              setForm({
                name: "",
                type: "Electrical",
                description: "",
                location: "",
              })
            }
            className="flex-1 bg-gray-400 text-white py-3 rounded-lg font-semibold hover:bg-gray-500 transition-colors"
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}
