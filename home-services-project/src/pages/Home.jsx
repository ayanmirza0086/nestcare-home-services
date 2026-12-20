import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">🔧 Repair & Maintenance System</h1>
          <p className="text-xl text-gray-600 mb-8">
            Submit maintenance requests and track their status in real-time
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Easy Submissions</h3>
            <p className="text-gray-600">
              Quickly submit repair requests with detailed descriptions and locations
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Track Status</h3>
            <p className="text-gray-600">
              Monitor your requests and see their current status (Pending, In Progress, Completed)
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">WhatsApp Support</h3>
            <p className="text-gray-600">
              Contact admin directly via WhatsApp for urgent matters
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Filter & Search</h3>
            <p className="text-gray-600">
              Find requests by status, issue type, or custom criteria
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">💾</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Persistent Data</h3>
            <p className="text-gray-600">
              All requests are securely stored in your browser's local storage
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">👨‍💼</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Admin Panel</h3>
            <p className="text-gray-600">
              Administrators can manage, update, and delete requests
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="bg-blue-600 text-white p-8 rounded-lg shadow-lg text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Submit a Request?</h2>
          <p className="text-lg mb-6">
            Click below to start the process. Your request will be tracked until completion.
          </p>
          <Link
            to="/submit"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            Submit Request →
          </Link>
        </div>

        {/* How It Works */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">How It Works</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h3 className="font-bold text-gray-800">Submit Your Request</h3>
                <p className="text-gray-600">Fill out the form with issue details and your location</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h3 className="font-bold text-gray-800">Get Your Request ID</h3>
                <p className="text-gray-600">Each request gets a unique ID for tracking</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
              <div>
                <h3 className="font-bold text-gray-800">Track Progress</h3>
                <p className="text-gray-600">Monitor status updates in your dashboard</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
              <div>
                <h3 className="font-bold text-gray-800">Get It Fixed</h3>
                <p className="text-gray-600">Admin resolves and marks request as completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
