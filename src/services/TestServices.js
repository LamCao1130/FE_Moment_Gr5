import axiosApi from "../config/AxiosApi";

const questionService = {
  getAllQuestionsByTypeAndTestId: async (type, testId) => {
    try {
      const response = await axiosApi.post(
        "https://localhost:7228/api/questions/get-all-by-type",
        {
          TestId: testId,
          Type: type,
        },
      );
      return response;
    } catch (err) {
      throw err;
    }
  },
  getAllQuestionsByTestId: async (testId) => {
    try {
      const response = await axiosApi.post(
        "https://localhost:7228/api/questions/get-all",
        {
          TestId: testId,
        },
      );
      return response;
    } catch (err) {
      throw err;
    }
  },
  checkPoint: async (info) => {
    try {
      const response = await axiosApi.post(
        "https://localhost:7228/api/questions/check-point",
        Object.values(info),
      );
      return response;
    } catch (err) {
      throw err;
    }
  },
};
export default questionService;
