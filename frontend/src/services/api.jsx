
import axios from "axios";
import { store } from "../store/store";

const api = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

// Request interceptor
api.interceptors.request.use((config) => {

    // Get access token from Redux
    const accessToken = store.getState().auth.access;

    // Attach JWT access token
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // Get CSRF token from cookie
    const csrfToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("csrftoken="))
        ?.split("=")[1];

    const method = config.method?.toLowerCase();

    // Attach CSRF token for unsafe HTTP methods
    if (
        ["post", "put", "patch", "delete"].includes(method) &&
        csrfToken
    ) {
        config.headers["X-CSRFToken"] =
            decodeURIComponent(csrfToken);
    }

    return config;
});

export default api;
