import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
    User,
    Shield,
    Key,
    Users,
    FileText,
    Eye,
    AlertTriangle,
    LayoutDashboard,
    LogOut,
    Settings,
} from "lucide-react";
import { motion } from "framer-motion";

const Profile = () => {
    const navigate = useNavigate();

    const storedUser = JSON.parse(localStorage.getItem("user")) || {};
    const name = storedUser.full_name || storedUser.first_name || storedUser.username || "Guest User";
    const email = storedUser.email || "no-email@bazesec.app";
    const rawRole = storedUser.role || "Visitor";

    const normRole = rawRole.toString().toLowerCase();
    const role = normRole.charAt(0).toUpperCase() + normRole.slice(1);

    const isAdmin = role === "Admin";
    const isSecurity = role === "Security";
    const isStaff = role === "Staff";
    const isStudent = role === "Student";

    // QUICK ACTIONS
    const quickActions = [];
    if (isStudent || isStaff || normRole === "visitor") {
        quickActions.push(
            {
                label: "Submit Anonymous Tip",
                description: "Securely report suspicious activity on campus.",
                icon: AlertTriangle,
                path: "/anonymous-tip",
            },
            {
                label: "Log Visitor",
                description: "Register a visitor before they arrive on campus.",
                icon: Shield,
                path: "/visitor-login",
            },
            {
                label: "View Lost & Found",
                description: "Search items that have been reported on campus.",
                icon: FileText,
                path: "/lost-and-found",
            },
            {
                label: "Your Visitor History",
                description: "See visitors you’ve logged previously.",
                icon: Eye,
                path: "/visitor-history",
            }
        );
    }

    // SECURITY TOOLS
    const securityTools = [];
    if (isSecurity) {
        securityTools.push(
            {
                label: "Approve Visitors",
                description: "Review pending visitor requests.",
                icon: Shield,
                path: "/admin/visitors",
            },
            {
                label: "Review Anonymous Tips",
                description: "Investigate tips submitted by users.",
                icon: AlertTriangle,
                path: "/admin/tips",
            },
            {
                label: "Key Management",
                description: "Manage keys, logs, and access.",
                icon: Key,
                path: "/key-management",
            },
            {
                label: "Personnel Overview",
                description: "See which personnel are active.",
                icon: Users,
                path: "/personnel",
            }
        );
    }

    // ADMIN TOOLS
    const adminTools = [];
    if (isAdmin) {
        adminTools.push(
            {
                label: "Admin Panel",
                description: "Full administrative control.",
                icon: LayoutDashboard,
                path: "/admin",
            },
            {
                label: "Manage Tips",
                description: "Oversee anonymous tip investigations.",
                icon: AlertTriangle,
                path: "/admin/tips",
            },
            {
                label: "Manage Visitors",
                description: "Approve or reject visitor requests.",
                icon: Shield,
                path: "/admin/visitors",
            },
            {
                label: "Manage Keys",
                description: "Configure keys, locations and access.",
                icon: Key,
                path: "/admin/keys",
            },
            {
                label: "Manage Personnel",
                description: "Create and update personnel profiles.",
                icon: Users,
                path: "/admin/personnel",
            },
            {
                label: "System Overview",
                description: "High-level insights into platform activity.",
                icon: FileText,
                path: "/admin/overview",
            }
        );
    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        window.location.reload();
    };

    const roleBadgeColor = (() => {
        if (isAdmin) return "bg-red-500/20 text-red-300 border-red-500/40";
        if (isSecurity) return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
        if (isStaff) return "bg-blue-500/15 text-blue-300 border-blue-500/40";
        if (isStudent) return "bg-indigo-500/15 text-indigo-300 border-indigo-500/40";
        return "bg-gray-600/20 text-gray-300 border-gray-500/40";
    })();

    const Card = ({ title, children }) => (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-indigo-900/60 via-slate-900/60 to-emerald-900/60 
                       rounded-2xl border border-white/5 shadow-xl p-5 md:p-6 space-y-4"
        >
            <h2 className="text-sm font-semibold tracking-wide text-gray-200 uppercase">
                {title}
            </h2>
            {children}
        </motion.div>
    );

    const ActionButton = ({ label, description, icon: Icon, onClick }) => (
        <button
            onClick={onClick}
            className="w-full text-left flex items-start gap-3 rounded-xl border border-white/5 
                       bg-slate-900/40 hover:bg-slate-800/70 transition-colors px-4 py-3"
        >
            <div className="mt-1 rounded-lg bg-slate-800/80 p-2">
                <Icon className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
                <div className="text-sm font-medium text-gray-100">{label}</div>
                <p className="text-xs text-gray-400 mt-1">{description}</p>
            </div>
        </button>
    );

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">

                {/* HEADER */}
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400/80">
                            Profile Hub
                        </p>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-50 mt-1">
                            Welcome back, <span className="text-indigo-300">{name}</span>
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-400 mt-1">
                            Your personal control center for all BazeSec tools.
                        </p>
                    </div>

                    <div className="hidden sm:flex flex-col items-end gap-2">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-medium border ${roleBadgeColor}`}
                        >
                            {role}
                        </span>
                        <button
                            onClick={() => navigate("/home")}
                            className="text-xs text-gray-400 hover:text-indigo-300 underline underline-offset-2"
                        >
                            Back to Home
                        </button>
                    </div>
                </div>

                {/* TOP SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

                    {/* PROFILE CARD */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:col-span-2 bg-gradient-to-br from-indigo-900/70 via-slate-900/80 to-emerald-900/70 
                                   rounded-2xl border border-white/10 shadow-2xl p-5 sm:p-6 flex items-center gap-4 sm:gap-6"
                    >
                        <div className="flex-shrink-0">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-900/80 border border-indigo-500/40 
                                             flex items-center justify-center shadow-lg">
                                <User className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-300" />
                            </div>
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-lg sm:text-xl font-semibold text-gray-50 truncate">
                                    {name}
                                </h2>
                                <span
                                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${roleBadgeColor}`}
                                >
                                    {role}
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-300 mt-1 truncate">{email}</p>
                            <p className="text-[11px] text-gray-500 mt-2">
                                This profile hub adapts to your role to show the tools that matter most.
                            </p>
                        </div>
                    </motion.div>

                    {/* ACCOUNT SETTINGS */}
                    <Card title="Account & Settings">
                        <div className="space-y-3">
                            <button
                                onClick={() => navigate("/profile/edit")}
                                className="w-full flex items-center justify-between text-sm rounded-xl 
                                           bg-slate-900/60 hover:bg-slate-800/80 border border-white/5 px-4 py-2.5"
                            >
                                <span className="flex items-center gap-2 text-gray-100">
                                    <Settings className="w-4 h-4 text-indigo-300" />
                                    Edit profile
                                </span>
                                <span className="text-[11px] text-gray-400">Name, email, details</span>
                            </button>

                            <button
                                onClick={() => navigate("/change-password")}
                                className="w-full flex items-center justify-between text-sm rounded-xl 
                                           bg-slate-900/60 hover:bg-slate-800/80 border border-white/5 px-4 py-2.5"
                            >
                                <span className="flex items-center gap-2 text-gray-100">
                                    <Key className="w-4 h-4 text-indigo-300" />
                                    Change password
                                </span>
                                <span className="text-[11px] text-gray-400">Keep your account secure</span>
                            </button>

                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center justify-between text-sm rounded-xl 
                                           bg-red-600/90 hover:bg-red-700 border border-red-500/60 px-4 py-2.5 mt-1"
                            >
                                <span className="flex items-center gap-2 text-white">
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </span>
                                <span className="text-[11px] text-red-100/90">Sign out</span>
                            </button>
                        </div>
                    </Card>
                </div>

                {/* MAIN SECTIONS — FIXED GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                    {/* QUICK ACTIONS */}
                    {(quickActions.length > 0 || (!isAdmin && !isSecurity)) && (
                        <Card title="Quick Actions">
                            {quickActions.length > 0 ? (
                                <div className="space-y-3">
                                    {quickActions.map((action, idx) => (
                                        <ActionButton
                                            key={idx}
                                            label={action.label}
                                            description={action.description}
                                            icon={action.icon}
                                            onClick={() => navigate(action.path)}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-xs text-gray-400">No quick actions available.</p>
                            )}
                        </Card>
                    )}

                    {/* SECURITY TOOLS */}
                    {isSecurity && (
                        <Card title="Security Tools">
                            <div className="space-y-3">
                                {securityTools.map((tool, idx) => (
                                    <ActionButton
                                        key={idx}
                                        label={tool.label}
                                        description={tool.description}
                                        icon={tool.icon}
                                        onClick={() => navigate(tool.path)}
                                    />
                                ))}
                            </div>
                        </Card>
                    )}

                    {/* ADMIN TOOLS */}
                    {isAdmin && (
                        <Card title="Admin Tools">
                            <div className="space-y-3">
                                {adminTools.map((tool, idx) => (
                                    <ActionButton
                                        key={idx}
                                        label={tool.label}
                                        description={tool.description}
                                        icon={tool.icon}
                                        onClick={() => navigate(tool.path)}
                                    />
                                ))}
                            </div>
                        </Card>
                    )}

                    {/* MY ACTIVITY: Now in its OWN column */}
                    <Card title="My Activity">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl bg-slate-900/70 border border-white/5 px-3 py-3">
                                <p className="text-[11px] text-gray-400">Tips submitted</p>
                                <p className="text-lg font-semibold text-indigo-300 mt-1">0</p>
                                <p className="text-[10px] text-gray-500 mt-1">
                                    Updates when analytics connect.
                                </p>
                            </div>

                            <div className="rounded-xl bg-slate-900/70 border border-white/5 px-3 py-3">
                                <p className="text-[11px] text-gray-400">Visitors logged</p>
                                <p className="text-lg font-semibold text-emerald-300 mt-1">0</p>
                                <p className="text-[10px] text-gray-500 mt-1">
                                    Shows your visitor logs.
                                </p>
                            </div>

                            <div className="rounded-xl bg-slate-900/70 border border-white/5 px-3 py-3">
                                <p className="text-[11px] text-gray-400">Items reported</p>
                                <p className="text-lg font-semibold text-sky-300 mt-1">0</p>
                                <p className="text-[10px] text-gray-500 mt-1">
                                    Tracks lost/found items.
                                </p>
                            </div>

                            <div className="rounded-xl bg-slate-900/70 border border-white/5 px-3 py-3">
                                <p className="text-[11px] text-gray-400">Account status</p>
                                <p className="text-xs font-medium text-emerald-300 mt-1">Active</p>
                                <p className="text-[10px] text-gray-500 mt-1">
                                    Contact admin if something seems off.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
};

export default Profile;
