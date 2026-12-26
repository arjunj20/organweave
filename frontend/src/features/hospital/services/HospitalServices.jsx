
import api from "../../../services/api";

export const registerHospital = async (hospitalData) => {
    const response = await api.post(
        "/hospitals/register/",
        hospitalData
    );

    return response.data;
};

export const getHospitals = async () => {
    const response = await api.get("/hospitals/");
    return response.data;
};

export const updateHospitalStatus = async (hospitalId, newStatus) => {
    const response = await api.patch(
        `/hospitals/${hospitalId}/status/`,
        {
            status: newStatus,
        }
    );

    return response.data;
};

export const getHospitalById = async (hospitalId) => {
    const response = await api.get(`/hospitals/${hospitalId}/`);
    return response.data;
};

export const updateHospital = async (hospitalId, hospitalData) => {
    const response = await api.put(
        `/hospitals/${hospitalId}/update/`,
        hospitalData
    );

    return response.data;
};