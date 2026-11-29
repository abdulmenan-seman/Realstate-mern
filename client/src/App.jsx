import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Profile from "./pages/Profile";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import RoleRoute from "./components/RoleRoute";
import MainLayout from "./components/layout/MainLayout";
import DashboardLayout from "./components/layout/DashboardLayout";

// Universal & Role Dashboards
import Dashboard from "./pages/Dashboard";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

// Marketplace Discovery & Details
import PropertyListPage from "./pages/properties/PropertyListPage";
import PropertyDetailsPage from "./pages/properties/PropertyDetailsPage";

// Customer Pages
import FavoritesPage from "./pages/customer/FavoritesPage";
import MyInquiries from "./pages/customer/MyInquiries";
import MyAppointments from "./pages/customer/MyAppointments";
import MyReports from "./pages/customer/MyReports";

// Owner & Admin Property Pages
import MyProperties from "./pages/owner/MyProperties";
import CreateProperty from "./pages/owner/CreateProperty";
import EditProperty from "./pages/owner/EditProperty";
import OwnerInquiries from "./pages/owner/OwnerInquiries";
import OwnerAppointments from "./pages/owner/OwnerAppointments";

// Admin Moderation & User Management
import AdminProperties from "./pages/admin/AdminProperties";
import AdminReports from "./pages/admin/AdminReports";
import AdminUsers from "./pages/admin/AdminUsers";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes (Authenticated users must log out to access) */}
                <Route element={<PublicOnlyRoute />}>
                    <Route element={<MainLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/properties" element={<PropertyListPage />} />
                        <Route path="/properties/:id" element={<PropertyDetailsPage />} />
                        <Route path="/signIn" element={<SignIn />} />
                        <Route path="/signUp" element={<SignUp />} />
                    </Route>
                </Route>

                {/* Shared Error / Status Routes */}
                <Route element={<MainLayout />}>
                    <Route path="/unauthorized" element={<Unauthorized />} />
                    <Route path="*" element={<NotFound />} />
                </Route>

                {/* Protected Role-Based Dashboard Routes with Dashboard Navbar & Responsive Sidebar */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<DashboardLayout />}>
                        {/* Role-aware dashboard redirect */}
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/profile" element={<Profile />} />

                        {/* Customer Protected Routes */}
                        <Route element={<RoleRoute allowedRoles={["customer"]} />}>
                            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
                        </Route>
                        <Route path="/customer/properties" element={<PropertyListPage />} />
                        <Route path="/customer/properties/:id" element={<PropertyDetailsPage />} />
                        <Route path="/favorites" element={<FavoritesPage />} />
                        <Route path="/inquiries" element={<MyInquiries />} />
                        <Route path="/appointments" element={<MyAppointments />} />
                        <Route path="/my-reports" element={<MyReports />} />

                        {/* Owner & Admin Property Management Routes */}
                        <Route element={<RoleRoute allowedRoles={["owner", "admin"]} />}>
                            <Route path="/owner/dashboard" element={<OwnerDashboard />} />
                            <Route path="/owner/properties" element={<MyProperties />} />
                            <Route path="/owner/properties/:id" element={<PropertyDetailsPage />} />
                            <Route path="/owner/create-property" element={<CreateProperty />} />
                            <Route path="/owner/edit-property/:id" element={<EditProperty />} />
                            <Route path="/owner/inquiries" element={<OwnerInquiries />} />
                            <Route path="/owner/appointments" element={<OwnerAppointments />} />
                        </Route>

                        {/* Admin Moderation & Management Routes */}
                        <Route element={<RoleRoute allowedRoles={["admin"]} />}>
                            <Route path="/admin/dashboard" element={<AdminDashboard />} />
                            <Route path="/admin/properties" element={<AdminProperties />} />
                            <Route path="/admin/reports" element={<AdminReports />} />
                            <Route path="/admin/users" element={<AdminUsers />} />
                        </Route>
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
