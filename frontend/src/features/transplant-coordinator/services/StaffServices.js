
import api from "../../../services/api";

export const getStaff = async (
    search = "",
    role = "",
    status = "",
    page = 1
) => {

    const response = await api.get("/invitations/staffs/", {

        params: {
            search,
            role,
            status,
            page,
            page_size: 10
        }

    });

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
