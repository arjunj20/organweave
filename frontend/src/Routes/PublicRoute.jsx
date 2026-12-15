import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
    const { isAuthenticated, user } = useSelector(
        (state) => state.auth
    );

    if (isAuthenticated) {
        if (user?.role_name === "system_admin") {
            return <Navigate to="/admin/overview" replace />;
        }

        return <Navigate to="/dash-board" replace />;
    }

    return children;
};

export default PublicRoute;