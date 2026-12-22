
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

const RoleProtectedRoute = ({ allowedRoles, children }) => {

    const { user, isAuthenticated, isInitializing } = useSelector(
        (state) => state.auth
    );

    const location = useLocation();

    if (isInitializing) {
        return <p>Checking authentication...</p>;
    }

    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role_name)) {

        const dashboardRoutes = {
            system_admin: "/admin/overview",
            transplant_coordinator: "/coordinator/dashboard",
            opo_coordinator: "/opo/dashboard",
            surgeon: "/surgeon/dashboard",
        };

        return (
            <Navigate
                to={dashboardRoutes[user.role_name] || "/login"}
                replace
                state={{ from: location }}
            />
        );
    }

    return children;
};

export default RoleProtectedRoute;
