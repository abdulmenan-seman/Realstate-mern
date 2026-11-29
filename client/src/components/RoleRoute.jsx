import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function RoleRoute({ allowedRoles = [] }) {
    const { currentUser } = useSelector((state) => state.user);
    const location = useLocation();

    if (!currentUser) {
        return <Navigate to="/signIn" state={{ from: location }} replace />;
    }

    if (!allowedRoles.includes(currentUser.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
}
