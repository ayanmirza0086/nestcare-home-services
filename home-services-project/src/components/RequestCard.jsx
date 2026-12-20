import React, { useState } from "react";
import { generateWhatsAppLink } from "../utils/localStorage";
import RequestDetailsModal from "./RequestDetailsModal";

export default function RequestCard({
  request,
  onStatusChange,
  onDelete,
  isAdmin = false,
  onViewDetails,
}) {

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "Completed":
        return "bg-green-100 text-green-800 border-green-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getStatusBadge = (status) => {
    const icons = {
      Pending: "🟡",
      "In Progress": "🔵",
      Completed: "🟢",
    };
    return icons[status] || "⚪";
  };

  const whatsappLink = generateWhatsAppLink("923XXXXXXXXX", request.id);

  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500 hover:shadow-lg transition-shadow">

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{request.id}</h3>
          <p className="text-gray-600 text-sm">Submitted: {request.date}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(
            request.status
          )}`}
        >
          {getStatusBadge(request.status)} {request.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-gray-600 text-sm">Name</p>
          <p className="text-gray-800 font-semibold">{request.name}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Issue Type</p>
          <p className="text-gray-800 font-semibold">{request.type}</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Location</p>
          <p className="text-gray-800 font-semibold">{request.location}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-600 text-sm mb-1">Description</p>
        <p className="text-gray-800 bg-gray-50 p-3 rounded text-sm">
          {request.description}
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {/* WhatsApp Contact Button */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
        >
          💬 Contact Admin
        </a>

        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
        >
          🧾 View details
        </button>

        {/* Admin Controls */}
        {isAdmin && (

          <>
            <select
              value={request.status}
              onChange={(e) => onStatusChange(request.id, e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Are you sure you want to delete this request?"
                  )
                ) {
                  onDelete(request.id);
                }
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              🗑️ Delete
            </button>
          </>
        )}
      </div>

      <RequestDetailsModal
        isOpen={detailsOpen}
        request={request}
        onClose={() => setDetailsOpen(false)}
      />
    </div>
  );
}

