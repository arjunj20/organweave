import { useEffect } from "react";
import { useDispatch } from "react-redux";

import {
    refreshAccessToken,
    getCurrentUser
} from "../services/authService";

const AuthInitializer = ({ children }) => {

    const dispatch = useDispatch();

    useEffect(() => {

        const initializeAuth = async () => {

            try {
                const tokenResponse = await refreshAccessToken();

                const accessToken = tokenResponse.access;
                const userData = await getCurrentUser(accessToken);

                dispatch({
                    type: "RESTORE_SESSION",
                    payload: {
                        access: accessToken,
                        user: userData
                    }
                });

            } catch (error) {

                console.log(
                    "No active session found:",
                    error.response?.data || error.message
                );

                dispatch({
                    type: "AUTH_INITIALIZATION_FAILED"
                });
            }
        };

        initializeAuth();

    }, [dispatch]);

    return children;
};

export default AuthInitializer;