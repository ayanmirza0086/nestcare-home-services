import React, { useState } from "react";
import RequestCard from "./RequestCard";
import { api } from "../utils/apiClient";
import { getCurrentUser } from "../utils/auth";



export default function RequestList({
  requests,
  onRequestsChange,
  isAdmin = false,
}) {
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchType, setSearchType] = useState("All");

  const issueTypes = ["All", "Electrical", "Plumbing", "Furniture", "Other"];
  const statusTypes = ["All", "Pending", "In Progress", "Completed"];

  const filteredRequests = requests.filter((req) => {
    const statusMatch =
      filterStatus === "All" || req.status === filterStatus;
    const typeMatch = searchType === "All" || req.type === searchType;
    return statusMatch && typeMatch;
  });

  const handleStatusChange = async (id, newStatus) => {
    const token = localStorage.getItem("authToken");
    await api.request(`/api/requests/${id}`, {
      method: "PATCH",
      body: { status: newStatus },
      token,
    });
    onRequestsChange();
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("authToken");
    await api.request(`/api/requests/${id}`, {
      method: "DELETE",
      token,
    });
    onRequestsChange();
  };


  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        {isAdmin ? "📋 All Requests" : "📋 Your Requests"}
      </h2>

      {/* Filters */}
      <div className="grid grid-cols-2 gap-4 mb-6 bg-white p-4 rounded-lg shadow-md">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Filter by Status
          </label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statusTypes.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Filter by Issue Type
          </label>
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {issueTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Requests Count */}
      <div className="mb-4 text-gray-600">
        <p className="text-lg font-semibold">
          {filteredRequests.length} of {requests.length} requests
        </p>
      </div>

      {/* Requests Grid */}
      {filteredRequests.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {filteredRequests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
              isAdmin={isAdmin}
            />


          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-gray-600 text-lg">
            📭 No requests found matching your criteria
          </p>
        </div>
      )}
    </div>
  );
}
