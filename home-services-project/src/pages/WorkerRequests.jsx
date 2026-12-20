import React, { useState, useEffect } from "react";
import { getCurrentUser } from "../utils/auth";
import { api } from "../utils/apiClient";
import RequestList from "../components/RequestList";


export default function WorkerRequests() {
  const [requests, setRequests] = useState([]);
  const currentUser = getCurrentUser();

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
        <div className="bg-orange-600 text-white p-6 rounded-lg shadow-lg mb-8">
          <h1 className="text-4xl font-bold mb-2">📋 My Assigned Requests</h1>
          <p className="text-orange-100">
            Showing {currentUser.specialization} requests
          </p>
          <p className="text-orange-200 text-sm mt-2">
            👤 {currentUser.name} | ⭐ {currentUser.rating} Rating
          </p>
        </div>

        {requests.length > 0 ? (
          <RequestList
            requests={requests}
            onRequestsChange={loadRequests}
            isAdmin={false}
            isWorker={true}
          />
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No Assigned Requests
            </h2>
            <p className="text-gray-600">
              There are currently no {currentUser.specialization.toLowerCase()}{" "}
              requests assigned to you.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
