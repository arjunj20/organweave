
import axios from "axios";
import { store } from "../store/store";

const api = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

// Separate instance for refreshing tokens.
// This prevents the refresh request from triggering this interceptor.
const refreshApi = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

// Attach CSRF token to refresh request
refreshApi.interceptors.request.use((config) => {

    const csrfToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("csrftoken="))
        ?.split("=")[1];

    if (csrfToken) {
        config.headers["X-CSRFToken"] =
            decodeURIComponent(csrfToken);
    }

    return config;
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else {
            promise.resolve(token);
        }
    });

    failedQueue = [];
};

// Request interceptor
api.interceptors.request.use((config) => {

    const accessToken = store.getState().auth.access;

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    const csrfToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("csrftoken="))
        ?.split("=")[1];

    const method = config.method?.toLowerCase();

    if (
        ["post", "put", "patch", "delete"].includes(method) &&
        csrfToken
    ) {
        config.headers["X-CSRFToken"] =
            decodeURIComponent(csrfToken);
    }

    return config;
});

// Response interceptor
api.interceptors.response.use(
    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            originalRequest.url?.includes("/identity/refresh/")
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        if (isRefreshing) {

            return new Promise((resolve, reject) => {

                failedQueue.push({
                    resolve,
                    reject
                });

            }).then((accessToken) => {

                originalRequest.headers.Authorization =
                    `Bearer ${accessToken}`;

                return api(originalRequest);

            }).catch((refreshError) => {

                return Promise.reject(refreshError);

            });
        }

        isRefreshing = true;

        try {

            const response = await refreshApi.post(
                "/identity/refresh/",
                {}
            );

            const newAccessToken = response.data.access;

            store.dispatch({
                type: "RESTORE_SESSION",
                payload: {
                    access: newAccessToken,
                    user: store.getState().auth.user
                }
            });

            processQueue(null, newAccessToken);

            originalRequest.headers.Authorization =
                `Bearer ${newAccessToken}`;

            return api(originalRequest);

        } catch (refreshError) {

            processQueue(refreshError, null);

            store.dispatch({
                type: "LOGOUT"
            });

            return Promise.reject(refreshError);

        } finally {

            isRefreshing = false;

        }
    }
);

export default api;
