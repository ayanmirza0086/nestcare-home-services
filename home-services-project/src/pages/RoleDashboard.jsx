import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../utils/auth";
import { api } from "../utils/apiClient";

export default function RoleDashboard() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    const load = async () => {
      const token = localStorage.getItem("authToken");
      const data = await api.request("/api/requests", { token });
      const requests = data.requests || [];

      setStats({
        total: requests.length,
        pending: requests.filter((r) => r.status === "Pending").length,
        inProgress: requests.filter((r) => r.status === "In Progress").length,
        completed: requests.filter((r) => r.status === "Completed").length,
      });
    };

    load();
  }, [currentUser, navigate]);


  if (!currentUser) return null;

  // Admin Dashboard
  if (currentUser.role === "Admin") {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-red-600 text-white p-8 rounded-lg shadow-lg mb-8">
            <h1 className="text-4xl font-bold mb-2">👨‍💼 Admin Dashboard</h1>
            <p className="text-red-100">Welcome, {currentUser.name}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">Total Requests</p>
              <p className="text-4xl font-bold text-blue-600">{stats.total}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">Pending</p>
              <p className="text-4xl font-bold text-yellow-600">{stats.pending}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">In Progress</p>
              <p className="text-4xl font-bold text-blue-600">{stats.inProgress}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">Completed</p>
              <p className="text-4xl font-bold text-green-600">{stats.completed}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              onClick={() => navigate("/admin-workers")}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition-shadow"
            >
              <div className="text-5xl mb-4">👷</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Manage Workers</h3>
              <p className="text-gray-600 mb-4">Add, edit, or remove workers</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold">
                Go to Workers →
              </button>
            </div>

            <div
              onClick={() => navigate("/admin-requests")}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition-shadow"
            >
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                View All Requests
              </h3>
              <p className="text-gray-600 mb-4">Manage and track all requests</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold">
                View Requests →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Worker Dashboard
  if (currentUser.role === "Worker") {
    const workerStats = {
      total: stats.total,
      pending: stats.pending,
      inProgress: stats.inProgress,
      completed: stats.completed,
    };


    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-orange-600 text-white p-8 rounded-lg shadow-lg mb-8">
            <h1 className="text-4xl font-bold mb-2">👷 Worker Dashboard</h1>
            <p className="text-orange-100">
              Welcome back, {currentUser.name}
            </p>
            <div className="mt-4 flex gap-6 text-orange-200 text-sm">
              <span>📍 {currentUser.specialization}</span>
              <span>⭐ Rating: {currentUser.rating}</span>
              <span>💼 Experience: {currentUser.experience}</span>
            </div>
          </div>

          {/* Worker Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">
                Assigned Requests
              </p>
              <p className="text-4xl font-bold text-blue-600">
                {workerStats.total}
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">Pending</p>
              <p className="text-4xl font-bold text-yellow-600">
                {workerStats.pending}
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">
                In Progress
              </p>
              <p className="text-4xl font-bold text-orange-600">
                {workerStats.inProgress}
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <p className="text-gray-600 text-sm font-semibold mb-1">Completed</p>
              <p className="text-4xl font-bold text-green-600">
                {workerStats.completed}
              </p>
            </div>
          </div>

          {/* Quick Action */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Tasks</h2>
            <button
              onClick={() => navigate("/my-requests")}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              📋 View My Assigned Requests
            </button>
          </div>
        </div>
      </div>
    );
  }

  // User Dashboard
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-blue-600 text-white p-8 rounded-lg shadow-lg mb-8">
          <h1 className="text-4xl font-bold mb-2">📊 User Dashboard</h1>
          <p className="text-blue-100">Welcome, {currentUser.name}</p>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-semibold mb-1">
              Total Requests
            </p>
            <p className="text-4xl font-bold text-blue-600">{stats.total}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
            <p className="text-gray-600 text-sm font-semibold mb-1">Pending</p>
            <p className="text-4xl font-bold text-yellow-600">{stats.pending}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-semibold mb-1">
              In Progress
            </p>
            <p className="text-4xl font-bold text-blue-600">{stats.inProgress}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <p className="text-gray-600 text-sm font-semibold mb-1">Completed</p>
            <p className="text-4xl font-bold text-green-600">{stats.completed}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() => navigate("/submit")}
            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition-shadow"
          >
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Submit Request
            </h3>
            <p className="text-gray-600 mb-4">
              Create a new maintenance request
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold">
              Submit →
            </button>
          </div>

          <div
            onClick={() => navigate("/dashboard")}
            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition-shadow"
          >
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">My Requests</h3>
            <p className="text-gray-600 mb-4">Track your submitted requests</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold">
              View →
            </button>
          </div>

          <div
            onClick={() => navigate("/services")}
            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition-shadow"
          >
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Services</h3>
            <p className="text-gray-600 mb-4">Browse workers and services</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold">
              Browse →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
