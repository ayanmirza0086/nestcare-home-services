import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showCredentials, setShowCredentials] = useState(true);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password");
      return;
    }

    const user = await loginUser(username, password);
    if (user) {
      navigate("/dashboard");
    } else {
      setError("Invalid username or password");
      setPassword("");
    }
  };

  const demoCredentials = [
    { role: "Admin", username: "admin", password: "admin123" },
    { role: "Worker (Electrician)", username: "worker", password: "worker123" },

    { role: "Worker (Plumber)", username: "plumber", password: "worker123" },
    { role: "Worker (Carpenter)", username: "carpenter", password: "worker123" },
    { role: "Worker (House Cleaner)", username: "cleaner", password: "workerr123" }, 
    { role: "User", username: "user", password: "user123" },
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Title */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">Repair & Maintenance</div>
          <h1 className="text-4xl font-bold text-white mb-2">Repair & Maintenance System</h1>
          <p className="text-blue-100">Role-based access portal</p>
        </div>


        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Login</h2>

          <div className="text-sm text-blue-700 mb-4">
            No account?{" "}
            <a
              href="/register"
              className="font-bold hover:underline"
            >
              Create one
            </a>
          </div>


          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>
        </div>

        {/* Demo Credentials */}
        {/* <div className="bg-white rounded-lg shadow-lg p-6">
          <button
            onClick={() => setShowCredentials(!showCredentials)}
            className="w-full flex justify-between items-center font-semibold text-gray-800 mb-4 pb-4 border-b border-gray-200"
          >
            <span>📋 Demo Credentials</span>
            <span>{showCredentials ? "▼" : "▶"}</span>
          </button>

          {showCredentials && (
            <div className="space-y-3">
              {demoCredentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-blue-400 cursor-pointer transition-colors"
                  onClick={() => {
                    setUsername(cred.username);
                    setPassword(cred.password);
                  }}
                >
                  <p className="text-sm font-semibold text-gray-700">
                    {cred.role}
                  </p>
                  <p className="text-xs text-gray-600">
                    {cred.username} / {cred.password}
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    👆 Click to fill
                  </p>
                </div>
              ))}
              <p className="text-xs text-gray-500 mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                ⚠️ These are demo credentials. In production, use secure
                authentication methods.
              </p>
            </div>
          )}
        </div> */}
      </div>
    </div>
  );
}
