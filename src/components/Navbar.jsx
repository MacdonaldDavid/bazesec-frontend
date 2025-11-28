import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const rawRole = user?.role || "Visitor";

  // Normalize role
  const role = rawRole.charAt(0).toUpperCase() + rawRole.slice(1);

  // Clean display name
  const displayName =
    user?.full_name ||
    `${user?.first_name || ""} ${user?.last_name || ""}`.trim() ||
    user?.username ||
    user?.email ||
    "Guest";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
    window.location.reload();
  };

  const linkClasses = (path) =>
    `px-3 py-2 rounded-lg text-sm transition text-left ${location.pathname === path
      ? "bg-indigo-600 text-white"
      : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  const menuItems = [
    { label: "Home", path: "/", roles: ["Visitor", "Student", "Staff", "Security", "Admin"] },
    { label: "Profile", path: "/profile", roles: ["Visitor", "Student", "Staff", "Security", "Admin"] },
    { label: "Lost & Found", path: "/lost-and-found", roles: ["Student", "Staff", "Security", "Admin"] },
    { label: "Personnel", path: "/personnel", roles: ["Security", "Admin"] },
    { label: "Key Management", path: "/key-management", roles: ["Security", "Admin"] },
    { label: "Anonymous Tips", path: "/anonymous-tip", roles: ["Student", "Staff", "Security", "Admin"] },

    // Admin special section
    { label: "Admin Dashboard", path: "/admin", roles: ["Admin"] },
  ];

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow flex justify-between items-center relative">

      {/* LOGO */}
      <div
        className="text-2xl font-bold cursor-pointer hover:text-indigo-400 transition"
        onClick={() => navigate("/")}
      >
        BazeSec
      </div>

      {/* Hamburger Menu */}
      <button
        className="text-gray-300 hover:text-white transition md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-900 border-t border-gray-800 animate-fadeIn z-50 md:hidden">
          <div className="flex flex-col p-4 gap-3">

            {menuItems
              .filter((item) => item.roles.includes(role))
              .map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    navigate(item.path);
                    setMenuOpen(false);
                  }}
                  className={linkClasses(item.path)}
                >
                  {item.label}
                </button>
              ))}

            {/* PROFILE & LOGOUT */}
            <div className="border-t border-gray-700 mt-3 pt-3 flex items-center justify-between">
              {/* Profile */}
              <div
                onClick={() => {
                  navigate("/profile");
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 cursor-pointer hover:text-indigo-400 transition"
              >
                <FaUserCircle className="text-gray-400" size={22} />
                <span className="text-gray-300 text-sm">
                  {role} • {displayName}
                </span>
              </div>

              {/* Logout */}
              {user && (
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded-lg text-sm transition"
                >
                  Logout
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;