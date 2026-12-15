import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout } from "../services/authService";
import { logoutAction } from "../actions/authAction";

const useLogout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error(
                "Logout API error:",
                error.response?.data || error.message
            );
        } finally {
            dispatch(logoutAction());

            navigate("/login", { replace: true });
        }
    };

    return handleLogout;
};

export default useLogout;