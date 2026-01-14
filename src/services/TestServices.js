import axiosApi from "../config/AxiosApi.jsx";

const testService = {
  // 1. Lấy đề thi dựa theo ID
  getTestById: async (testId) => {
    // Không cần https://localhost:7228 vì axiosApi tự lo rồi
    const response = await axiosApi.get(`/api/Tests/${testId}`);
    return response.data;
  },

  // 2. Nộp bài thi
  submitTest: async (data) => {
    const response = await axiosApi.post(`/api/Tests/submit`, data);
    return response.data;
  },

  // 3. Lấy tất cả bài test
  getAllTestNames: async () => {
    const response = await axiosApi.get('/api/Questions/test-names');
    return response.data;
  },

  getAllQuestionBasedOnTestNameAndType: async (testName, questionType) => {
    console.log("TestServices - Calling API with:", { testName, questionType });

    // Validation
    if (!testName) {
      throw new Error("testName không được để trống");
    }


    try {
      const response = await axiosApi.get(`/api/Questions`, {
        params: {
          testName: testName,
          typeQuestion: questionType
        }
      });

      console.log("✅ API call thành công!");
      console.log("TestServices - Full Response:", response);
      console.log("TestServices - Response status:", response.status);
      console.log("TestServices - Response data:", response.data);
      console.log("TestServices - Response data type:", typeof response.data);
      console.log("TestServices - Is array:", Array.isArray(response.data));
      console.log("TestServices - Data length:", Array.isArray(response.data) ? response.data.length : 'N/A');
      console.log("TestServices - Full URL:", response.config.url);


      const data = response.data;

      if (Array.isArray(data)) {
        console.log("✅ Data là mảng, trả về:", data.length, "items");
        return data;
      } else if (data && typeof data === 'object') {
        // Nếu có wrap trong object, thử extract
        console.log("⚠️ Data là object, thử extract...");
        const extracted = data.data || data.questions || data.items || data;
        if (Array.isArray(extracted)) {
          console.log("✅ Extract thành công:", extracted.length, "items");
          return extracted;
        }
      }

      console.warn("⚠️ Data không phải mảng:", data);
      return [];

    } catch (error) {
      console.error("❌ API call lỗi!");
      console.error("TestServices - Error:", error);
      console.error("TestServices - Error response:", error.response);
      console.error("TestServices - Error status:", error.response?.status);
      console.error("TestServices - Error data:", error.response?.data);
      console.error("TestServices - Error message:", error.message);
      throw error;
    }
  },
  getAllQuestionBasedOnTestNameAndType: async (testName, questionType) => {
    // 1. Validation chặn lỗi 400 ngay từ client
    if (!testName) {
      console.error("⛔ Thiếu testName, không gọi API để tránh lỗi 400");
      return [];
    }

    try {
      console.log(`📡 Đang gọi API: testName=${testName}, type=${questionType}`);
      
      const response = await axiosApi.get('/api/questions', {
        params: {
          testName: testName,         // Phải khớp chính xác tên tham số backend
          typeQuestion: questionType  // Phải khớp chính xác tên tham số backend
        }
      });

      // 2. LOG QUAN TRỌNG: Xem cấu trúc thực tế trả về
      console.log("✅ API Response Raw:", response.data);

      // 3. XỬ LÝ DỮ LIỆU KHỚP VỚI HÌNH SWAGGER CỦA BẠN
      // Swagger trả về: { "testId": 1, "questions": [ ...Array... ] }
      
      if (response.data && Array.isArray(response.data.questions)) {
        console.log("✅ Đã tìm thấy mảng questions bên trong object!");
        return response.data.questions; 
      }

      // Dự phòng: Nếu backend trả về mảng trực tiếp
      if (Array.isArray(response.data)) {
        return response.data;
      }

      console.warn("⚠️ Không tìm thấy mảng câu hỏi trong response:", response.data);
      return [];
      
    } catch (error) {
      console.error("❌ Lỗi API:", error);
      throw error;
    }
  }
};



export default testService;