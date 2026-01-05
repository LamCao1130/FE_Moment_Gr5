import axiosApi from "../config/AxiosApi.jsx";

const apiUser = {
    getUser: async (id, role) => {
        const response = await axiosApi.post(
            "https://localhost:7228/api/getUser",
            {id, role}
        );
        return response.data;
    },
};
export default apiUser;