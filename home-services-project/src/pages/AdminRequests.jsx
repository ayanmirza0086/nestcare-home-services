import React, { useState, useEffect } from "react";
import { api } from "../utils/apiClient";
import RequestList from "../components/RequestList";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    const token = localStorage.getItem("authToken");
    const data = await api.request("/api/requests", { token });
    setRequests(data.requests || []);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-red-600 text-white p-6 rounded-lg shadow-lg mb-8">
          <h1 className="text-4xl font-bold mb-2">📋 All Maintenance Requests</h1>
          <p className="text-red-100">Admin view - Full control over all requests</p>
        </div>

        <RequestList
          requests={requests}
          onRequestsChange={loadRequests}
          isAdmin={true}
        />
      </div>
    </div>
  );
}

