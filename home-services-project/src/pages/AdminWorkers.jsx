import React, { useState } from "react";
import {
  getAllWorkers,
  addUser,
  updateUser,
  deleteUser,
  getAllUsers,
} from "../utils/auth";

export default function AdminWorkers() {
  const [workers, setWorkers] = useState(getAllWorkers());
  const [showForm, setShowForm] = useState(false);
  const [editingWorker, setEditingWorker] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    name: "",
    email: "",
    phone: "",
    specialization: "Electrical",
    experience: "",
    rating: 4.5,
  });

  const specializations = ["Electrical", "Plumbing", "Furniture", "Other"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddWorker = (e) => {
    e.preventDefault();

    if (
      !formData.username.trim() ||
      !formData.password.trim() ||
      !formData.name.trim()
    ) {
      alert("Please fill all required fields");
      return;
    }

    const newWorker = addUser({
      ...formData,
      role: "Worker",
      rating: parseFloat(formData.rating),
    });

    setWorkers([...workers, newWorker]);
    setFormData({
      username: "",
      password: "",
      name: "",
      email: "",
      phone: "",
      specialization: "Electrical",
      experience: "",
      rating: 4.5,
    });
    setShowForm(false);
    alert("Worker added successfully!");
  };

  const handleUpdateWorker = (e) => {
    e.preventDefault();

    const updatedWorker = updateUser(editingWorker.id, {
      ...formData,
      rating: parseFloat(formData.rating),
    });

    setWorkers(workers.map((w) => (w.id === editingWorker.id ? updatedWorker : w)));
    setEditingWorker(null);
    setFormData({
      username: "",
      password: "",
      name: "",
      email: "",
      phone: "",
      specialization: "Electrical",
      experience: "",
      rating: 4.5,
    });
    setShowForm(false);
    alert("Worker updated successfully!");
  };

  const handleDeleteWorker = (workerId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this worker? This cannot be undone."
      )
    ) {
      deleteUser(workerId);
      setWorkers(workers.filter((w) => w.id !== workerId));
      alert("Worker deleted successfully!");
    }
  };

  const handleEditClick = (worker) => {
    setEditingWorker(worker);
    setFormData({
      username: worker.username,
      password: worker.password,
      name: worker.name,
      email: worker.email,
      phone: worker.phone,
      specialization: worker.specialization,
      experience: worker.experience,
      rating: worker.rating,
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingWorker(null);
    setFormData({
      username: "",
      password: "",
      name: "",
      email: "",
      phone: "",
      specialization: "Electrical",
      experience: "",
      rating: 4.5,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              👷 Worker Management
            </h1>
            <p className="text-gray-600">
              Manage repair workers and their details
            </p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              ➕ Add New Worker
            </button>
          )}
        </div>

        {/* Add/Edit Worker Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editingWorker ? "Edit Worker" : "Add New Worker"}
            </h2>

            <form
              onSubmit={editingWorker ? handleUpdateWorker : handleAddWorker}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Basic Info */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Ahmed - Electrician"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Username *
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Username for login"
                  disabled={!!editingWorker}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Specialization
                </label>
                <select
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {specializations.map((spec) => (
                    <option key={spec} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Experience
                </label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  placeholder="e.g., 5 years"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Rating (1-5)
                </label>
                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  min="1"
                  max="5"
                  step="0.1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Buttons */}
              <div className="md:col-span-2 flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  {editingWorker ? "Update Worker" : "Add Worker"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Workers Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">
              Total Workers: {workers.length}
            </h2>
          </div>

          {workers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Specialization
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Experience
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Rating
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {workers.map((worker) => (
                    <tr
                      key={worker.id}
                      className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-800 font-semibold">
                        {worker.name}
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {worker.specialization}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <p>📞 {worker.phone}</p>
                        <p className="break-all">📧 {worker.email}</p>
                      </td>
                      <td className="px-6 py-4 text-gray-800">
                        {worker.experience}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-yellow-500 text-lg">⭐</span>
                        <span className="font-bold text-gray-800">
                          {worker.rating}
                        </span>
                      </td>
                      <td className="px-6 py-4 flex gap-2">
                        <button
                          onClick={() => handleEditClick(worker)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteWorker(worker.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No workers found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
