import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
    FaBars,
    FaTimes,
    FaUserCircle,
    FaSignOutAlt,
    FaUser,
    FaTachometerAlt,
    FaBuilding,
    FaPlusCircle,
    FaEnvelope,
    FaCalendarAlt,
    FaHeart,
    FaFlag,
    FaUsers,
    FaClipboardCheck,
} from "react-icons/fa";
import apiClient from "../../services/apiClient";
import { signOutStart, signOutSuccess, signOutFailure } from "../../redux/user/userSlice";
import { getDashboardPath } from "../../utils/roleRedirect";

const ROLE_NAV_ITEMS = {
    customer: [
        { to: "/customer/dashboard", label: "Dashboard", icon: FaTachometerAlt },
        { to: "/customer/properties", label: "Properties", icon: FaBuilding },
        { to: "/favorites", label: "My Favorites", icon: FaHeart },
        { to: "/inquiries", label: "My Inquiries", icon: FaEnvelope },
        { to: "/appointments", label: "My Appointments", icon: FaCalendarAlt },
        { to: "/my-reports", label: "My Reports", icon: FaFlag },
        { to: "/profile", label: "Profile Settings", icon: FaUser },
    ],
    owner: [
        { to: "/owner/dashboard", label: "Dashboard", icon: FaTachometerAlt },
        { to: "/owner/properties", label: "My Properties", icon: FaBuilding },
        { to: "/owner/create-property", label: "Add Property", icon: FaPlusCircle },
        { to: "/owner/inquiries", label: "Received Inquiries", icon: FaEnvelope },
        { to: "/owner/appointments", label: "Appointments", icon: FaCalendarAlt },
        { to: "/profile", label: "Profile Settings", icon: FaUser },
    ],
    admin: [
        { to: "/admin/dashboard", label: "Admin Dashboard", icon: FaTachometerAlt },
        { to: "/admin/properties", label: "Property Review Queue", icon: FaClipboardCheck },
        { to: "/admin/users", label: "User Management", icon: FaUsers },
        { to: "/admin/reports", label: "Moderation Reports", icon: FaFlag },
        { to: "/owner/properties", label: "My Properties", icon: FaBuilding },
        { to: "/owner/create-property", label: "Add Property", icon: FaPlusCircle },
        { to: "/profile", label: "Profile Settings", icon: FaUser },
    ],
};

function getRoleBadgeClasses(role) {
    switch (role) {
        case "admin":
            return "bg-red-100 text-red-700 border-red-200";
        case "owner":
            return "bg-amber-100 text-amber-800 border-amber-200";
        case "customer":
        default:
            return "bg-blue-100 text-blue-700 border-blue-200";
    }
}

