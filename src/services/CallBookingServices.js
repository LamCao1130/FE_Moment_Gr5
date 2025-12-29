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
};

export default CallBookingServices;


