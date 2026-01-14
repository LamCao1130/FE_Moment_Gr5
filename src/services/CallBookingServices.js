import axiosApi from "../config/AxiosApi.jsx";

const CallBookingServices = {
  /**
   * Tạo cuộc gọi / lịch hẹn mới
   * POST /api/CallBooking
   * {
   *   listenerId: number,
   *   scheduledAt: string (ISO),
   *   contactType: string,
   *   contactValue: string,
   *   note?: string
   * }
   */
  createBooking: async (data) => {
    const response = await axiosApi.post(
      "https://localhost:7228/api/CallBooking",
      data
    );
    return response.data;
  },

  /**
   * Lấy danh sách booking của chính customer hiện tại
   * GET /api/CallBooking/me
   */
  getMyBookings: async () => {
    const response = await axiosApi.get(
      "https://localhost:7228/api/CallBooking/me"
    );
    return response.data;
  },

  /**
   * Dành cho chuyên gia (listener) xem danh sách các cuộc hẹn của chính mình
   * GET /api/CallBooking/listener/me
   */
  getMyListenerBookings: async () => {
    const response = await axiosApi.get(
      "https://localhost:7228/api/CallBooking/listener/me"
    );
    return response.data;
  },

  /**
   * Listener cập nhật trạng thái một booking
   * PATCH /api/CallBooking/{id}/status
   */
  updateStatus: async (id, status) => {
    const response = await axiosApi.patch(
      `https://localhost:7228/api/CallBooking/${id}/status`,
      { status }
    );
    return response.data;
  },
};

export default CallBookingServices;


