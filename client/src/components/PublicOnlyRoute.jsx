import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { getDashboardPath } from "../utils/roleRedirect";

/**
 * Prevents authenticated users from accessing public pages.
 * Users must log out to navigate to public routes.
 */
export default function PublicOnlyRoute() {
    const { currentUser } = useSelector((state) => state.user);

    if (currentUser) {
        return <Navigate to={getDashboardPath(currentUser.role)} replace />;
    }

    return <Outlet />;
}
