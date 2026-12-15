import api from "../../../services/api";

export const registerHospital = async (hospitalData) => {
    const response = await api.post(
        "/hospitals/register/",
        hospitalData
    );

    return response.data;
};