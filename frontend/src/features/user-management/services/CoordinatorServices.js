import api from "../../../services/api";

export const getCoordinators = async (search = "", status = "", page = 1) => {
    const response = await api.get("/invitations/coordinators/", {
        params: {
            search: search,
            status: status,
            page: page
        }
    });

    return response.data;
};
export const getCoordinatorDetails = async (coordinatorId) => {
    const response = await api.get(
        `/invitations/coordinators/${coordinatorId}/`
    );

    return response.data;
};

export const updateCoordinatorStatus = async (coordinatorId, isActive) => {
    const response = await api.patch(
        `/invitations/coordinators/${coordinatorId}/status/`,
        {
            is_active: isActive,
        }
    );

    return response.data;
};