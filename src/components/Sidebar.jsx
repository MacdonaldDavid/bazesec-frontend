import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    FiMenu,
    FiHome,
    FiSearch,
    FiUsers,
    FiKey,
    FiAlertCircle,
    FiLogOut,
} from "react-icons/fi";

const Sidebar = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(true);

    const user = JSON.parse(localStorage.getItem("user"));
    const role = user?.role || "Visitor";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        window.location.reload();
    };

    const menuItems = [
        { name: "Dashboard", icon: <FiHome />, path: "/" },
        { name: "Lost & Found", icon: <FiSearch />, path: "/lost-and-found" },
        { name: "Personnel", icon: <FiUsers />, path: "/personnel" },
        { name: "Key Management", icon: <FiKey />, path: "/key-management" },
        { name: "Anonymous Tip", icon: <FiAlertCircle />, path: "/anonymous-tip" },
    ];

    return (
        <div
            className={`fixed left-0 top-0 bottom-0
                h-[calc(100vh-64px)]
                bg-gray-900 text-white 
                shadow-xl z-40
                transition-all duration-300
                border-r border-gray-800
                ${open ? "w-64" : "w-20"}
            `}
        >

            {/* HEADER + TOGGLE */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-700 min-h-[64px]">

                {/* MENU LABEL */}
                <h1
                    className={`text-lg font-bold transition-all ${open ? "opacity-100 w-full" : "opacity-0 w-0"
                        }`}
                >
                    Menu
                </h1>

                <div className="flex-shrink-0 relative z-10">
                    <button
                        onClick={() => setOpen(!open)}
                        className="text-gray-300 hover:text-white transition cursor-pointer"
                    >
                        <FiMenu size={22} />
                    </button>
                </div>
            </div>

            {/* USER INFO */}
            <div className="px-4 py-5 border-b border-gray-700">
                {open ? (
                    <>
                        <p className="text-sm text-gray-300 capitalize font-semibold">
                            {role}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                            {user?.username || user?.email}
                        </p>
                    </>
                ) : (
                    <div className="flex justify-center">
                        {/* Small role dot */}
                        <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
                    </div>
                )}
            </div>

            {/* MENU ITEMS */}
            <nav className="mt-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `
                            group flex items-center gap-3 px-4 py-3 cursor-pointer
                            transition-all border-l-4
                            ${isActive
                                ? "bg-gray-800 border-orange-500 text-orange-400"
                                : "border-transparent text-gray-300 hover:bg-gray-800"
                            }
                            `
                        }
                    >
                        {/* Icon */}
                        <span
                            className={`text-lg min-w-[24px] flex justify-center ${open ? "" : "mx-auto"
                                }`}
                        >
                            {item.icon}
                        </span>

                        {/* Text */}
                        <span
                            className={`whitespace-nowrap transition-all ${open ? "opacity-100 w-full" : "opacity-0 w-0"
                                }`}
                        >
                            {item.name}
                        </span>
                    </NavLink>
                ))}
            </nav>

            {/* LOGOUT BUTTON */}
            <button
                onClick={handleLogout}
                className={
                    `absolute bottom-0 w-full flex items-center gap-3 px-4 py-4
                    border-t border-gray-700 text-red-400
                    hover:bg-red-700 hover:text-white transition-all
                    `
                }
            >
                <span
                    className={`text-lg min-w-[24px] flex justify-center ${open ? "" : "mx-auto"
                        }`}
                >
                    <FiLogOut size={18} />
                </span>

                {open && <span>Logout</span>}
            </button>
        </div>
    );
};

export default Sidebar;
