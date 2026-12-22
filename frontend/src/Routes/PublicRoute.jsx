
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
    const { isAuthenticated, user } = useSelector(
        (state) => state.auth
    );

    if (isAuthenticated && user) {

        const dashboardRoutes = {
            system_admin: "/admin/overview",
            transplant_coordinator: "/coordinator/dashboard",
            opo_coordinator: "/opo/dashboard",
            surgeon: "/surgeon/dashboard",
        };

        const destination =
            dashboardRoutes[user.role_name] || "/login";

        return <Navigate to={destination} replace />;
    }

    return children;
};

export default PublicRoute;
