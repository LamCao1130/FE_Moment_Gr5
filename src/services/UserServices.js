import axiosApi from "../config/AxiosApi.jsx";

const apiUser = {
    getUser: async (id, role) => {
        const response = await axiosApi.post(
            "/api/getUser",
            {id, role}
        );
        return response.data;
    },
};
export default apiUser;