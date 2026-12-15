import api from "../../../services/api";

export const login = async (credentials) => {
    await api.get("/identity/csrf/");

    const response = await api.post(
        "/identity/login/",
        credentials
    );

    return response.data;
};

export const refreshAccessToken = async () => {
    const response = await api.post("/identity/refresh/", {});
    return response.data;
};

export const getCurrentUser = async (accessToken) => {
    const response = await api.get("/identity/me/", {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });

    return response.data;
};

export const logout = async()=>{
    await api.get("/identity/csrf/");

    const response = await api.post("/identity/logout/", {});
    return response.data;
}

export const forgotPassword = async (email) => {
    const response = await api.post(
        "/identity/forgot-password/",
        { email }
    );

    return response.data;
};


export const resetPassword = async (data) => {
    const response = await api.post(
        "/identity/reset-password/",
        data
    );

    return response.data;
};
