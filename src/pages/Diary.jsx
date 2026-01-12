import React, { useState } from "react";
import { ReloadOutlined, SearchOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  message,
  Row,
  Space,
} from "antd";
import "../styles/Diary.css";
import apiDiary from "../services/DiaryServices.js";
import { jwtDecode } from "jwt-decode";
import { createStyles } from "antd-style";
import {
  EditOutlined,
  HeartOutlined,
  ShareAltOutlined,
} from "@ant-design/icons";

const useStyles = createStyles(({ token }) => ({
  root: {
    width: 300,
    backgroundColor: token.colorBgContainer,
    borderRadius: token.borderRadius,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    border: `1px solid ${token.colorBorderSecondary}`,
  },
  header: {
    borderBottom: "none",
    paddingBottom: 8,
  },
  body: {
    paddingTop: 0,
  },
}));

const stylesCard = {
  root: {
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 500,
  },
};
const actions = [
  <HeartOutlined key="heart" style={{ color: "#ff6b6b" }} />,
  <ShareAltOutlined key="share" style={{ color: "#4ecdc4" }} />,
  <EditOutlined key="edit" style={{ color: "#45b7d1" }} />,
];

export default function Diary() {
  const [loading, setLoading] = useState(false);
  const { styles: classNames } = useStyles();
  const sharedCardProps = {
    classNames,
    actions,
  };
  let [randomQuestion, setRandomQuestion] = React.useState(0);
  const questions = [
    "Hôm nay, điều gì làm bạn mỉm cười?",
    "Khoảnh khắc dễ chịu nhất trong ngày của bạn là gì?",
    "Bạn biết ơn điều gì nhất hôm nay?",
    "Hôm nay bạn đã làm được điều gì khiến bạn tự hào?",
    "Bạn đã dành thời gian cho bản thân như thế nào?",
    "Điều gì hôm nay khiến bạn cảm thấy được kết nối với người khác?",
    "Có lời khen hoặc nhận xét nào bạn nhận được khiến bạn vui không?",
    "Một điều nhỏ bé nào khiến bạn thấy cuộc sống dễ thương hơn?",
    "Hôm nay bạn đã làm điều gì tử tế cho ai đó?",
    "Ai hoặc điều gì truyền cảm hứng cho bạn hôm nay?",
    "Hôm nay bạn cảm thấy như thế nào? Vì sao?",
    "Cảm xúc mạnh nhất bạn trải qua trong ngày là gì?",
    "Điều gì làm bạn căng thẳng nhất hôm nay?",
    "Có điều gì bạn muốn làm tốt hơn không?",
    "Bạn đã phản ứng với khó khăn như thế nào?",
    "Có suy nghĩ nào lặp lại trong đầu bạn cả ngày?",
    "Điều gì khiến bạn bất ngờ nhất hôm nay?",
    "Bạn cảm thấy mức năng lượng của mình hôm nay như thế nào?",
    "Hôm nay bạn học được điều gì về bản thân?",
    "Nếu được sống lại ngày hôm nay, bạn muốn thay đổi điều gì?",
    "Ai là người khiến bạn thấy được lắng nghe hoặc thấu hiểu hôm nay?",
    "Bạn đã giúp đỡ ai? Ai đã giúp đỡ bạn?",
    "Có cuộc trò chuyện nào khiến bạn nhớ nhất không?",
    "Hôm nay bạn đã thể hiện yêu thương hoặc sự quan tâm như thế nào?",
    "Bạn có cảm thấy gần gũi hay xa cách với ai đó? Vì sao?",
    "Hôm nay bạn đã tiến gần hơn đến mục tiêu nào?",
    "Điều gì làm bạn cảm thấy có động lực nhất?",
    "Bạn đã làm điều gì khiến bạn vượt ra khỏi vùng an toàn?",
    "Hôm nay bạn đã quản lý thời gian của mình ra sao?",
    "Bạn muốn ưu tiên điều gì cho ngày mai?",
  ];
  const [form] = Form.useForm();
  const [inforSearch, setInforSearch] = useState({});
  let onFinish = async (values) => {
    console.log("Form values:", values);
    try {
      const response = await apiDiary.createDiary(values);
      console.log("Diary created:", response);
      message.success("Tạo nhật ký thành công!");
      form.resetFields();
    } catch (error) {
      message.error("Failed to create diary: " + error.message);
    }
  };
  const [listDiary, setListDiary] = useState([]);
  const onChangeDate = async (date, dateString) => {
    setInforSearch({ ...inforSearch, FromDate: dateString });
  };
  const onChangeInput = (e) => {
    setInforSearch({ ...inforSearch, Description: e.target.value });
  };
  const submitSearch = async () => {
    let decodedToken = jwtDecode(localStorage.getItem("accessToken"));
    console.log(decodedToken);
    const userId =
      decodedToken[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
      ];

    setInforSearch({ ...inforSearch, CustomerId: userId });
    try {
      const response = await apiDiary.getDiaryByCustomerIdAndDate(inforSearch);
      setListDiary(response);
    } catch (error) {
      message.error("Thử lại sau!");
    }
  };
  {
    return loading === true ? (
      <p>Loading...</p>
    ) : (
      <>
        <div>
          <h1>Nhật ký tâm trạng</h1>
        </div>
        <Row>
          <Col span={12}>
            <p>Viết ra là cách tốt nhất để giải phóng suy nghĩ</p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between", // 👈 QUAN TRỌNG
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
                border: "1px solid gray",
                padding: "10px",
                borderRadius: "10px",
                backgroundColor: "var(--gray-50)",
                width: "100%",
                cursor: "pointer",
              }}
            >
              <span
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                💡 {questions[randomQuestion]}
              </span>

              <button
                onClick={() =>
                  setRandomQuestion(
                    Math.floor(Math.random() * questions.length)
                  )
                }
                style={{
                  height: "100%",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                }}
              >
                <ReloadOutlined />
              </button>
            </div>

            <Form layout="vertical" onFinish={onFinish} form={form}>
              <Form.Item
                name="title"
                rules={[{ required: true, message: "Vui lòng nhập tiêu đề" }]}
              >
                <Input
                  placeholder={"Tiêu đề (Ví dụ : Một ngày mưa...)"}
                ></Input>
              </Form.Item>
              <Form.Item
                name="description"
                rules={[{ required: true, message: "Vui lòng nhập nội dung" }]}
              >
                <Input.TextArea
                  rows={10}
                  placeholder={
                    "Bắt đầu viết tại đây... Hãy viết ra những suy nghĩ và cảm xúc của bạn đừng lo lắng điều gì cả cứ viết thôi."
                  }
                ></Input.TextArea>
              </Form.Item>
              <Button htmlType="submit" type="primary">
                Lưu
              </Button>
            </Form>
          </Col>
          <Col span={12} className="diary__list">
            <div>
              <p>Dòng thời gian của bạn</p>
              <Space.Compact style={{ width: "100%" }}>
                <Input placeholder="Nhập từ khóa" onChange={onChangeInput} />
                <DatePicker onChange={onChangeDate} />
                <Button type="primary" onClick={submitSearch}>
                  <SearchOutlined />
                </Button>
              </Space.Compact>
              <div
                style={{
                  marginTop: "10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {listDiary.map((diary) => {
                  if (diary.description.length > 130) {
                    diary.description =
                      diary.description.substring(0, 130) + "...";
                  }
                  const dateObj = new Date(diary.createdAt);

                  const formattedDate = new Intl.DateTimeFormat("vi-VN").format(
                    dateObj
                  );
                  return (
                    <Card
                      className="card-text"
                      {...sharedCardProps}
                      title={formattedDate + " " + diary.title}
                      styles={stylesCard}
                      extra={<Button type="default">Xem</Button>}
                      variant="borderless"
                    >
                      {diary.description}
                    </Card>
                  );
                })}
              </div>
            </div>
          </Col>
        </Row>
      </>
    );
  }
}
