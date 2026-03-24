import axiosApi from "../config/AxiosApi.jsx";

const apiAdmin = {
    getAllUsers: async (page = 1, limit = 10, search = "") => {
        try {
            const response = await axiosApi.get(`/api/admin/users?page=${page}&limit=${limit}&search=${search}`);
            return response.data;
        } catch (error) {
            console.error("Lỗi lấy danh sách người dùng:", error);
            throw error;
        }
    },

    lockUser: async (userId) => {
        try {
            const response = await axiosApi.post(`/api/admin/users/lock`, {
                userId: userId
            });
            console.log(response);
            return response.data;
        } catch (error) {
            console.error("Lỗi khóa người dùng:", error);
            throw error;
        }
    },

    getDashboardStats: async () => {
        try {
            // LƯU Ý: Đổi "/api/admin/stats" thành endpoint thực tế của Backend
            const response = await axiosApi.get("/api/admin");
            console.log(response);
            return response.data;
        } catch (error) {
            console.error("Lỗi lấy dữ liệu thống kê:", error);
            throw error;
        }
    }
};

export default apiAdmin;