import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { getDashboardPath } from "../utils/roleRedirect";

export default function Dashboard() {
    const { currentUser } = useSelector((state) => state.user);

    if (!currentUser) {
        return <Navigate to="/signIn" replace />;
    }

    return <Navigate to={getDashboardPath(currentUser.role)} replace />;
}
