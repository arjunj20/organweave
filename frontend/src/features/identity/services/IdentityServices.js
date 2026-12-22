
import api from "../../../services/api";

export const verifyInvitation = async (token) => {
    const response = await api.post(
        "/invitations/verify-invitation/",
        { token }
    );
    return response.data;
};

export const registerInvitedUser = async (data) => {
    const response = await api.post("/identity/register/", data);
    return response.data;
};

