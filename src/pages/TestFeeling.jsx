import React, { useState, useEffect } from "react";
import { Card, message, Spin, Button, Space } from "antd";
import { useNavigate } from "react-router-dom";
import testService from "../services/TestServices";

export default function TestFeeling() {
  const navigate = useNavigate();
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Lấy danh sách tất cả bài test
        const testsData = await testService.getAllTestNames();
        console.log("Danh sách bài test:", testsData);
        
        // Đảm bảo testsData là mảng
        let testsArray = [];
        if (Array.isArray(testsData)) {
          // Nếu là mảng string, chuyển thành mảng object
          testsArray = testsData.map((test, index) => {
            if (typeof test === 'string') {
              return { name: test, id: index };
            }
            return test;
          });
        } else if (testsData && typeof testsData === 'object') {
          // Nếu là object, chuyển thành mảng
          testsArray = Object.keys(testsData).map((key, index) => ({
            name: testsData[key] || key,
            id: index
          }));
        }
        
        setTests(testsArray);
      } catch (error) {
        console.error("Lỗi tải danh sách bài test:", error);
        message.error("Không thể tải danh sách bài test");
        setTests([]); // Đảm bảo tests là mảng rỗng nếu có lỗi
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handler khi chọn một loại câu hỏi
  const handleQuestionTypeSelect = (testName, questionType) => {
    console.log("TestFeeling - Clicked option:", { testName, questionType });
    
    // Validate data
    if (!testName || !questionType) {
      message.error("Thiếu thông tin bài test. Vui lòng thử lại!");
      console.error("Missing data:", { testName, questionType });
      return;
    }
    
    console.log("TestFeeling - Navigating with state:", {
      testName,
      questionType
    });
    
    // Navigate đến trang làm bài test với testName và questionType
    navigate("/customer/takeTest", {
      state: {
        testName: testName,
        questionType: questionType,
      },
    });
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <Spin size="large" />
        <p style={{ marginTop: "20px" }}>Đang tải danh sách bài test...</p>
      </div>
    );
  }

  return (
    <>
      <div>
        <h1>Danh sách bài test cảm xúc</h1>
        
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          {!Array.isArray(tests) || tests.length === 0 ? (
            <p>Không có bài test nào</p>
          ) : (
            tests.map((test, index) => (
              <Card
                key={test.id || test.testId || index}
                title={test.name || test.title || test || "Bài test"}
                style={{
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  borderRadius: 8,
                }}
              >
                {test.description && <p>{test.description}</p>}
                {test.type && (
                  <p style={{ color: "#666", fontSize: "14px" }}>
                    Loại: {test.type}
                  </p>
                )}
                
                <div style={{ marginTop: "16px" }}>
                  <p style={{ marginBottom: "8px", fontWeight: 500 }}>
                    Chọn loại câu hỏi:
                  </p>
                  <Space wrap>
                    <Button
                      type="primary"
                      onClick={() => {
                        const testName = typeof test === 'string' 
                          ? test 
                          : (test.name || test.title || test.testName || '');
                        console.log("Button STRESS clicked with testName:", testName, "test object:", test);
                        handleQuestionTypeSelect(testName, "STRESS");
                      }}
                    >
                      STRESS
                    </Button>
                    <Button
                      type="primary"
                      onClick={() => {
                        const testName = typeof test === 'string' 
                          ? test 
                          : (test.name || test.title || test.testName || '');
                        console.log("Button DEPRESSION clicked with testName:", testName, "test object:", test);
                        handleQuestionTypeSelect(testName, "DEPRESSION");
                      }}
                    >
                      DEPRESSION
                    </Button>
                    <Button
                      type="primary"
                      onClick={() => {
                        const testName = typeof test === 'string' 
                          ? test 
                          : (test.name || test.title || test.testName || '');
                        console.log("Button ANXIETY clicked with testName:", testName, "test object:", test);
                        handleQuestionTypeSelect(testName, "ANXIETY");
                      }}
                    >
                      ANXIETY
                    </Button>
                  </Space>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </>
  );
}
