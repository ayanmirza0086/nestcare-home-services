import React, { useState } from "react";
import { getServices, getAllWorkers } from "../utils/auth";

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const services = getServices();
  const workers = getAllWorkers();

  const getWorkersForService = (serviceType) => {
    return workers.filter((w) => w.specialization === serviceType);
  };

  const handleContactWorker = (worker) => {
    const message = `I need help with a repair request and would like to contact you for service.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${worker.phone.replace(/\D/g, "")}?text=${encodedMessage}`;
    window.open(whatsappLink, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📋 Available Services
          </h1>
          <p className="text-gray-600">
            Select a service to view available workers and their details
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {services.map((service) => {
            const serviceWorkers = getWorkersForService(service.type);
            return (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`p-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:scale-105 ${
                  selectedService?.id === service.id
                    ? "bg-blue-600 text-white ring-2 ring-blue-800"
                    : "bg-white text-gray-800 hover:bg-gray-50"
                }`}
              >
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="font-bold text-lg mb-1">{service.name}</h3>
                <p className={`text-sm ${selectedService?.id === service.id ? "text-blue-100" : "text-gray-600"}`}>
                  {service.description}
                </p>
                <div className={`mt-3 text-sm font-semibold ${selectedService?.id === service.id ? "text-blue-100" : "text-blue-600"}`}>
                  {serviceWorkers.length} {serviceWorkers.length === 1 ? "Worker" : "Workers"}
                </div>
              </button>
            );
          })}
        </div>

        {/* Workers for Selected Service */}
        {selectedService && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedService.icon} {selectedService.name} - Available Workers
            </h2>
            <p className="text-gray-600 mb-8">
              Choose a worker to contact or view their details
            </p>

            {getWorkersForService(selectedService.type).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getWorkersForService(selectedService.type).map((worker) => (
                  <div
                    key={worker.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    {/* Worker Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-green-800">
                          {worker.name}
                        </h3>
                        <p className="text-blue-600 font-semibold text-sm">
                          {worker.specialization}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="text-yellow-500 text-lg">⭐</div>
                        <p className="font-bold text-gray-800">{worker.rating}</p>
                      </div>
                    </div>

                    {/* Worker Details */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">📞</span>
                        <div>
                          <p className="text-xs text-gray-600">Phone</p>
                          <p className="text-sm font-semibold text-gray-800">
                            {worker.phone}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-lg">📧</span>
                        <div>
                          <p className="text-xs text-gray-600">Email</p>
                          <p className="text-sm font-semibold text-gray-800 break-all">
                            {worker.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-lg">💼</span>
                        <div>
                          <p className="text-xs text-gray-600">Experience</p>
                          <p className="text-sm font-semibold text-gray-800">
                            {worker.experience}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Contact Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleContactWorker(worker)}
                        className="flex-1 bg-green-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        💬 WhatsApp
                      </button>
                      <a
                        href={`mailto:${worker.email}`}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        ✉️ Email
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  ❌ No workers available for this service
                </p>
              </div>
            )}
          </div>
        )}

        {/* All Workers Directory */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            👷 All Available Workers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workers.map((worker) => (
              <div
                key={worker.id}
                className="bg-white border-l-4 border-blue-500 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-gray-800">
                    {worker.name}
                  </h3>
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {worker.specialization}
                  </span>
                </div>

                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold">Experience:</span>{" "}
                    {worker.experience}
                  </p>
                  <p>
                    <span className="font-semibold">Rating:</span> ⭐{" "}
                    {worker.rating}
                  </p>
                  <p className="break-all">
                    <span className="font-semibold">📞:</span> {worker.phone}
                  </p>
                </div>

                <button
                  onClick={() => handleContactWorker(worker)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition-colors"
                >
                  💬 Contact Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