export default function DashboardLayout() {
    const { currentUser } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);
    const accountMenuRef = useRef(null);

    const role = currentUser?.role || "customer";
    const navItems = ROLE_NAV_ITEMS[role] || ROLE_NAV_ITEMS.customer;
    const dashboardHome = getDashboardPath(role);

    // Close mobile sidebar and account dropdown on navigation
    useEffect(() => {
        setMobileSidebarOpen(false);
        setAccountMenuOpen(false);
    }, [location.pathname]);

    // Close account dropdown when clicking outside or pressing Escape
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (accountMenuRef.current && !accountMenuRef.current.contains(event.target)) {
                setAccountMenuOpen(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setAccountMenuOpen(false);
                setMobileSidebarOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleToggleSidebar = () => {
        if (window.innerWidth >= 1024) {
            setDesktopSidebarOpen((prev) => !prev);
        } else {
            setMobileSidebarOpen((prev) => !prev);
        }
    };

    const handleLogout = async () => {
        try {
            dispatch(signOutStart());
            await apiClient.post("/auth/logout");
            dispatch(signOutSuccess());
            navigate("/signIn", { replace: true });
        } catch (err) {
            dispatch(signOutFailure(err.message || "Failed to sign out"));
        }
    };

    const renderSidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Role Portal Header */}
            <div className="px-4 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span
                        className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getRoleBadgeClasses(
                            role
                        )}`}
                    >
                        {role} Portal
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(false)}
                    className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    aria-label="Close sidebar"
                >
                    <FaTimes className="w-4 h-4" />
                </button>
            </div>

            {/* Role Navigation Links */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to.endsWith("/dashboard")}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-slate-800 text-white shadow-sm"
                                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                }`
                            }
                        >
                            <Icon className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate">{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            {/* Top Dashboard Navbar */}
            <header className="sticky top-0 z-40 h-16 bg-white border-b border-slate-200 shadow-sm px-4 sm:px-6 flex items-center justify-between">
                {/* Left Top Corner: Menu Icon + System Logo + RealEstateHub Text */}
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={handleToggleSidebar}
                        className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
                        aria-label="Toggle sidebar"
                        title="Toggle sidebar"
                    >
                        <FaBars className="w-5 h-5" />
                    </button>

                    <Link to={dashboardHome} className="flex items-center gap-2.5 flex-shrink-0">
                        <div className="w-9 h-9 rounded-lg bg-slate-800 text-white flex items-center justify-center shadow-sm">
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 10.5L12 3l9 7.5M5 9.5V20a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V9.5"
                                />
                            </svg>
                        </div>
                        <span className="font-bold text-lg sm:text-xl tracking-tight">
                            <span className="text-slate-500">Real</span>
                            <span className="text-slate-800">EstateHub</span>
                        </span>
                    </Link>
                </div>

                {/* Right Top Corner: Person Icon + Account Info & Logout Dropdown */}
                <div className="relative" ref={accountMenuRef}>
                    <button
                        type="button"
                        onClick={() => setAccountMenuOpen((prev) => !prev)}
                        className="flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300"
                        aria-label="Account menu"
                        aria-expanded={accountMenuOpen}
                    >
                        <FaUserCircle className="w-8 h-8 text-slate-700" />
                    </button>

                    {accountMenuOpen && (
                        <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50">
                            {/* User Account Info */}
                            <div className="px-4 py-3 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    {currentUser?.avatar ? (
                                        <img
                                            src={currentUser.avatar}
                                            alt={currentUser.username || "User"}
                                            className="w-10 h-10 rounded-full object-cover border border-slate-200 flex-shrink-0"
                                        />
                                    ) : (
                                        <FaUserCircle className="w-10 h-10 text-slate-400 flex-shrink-0" />
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-slate-800 truncate">
                                            {currentUser?.fullName || currentUser?.username}
                                        </p>
                                        <p className="text-xs text-slate-500 truncate">
                                            {currentUser?.email}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-2.5">
                                    <span
                                        className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded-full border ${getRoleBadgeClasses(
                                            role
                                        )}`}
                                    >
                                        {role}
                                    </span>
                                    <span className="text-[11px] font-medium uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                        {currentUser?.accountStatus || "active"}
                                    </span>
                                </div>
                            </div>

                            {/* Quick Account Links */}
                            <div className="py-1 border-b border-slate-100">
                                <Link
                                    to="/profile"
                                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                                >
                                    <FaUser className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Account Profile</span>
                                </Link>
                            </div>

                            {/* Logout Button */}
                            <div className="pt-1 px-2">
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    <FaSignOutAlt className="w-4 h-4" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Body: Responsive Sidebar + Main Content */}
            <div className="flex flex-1 min-h-0">
                {/* Desktop Sidebar */}
                <aside
                    className={`hidden lg:block bg-white border-r border-slate-200 flex-shrink-0 transition-all duration-200 ease-in-out ${
                        desktopSidebarOpen ? "w-64" : "w-0 overflow-hidden border-r-0"
                    }`}
                >
                    <div className="w-64 h-[calc(100vh-4rem)] sticky top-16">
                        {renderSidebarContent()}
                    </div>
                </aside>

                {/* Mobile Sidebar Drawer */}
                {mobileSidebarOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden flex">
                        <div
                            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
                            onClick={() => setMobileSidebarOpen(false)}
                        />
                        <aside className="relative w-64 max-w-[80vw] bg-white h-full shadow-xl z-10">
                            {renderSidebarContent()}
                        </aside>
                    </div>
                )}

                {/* Main Content */}
                <main className="flex-1 min-w-0">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
