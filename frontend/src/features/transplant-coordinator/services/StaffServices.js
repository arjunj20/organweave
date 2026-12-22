
import api from "../../../services/api";

export const getStaff = async (params = {}) => {
    const response = await api.get("/invitations/staffs/", {
        params,
    });
    console.log(response.data)

    return response.data;
};

export const getStaffDetails = async (staffId) => {
    const response = await api.get(
        `/invitations/staffs/${staffId}/`
    );
     

    return response.data;
};

export const updateStaffStatus = async (staffId, isActive) => {
    const response = await api.patch(
        `/invitations/staffs/${staffId}/status/`,
        {
            is_active: isActive,
        }
    );

    return response.data;
};
