import axiosApi from "../config/AxiosApi.jsx";

const apiBooking = {
  // Đặt lịch mới
  createBooking: async (data) => {
    const response = await axiosApi.post(
      "https://localhost:7228/api/Bookings/create",
      data
    );
    return response.data;
  },

  // Lấy danh sách lịch của customer
  getCustomerBookings: async (customerId) => {
    const response = await axiosApi.get(
      `https://localhost:7228/api/Bookings/customer/${customerId}`
    );
    return response.data;
  },

  // Lấy lịch sắp đến của customer (7 ngày tới)
  getUpcomingBookings: async (customerId) => {
    const response = await axiosApi.get(
      `https://localhost:7228/api/Bookings/customer/${customerId}/upcoming`
    );
    return response.data;
  },

  // Lấy danh sách lịch của expert
  getExpertBookings: async (expertId) => {
    const response = await axiosApi.get(
      `https://localhost:7228/api/Bookings/expert/${expertId}`
    );
    return response.data;
  },

  // Xác nhận lịch
  confirmBooking: async (bookingId) => {
    const response = await axiosApi.put(
      `https://localhost:7228/api/Bookings/${bookingId}/confirm`
    );
    return response.data;
  },

  // Hủy lịch
  cancelBooking: async (bookingId) => {
    const response = await axiosApi.put(
      `https://localhost:7228/api/Bookings/${bookingId}/cancel`
    );
    return response.data;
  },

  // Lấy khung giờ trống của expert
  getAvailableSlots: async (expertId, date, durationMinutes = 30) => {
    const response = await axiosApi.get(
      `https://localhost:7228/api/Bookings/expert/${expertId}/available-slots`,
      {
        params: { date, durationMinutes }
      }
    );
    return response.data;
  },

  // Lấy danh sách experts
  getExperts: async () => {
    const response = await axiosApi.get(
      "https://localhost:7228/api/Experts"
    );
    return response.data;
  },

  // Lấy services của expert
  getExpertServices: async (expertId) => {
    const response = await axiosApi.get(
      `https://localhost:7228/api/Experts/${expertId}/services`
    );
    return response.data;
  },

  // Kiểm tra xem user có phải expert không
  checkIsExpert: async () => {
    const response = await axiosApi.get(
      "https://localhost:7228/api/Experts/check-is-expert"
    );
    return response.data;
  },

  // Lấy bookings của expert (tự động lấy từ token)
  getMyExpertBookings: async () => {
    const response = await axiosApi.get(
      "https://localhost:7228/api/Bookings/expert/my-bookings"
    );
    return response.data;
  },
};

export default apiBooking;
