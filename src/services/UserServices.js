import axiosApi from "../config/AxiosApi.jsx";

const apiUser = {
    getUser: async (id, role) => {
        const response = await axiosApi.post(
            "/api/getUser",
            {id, role}
        );
        return response.data;
    },
    logOut: async (refreshToken) => {
        await axiosApi.post("/api/Auth/logout", JSON.stringify(refreshToken), {
            headers: {'Content-Type': 'application/json'}
        });
    }
};
export default apiUser;