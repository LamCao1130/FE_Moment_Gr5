import axiosApi from "../config/AxiosApi.jsx";

const ListenerServices = {
  /**
   * Lấy danh sách tất cả Listener
   * GET /api/Listener
   */
  getAll: async () => {
    const response = await axiosApi.get(
      "https://localhost:7228/api/Listener"
    );
    return response.data;
  },

  /**
   * Lấy chi tiết 1 Listener theo id
   * GET /api/Listener/{id}
   */
  getById: async (id) => {
    const response = await axiosApi.get(
      `https://localhost:7228/api/Listener/${id}`
    );
    return response.data;
  },
};

export default ListenerServices;


