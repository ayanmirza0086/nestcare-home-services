import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../utils/auth";
import {
  AdminIcon,
  DashboardIcon,
  ServicesIcon,
  SubmitIcon,
} from "./icons/Icon";
import Button from "./ui/Button";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const [showMenu, setShowMenu] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logoutUser();
    setShowMenu(false);
    navigate("/login");
  };

  const NavLink = ({ to, label, icon, activePath }) => (
    <Link
      to={to}
      className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
        activePath
          ? "bg-blue-800 font-semibold"
          : "hover:bg-blue-500 bg-blue-700/0"
      }`}
    >
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </Link>
  );

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to={currentUser ? "/dashboard" : "/"}
            className="text-xl sm:text-2xl font-bold hover:text-blue-100 flex items-center gap-2"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700/50 border border-blue-200/20">
              <DashboardIcon className="w-5 h-5" />
            </span>
            <span>Repair System</span>
          </Link>


          {/* Navigation Links */}
          {currentUser && (
            <div className="hidden md:flex gap-2 items-center">
              <NavLink
                to="/dashboard"
                label="Dashboard"
                icon={<DashboardIcon className="w-5 h-5" />}
                activePath={isActive("/dashboard")}
              />

              {currentUser.role === "User" && (
                <>
                  <NavLink
                    to="/submit"
                    label="Submit Request"
                    icon={<SubmitIcon className="w-5 h-5" />}
                    activePath={isActive("/submit")}
                  />
                  <NavLink
                    to="/services"
                    label="Services"
                    icon={<ServicesIcon className="w-5 h-5" />}
                    activePath={isActive("/services")}
                  />
                </>
              )}

              {currentUser.role === "Worker" && (
                <NavLink
                  to="/my-requests"
                  label="My Requests"
                  icon={<ServicesIcon className="w-5 h-5" />}
                  activePath={isActive("/my-requests")}
                />
              )}

              {currentUser.role === "Admin" && (
                <>
                  <NavLink
                    to="/admin-workers"
                    label="Workers"
                    icon={<AdminIcon className="w-5 h-5" />}
                    activePath={isActive("/admin-workers")}
                  />
                  <NavLink
                    to="/admin-requests"
                    label="All Requests"
                    icon={<AdminIcon className="w-5 h-5" />}
                    activePath={isActive("/admin-requests")}
                  />
                </>
              )}
            </div>
          )}

          {/* User Profile / Login Button */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                <span>👤</span>
                <span className="hidden sm:inline">{currentUser.name}</span>
                <span>{showMenu ? "▲" : "▼"}</span>
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="font-semibold">{currentUser.name}</p>
                    <p className="text-xs text-gray-600">{currentUser.role}</p>
                  </div>

                  <div className="p-3 space-y-2">
                    <p className="text-sm text-gray-700">
                      📧 {currentUser.email}
                    </p>
                    <p className="text-sm text-gray-700">
                      📞 {currentUser.phone}
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors text-left"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-6 py-2 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
