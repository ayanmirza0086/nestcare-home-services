// LocalStorage utility functions

const REQUESTS_KEY = "requests";
const ADMIN_PASSWORD = "admin123"; // Hardcoded for frontend demo

export const getRequests = () => {
  try {
    const data = localStorage.getItem(REQUESTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading requests from localStorage:", error);
    return [];
  }
};

export const saveRequests = (requests) => {
  try {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  } catch (error) {
    console.error("Error saving requests to localStorage:", error);
  }
};

export const addRequest = (request) => {
  const requests = getRequests();
  const newRequest = {
    ...request,
    id: `REQ${Date.now()}`,
    status: "Pending",
    date: new Date().toISOString().split("T")[0],
  };
  requests.push(newRequest);
  saveRequests(requests);
  return newRequest;
};

export const updateRequest = (id, updates) => {
  const requests = getRequests();
  const index = requests.findIndex((req) => req.id === id);
  if (index !== -1) {
    requests[index] = { ...requests[index], ...updates };
    saveRequests(requests);
    return requests[index];
  }
  return null;
};

export const deleteRequest = (id) => {
  const requests = getRequests();
  const filtered = requests.filter((req) => req.id !== id);
  saveRequests(filtered);
};

export const validateAdminPassword = (password) => {
  return password === ADMIN_PASSWORD;
};

export const generateWhatsAppLink = (phoneNumber, requestId) => {
  const text = `I have submitted a repair request ID: ${requestId}. Please check its status.`;
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${phoneNumber}?text=${encodedText}`;
};

export const clearAllRequests = () => {
  localStorage.removeItem(REQUESTS_KEY);
};
