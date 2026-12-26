
import api from "../../../services/api";

export const getInvitations = async (search="", status="", page=1) => {
    const response = await api.get("/invitations/management/",{
        params:{
            "search": search,
            "status":status,
            "page":page
        }
    });
    return response.data;
};

export const resendInvitation = async (invitationId) => {
    const response = await api.post(
        `/invitations/${invitationId}/resend/`
    );
    return response.data;
};

export const revokeInvitation = async (invitationId) => {
    const response = await api.post(
        `/invitations/${invitationId}/revoke/`
    );
    return response.data;
};


export const createInvitation = async (invitationData) => {
    const response = await api.post("/invitations/create/", invitationData);
    return response.data;
};
