import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card, Radio, Button, Spin, message, Space, Divider, Progress } from "antd";
import { ArrowLeftOutlined, CheckOutlined } from "@ant-design/icons";
import testService from "../services/TestServices";

export default function TakeTest() {
  const navigate = useNavigate();
  const location = useLocation();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [answers, setAnswers] = useState({}); // { questionId: answerId }
  const [testResult, setTestResult] = useState(null);
  const [testName, setTestName] = useState("");
  const [questionType, setQuestionType] = useState("");

useEffect(() => {
    // 1. Kiểm tra xem có dữ liệu truyền qua router không
    if (!location.state || !location.state.testName) {
      console.error("❌ Không tìm thấy state (do reload trang hoặc vào trực tiếp)");
      message.error("Vui lòng chọn bài test từ danh sách!");
      
      // Đẩy về trang danh sách sau 1.5s
      setTimeout(() => {
        navigate("/customer/testFeeling");
      }, 1500);
      return; 
    }

    // 2. Nếu có dữ liệu, lấy ra và gọi API
    const { testName, questionType } = location.state;
    
    console.log("✅ State hợp lệ:", { testName, questionType });
    
    setTestName(testName);
    setQuestionType(questionType || ""); // Nếu null thì để chuỗi rỗng
    
    // Gọi hàm load dữ liệu
    loadQuestions(testName, questionType);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const loadQuestions = async (name, type) => {
    try {
      setLoading(true);
      console.log("Đang gọi API với:", { testName: name, questionType: type });
      
      const questionsData = await testService.getAllQuestionBasedOnTestNameAndType(
        name,
        type
      );
      
      console.log("✅ Response từ API:", questionsData);
      console.log("Type of response:", typeof questionsData);
      console.log("Is array:", Array.isArray(questionsData));
      console.log("Length:", Array.isArray(questionsData) ? questionsData.length : 'N/A');
      
      // Kiểm tra và xử lý data
      if (Array.isArray(questionsData)) {
        if (questionsData.length > 0) {
          console.log("✅ Có", questionsData.length, "câu hỏi");
          console.log("Câu hỏi đầu tiên:", questionsData[0]);
          setQuestions(questionsData);
          message.success(`Đã tải ${questionsData.length} câu hỏi`);
        } else {
          console.warn("⚠️ Mảng rỗng - không có câu hỏi nào");
          setQuestions([]);
          message.warning("Không có câu hỏi nào được tìm thấy.");
        }
      } else if (questionsData && typeof questionsData === 'object') {
        // Nếu API trả về object thay vì array, thử extract data
        console.log("⚠️ Response là object, thử extract...");
        const data = questionsData.data || questionsData.questions || questionsData.items || questionsData;
        console.log("Extracted data:", data);
        
        if (Array.isArray(data) && data.length > 0) {
          console.log("✅ Extract thành công:", data.length, "câu hỏi");
          setQuestions(data);
          message.success(`Đã tải ${data.length} câu hỏi`);
        } else {
          console.warn("⚠️ Data không phải mảng hoặc mảng rỗng:", data);
          setQuestions([]);
          message.warning("Không có câu hỏi nào. API trả về format không đúng.");
        }
      } else {
        console.warn("⚠️ Response không hợp lệ:", questionsData);
        setQuestions([]);
        message.warning("Không có câu hỏi nào được trả về.");
      }
    } catch (error) {
      console.error("Lỗi tải câu hỏi - Chi tiết:", error);
      console.error("Error response:", error.response);
      console.error("Error status:", error.response?.status);
      console.error("Error message:", error.message);
      console.error("Error data:", error.response?.data);
      console.error("Error config (request):", error.config);
      
      // Lấy message lỗi chi tiết từ backend
      let errorMessage = "Không thể tải câu hỏi. Vui lòng thử lại!";
      
      if (error.response?.data) {
        const errorData = error.response.data;
        if (typeof errorData === 'string') {
          errorMessage = errorData;
        } else if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.title) {
          errorMessage = errorData.title;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        } else {
          errorMessage = JSON.stringify(errorData);
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      console.error("Final error message:", errorMessage);
      message.error(`Lỗi ${error.response?.status || 'Unknown'}: ${errorMessage}`);
      
      // Không tự động navigate về, để user có thể thử lại
      // navigate("/customer/testFeeling");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, answerId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }));
  };

  const handleSubmit = async () => {
    // Kiểm tra xem đã trả lời đủ câu hỏi chưa
    const unansweredQuestions = questions.filter(
      (q) => !answers[q.id]
    );
    
    if (unansweredQuestions.length > 0) {
      message.warning(
        `Bạn còn ${unansweredQuestions.length} câu hỏi chưa trả lời. Vui lòng trả lời hết trước khi nộp bài!`
      );
      return;
    }

    try {
      setSubmitting(true);
      
      // Chuẩn bị dữ liệu để submit
      // Format: Array of { questionId, answerId } hoặc object với questionId: answerId
      const submitData = {
        testName: testName,
        questionType: questionType,
        answers: Object.keys(answers).map((questionId) => ({
          questionId: parseInt(questionId),
          answerId: parseInt(answers[questionId]),
        })),
      };

      console.log("Data submit:", submitData);
      
      const result = await testService.submitTest(submitData);
      setTestResult(result);
      message.success("Nộp bài thành công!");
      
      // Scroll lên đầu trang để xem kết quả
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Lỗi khi nộp bài:", error);
      message.error("Không thể nộp bài. Vui lòng thử lại!");
    } finally {
      setSubmitting(false);
    }
  };

  // Tính phần trăm đã trả lời
  const answeredCount = Object.keys(answers).length;
  const progressPercent = questions.length > 0 
    ? Math.round((answeredCount / questions.length) * 100) 
    : 0;

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <Spin size="large" />
        <p style={{ marginTop: "20px" }}>Đang tải câu hỏi...</p>
      </div>
    );
  }

  // Hiển thị kết quả nếu đã submit thành công
  if (testResult) {
    return (
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
        <Card
          style={{
            textAlign: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            borderRadius: 8,
          }}
        >
          <CheckOutlined
            style={{ fontSize: "64px", color: "#52c41a", marginBottom: "20px" }}
          />
          <h1 style={{ color: "#52c41a" }}>Hoàn thành bài test!</h1>
          <Divider />
          
          <div style={{ marginTop: "30px" }}>
            <h2>Kết quả của bạn</h2>
            {testResult.score !== undefined && (
              <div style={{ marginTop: "20px" }}>
                <p style={{ fontSize: "24px", fontWeight: "bold" }}>
                  Điểm số: <span style={{ color: "#1890ff" }}>{testResult.score}</span>
                </p>
              </div>
            )}
            {testResult.totalScore !== undefined && (
              <p style={{ color: "#666" }}>
                Tổng điểm: {testResult.totalScore}
              </p>
            )}
            {testResult.result && (
              <div style={{ marginTop: "30px", textAlign: "left" }}>
                <h3>Đánh giá:</h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                  {testResult.result}
                </p>
              </div>
            )}
            {testResult.description && (
              <div style={{ marginTop: "20px", textAlign: "left" }}>
                <p style={{ fontSize: "14px", color: "#666", lineHeight: "1.6" }}>
                  {testResult.description}
                </p>
              </div>
            )}
          </div>

          <Divider />
          
          <Space size="large">
            <Button
              type="primary"
              size="large"
              onClick={() => {
                setTestResult(null);
                setAnswers({});
                navigate("/customer/testFeeling");
              }}
            >
              Quay lại danh sách test
            </Button>
            <Button
              size="large"
              onClick={() => {
                setTestResult(null);
                setAnswers({});
                loadQuestions(testName, questionType);
              }}
            >
              Làm lại bài test
            </Button>
          </Space>
        </Card>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      {/* Header với nút quay lại */}
      <div style={{ marginBottom: "20px" }}>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/customer/testFeeling")}
          style={{ marginBottom: "16px" }}
        >
          Quay lại
        </Button>
        
        <Card style={{ marginBottom: "20px", borderRadius: 8 }}>
          <h1 style={{ margin: 0, fontSize: "24px" }}>
            Bài test: {testName}
          </h1>
          <p style={{ margin: "8px 0 0 0", color: "#666" }}>
            Loại câu hỏi: <strong>{questionType}</strong>
          </p>
          
          {/* Progress bar */}
          <div style={{ marginTop: "16px" }}>
            <Progress
              percent={progressPercent}
              status="active"
              format={(percent) => `${answeredCount}/${questions.length} câu đã trả lời`}
            />
          </div>
        </Card>
      </div>

      {/* Danh sách câu hỏi */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {questions.map((question, index) => (
          <Card
            key={question.id}
            style={{
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              borderRadius: 8,
            }}
          >
            <div style={{ marginBottom: "16px" }}>
              <h3 style={{ margin: 0, fontSize: "18px" }}>
                Câu {index + 1}: {question.content}
              </h3>
            </div>

            <Radio.Group
              onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              value={answers[question.id]}
              style={{ width: "100%" }}
            >
              <Space direction="vertical" style={{ width: "100%" }} size="middle">
                {question.answers &&
                  question.answers.map((answer) => (
                    <Radio
                      key={answer.id}
                      value={answer.id}
                      style={{
                        fontSize: "16px",
                        padding: "8px",
                        borderRadius: "4px",
                        width: "100%",
                        border: answers[question.id] === answer.id 
                          ? "2px solid #1890ff" 
                          : "1px solid #d9d9d9",
                        backgroundColor: answers[question.id] === answer.id 
                          ? "#e6f7ff" 
                          : "transparent",
                      }}
                    >
                      {answer.content}
                    </Radio>
                  ))}
              </Space>
            </Radio.Group>
          </Card>
        ))}
      </div>

      {/* Nút Submit */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          backgroundColor: "#f5f5f5",
          borderRadius: 8,
          textAlign: "center",
        }}
      >
        <Button
          type="primary"
          size="large"
          onClick={handleSubmit}
          loading={submitting}
          disabled={answeredCount === 0}
          style={{
            minWidth: "200px",
            height: "48px",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          {submitting ? "Đang nộp bài..." : "Nộp bài"}
        </Button>
        
        {answeredCount < questions.length && (
          <p style={{ marginTop: "12px", color: "#ff4d4f", fontSize: "14px" }}>
            Còn {questions.length - answeredCount} câu hỏi chưa trả lời
          </p>
        )}
      </div>
    </div>
  );
}

