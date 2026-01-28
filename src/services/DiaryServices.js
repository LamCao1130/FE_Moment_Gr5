import axiosApi from "../config/AxiosApi.jsx";

const apiDiary = {
  createDiary: async (data) => {
    const response = await axiosApi.post(
      "/api/Diary/create",
      data
    );
    return response.data;
  },
  getDiaryByCustomerIdAndDate: async (info) => {
    const response = await axiosApi.post(
      `/api/Diary/get-by-date`,
      info
    );
    return response.data;
  },
};
export default apiDiary;
