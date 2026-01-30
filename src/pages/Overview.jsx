import React, { useEffect, useState } from "react";
import MenuComponent from "../components/Menu";
import { jwtDecode } from "jwt-decode";
import { Button, Col, Modal, Row } from "antd";
import "../styles/overview.css";
import { useNavigate } from "react-router-dom";
import smileImg from '../img/smile.png';
import thinkingImg from '../img/thinking.png';
import emojiImg from '../img/emoji.png';
import frustratedImg from '../img/frustrated.png';
import thienImg from '../img/thien.jpg';
import noteImg from '../img/notebook.jpg';

export default function Overview() {
  const token = localStorage.getItem("accessToken");
  const decodedToken = jwtDecode(token);

  const [isOpenThien, setIsOpenThien] = useState(false);
  const [isOpenSuggest, setIsOpenSuggest] = useState(false);
  const [feeling, setFeeling] = useState();
  const navigate = useNavigate();

  const now = new Date();
  const hours = now.getHours();

  const amPm = hours >= 12 ? "PM" : "AM";

  const [hello, setHello] = useState("");
  useEffect(() => {
    if (amPm === "PM") {
      setHello("Chào buổi chiều");
    } else {
      setHello("Chào buổi sáng");
    }
  }, [amPm]);

  const handleOpenSugget = (value) => {
    setIsOpenSuggest(true);
    console.log(value);
    setFeeling(value);
  };
  const username =
    decodedToken["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];

  return (
    <>
      <ModalSuggest
        isOpenSuggest={isOpenSuggest}
        setIsOpenSuggest={setIsOpenSuggest}
        feeling={feeling}
        setIsOpenThien={setIsOpenThien}
      />
      <ModalThien isOpenThien={isOpenThien} setIsOpenThien={setIsOpenThien} />
      <div>
        <h3>
          {hello}, {username}
        </h3>
      </div>
      <div>
        <h4>Hôm nay tâm trạng của bạn như nào</h4>
        <Row gutter={[36, 18]} style={{ marginTop: 40 }}>
          <Col span={5} onClick={() => handleOpenSugget(1)}>
            <div className="mood-box">
              <img src={smileImg} style={{ width: "60%" }} />
              <h4>Vui vẻ</h4>
            </div>
          </Col>

          <Col span={5} onClick={() => handleOpenSugget(2)}>
            <div className="mood-box">
              <img src={thinkingImg} style={{ width: "60%" }} />
              <h4>Lo lắng</h4>
            </div>
          </Col>

          <Col span={5} onClick={() => handleOpenSugget(3)}>
            <div className="mood-box">
              <img src={emojiImg} style={{ width: "60%" }} />
              <h4>Buồn bã</h4>
            </div>
          </Col>

          <Col span={5} onClick={() => handleOpenSugget(4)}>
            <div className="mood-box">
              <img
                src={frustratedImg}
                style={{ width: "60%" }}
              />
              <h4>Mệt mỏi</h4>
            </div>
          </Col>
        </Row>
      </div>
      <div style={{ marginTop: "40px" }}>
        <h4>Dành riêng cho bạn lúc này</h4>
        <Row gutter={[36, 18]}>
          <Col
            span={14}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "start",
              gap: "10px",
              background: " #ffffff",
              cursor: "pointer",
              borderRadius: "16px",
            }}
            onClick={() => {
              setIsOpenThien(true);
            }}
          >
            <img src={thienImg} alt="" />
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <h4>Bài tập hít thở 4-7-8</h4>
              <p>Giúp giảm căng thẳng chỉ trong 5 phút</p>
            </div>
          </Col>
          <Col
            span={6}
            onClick={() => {
              navigate("/customer/diary");
            }}
          >
            <div className="suggest-card">
              <div className="icon-box">
                <img src={noteImg} alt="Viết nhật ký" />
              </div>

              <h4 className="title">Viết Nhật ký</h4>
              <p className="desc">Trút bỏ suy nghĩ ra khỏi đầu.</p>
            </div>
          </Col>
        </Row>
      </div>
      <div style={{ marginTop: "40px" }}>
        <h4>Dành cho bạn</h4>

        <div style={{ display: "flex", gap: 24 }}>
          <ProductRow title="Sổ tay Biết Ơn" price="129.000đ" />
          <ProductRow title="Nến thơm Lavender" price="250.000đ" />
          <ProductRow title="Bộ thẻ cảm xúc" price="180.000đ" />
        </div>
      </div>
    </>
  );
}

function ModalThien({ isOpenThien, setIsOpenThien }) {
  const handleCancelThien = () => {
    setIsOpenThien(false);
  };
  return (
    <>
      <Modal
        open={isOpenThien}
        onCancel={handleCancelThien}
        okButtonProps={{ style: { display: "none" } }}
        width={800} // chỉnh theo ý bạn
        centered // ✅ căn giữa modal
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/8bROgHYDbzc"
            title="Bài thiền 5 phút"
            style={{
              width: "100%",
              height: "450px",
              borderRadius: "8px",
              border: "none",
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </Modal>
    </>
  );
}

function ModalSuggest({
  isOpenSuggest,
  setIsOpenSuggest,
  feeling,
  setIsOpenThien,
}) {
  const handleCancelSuggest = () => {
    setIsOpenSuggest(false);
  };

  const navigate = useNavigate();

  const feelingContent = {
    1: {
      title: "Bạn đang rất vui vẻ 😊",
      desc: "Năng lượng tích cực đang ở mức cao, hãy tận dụng khoảnh khắc này nhé!",
      action: "Xem lại giỏ hàng hoặc khám phá những điều bạn thích",
      navi: "/customer",
    },
    2: {
      title: "Có vẻ bạn đang lo lắng 😟",
      desc: "Lo lắng là điều rất bình thường, bạn không cần phải đối mặt một mình.",
      action: "Hãy thử tìm một người bạn để tâm sự",
      navi: "/customer/confidant",
    },
    3: {
      title: "Bạn đang cảm thấy buồn bã 😔",
      desc: "Buồn bã không xấu, đôi khi chỉ là cảm xúc cần được lắng nghe.",
      action: "Viết vài dòng nhật ký để giải tỏa cảm xúc nhé",
      navi: "/customer/diary",
    },
    4: {
      title: "Bạn đang mệt mỏi 😩",
      desc: "Có lẽ bạn đã cố gắng quá nhiều rồi.",
      action: "Hãy dành vài phút để nghe thiền hoặc tập hít thở nhẹ",
      navi: "/customer",
    },
  };

  const content = feelingContent[feeling];

  return (
    <Modal
      open={isOpenSuggest}
      onCancel={handleCancelSuggest}
      okButtonProps={{ style: { display: "none" } }}
      width={700}
      centered
    >
      {content && (
        <div
          style={{
            textAlign: "center",
            padding: "20px 10px",
          }}
        >
          <h2>{content.title}</h2>
          <p style={{ marginTop: 12, fontSize: 16, color: "#555" }}>
            {content.desc}
          </p>
          <div
            style={{
              marginTop: 20,
              padding: 16,
              background: "#f5f5f5",
              borderRadius: 8,
              fontWeight: 500,
              cursor: "pointer",
            }}
            onClick={() => {
              if (feeling == 4) {
                setIsOpenSuggest(false);
                setIsOpenThien(true);
              } else {
                navigate(content.navi);
              }
            }}
          >
            👉 {content.action}
          </div>
        </div>
      )}
    </Modal>
  );
}

function ProductRow({ title, price }) {
  const styles = {
    card: {
      width: 260,
      background: "#f7f7f7",
      borderRadius: 16,
      padding: 16,
    },
    imageBox: {
      background: "#ffffff",
      borderRadius: 12,
      height: 140,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },
    info: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
    },
    title: {
      fontSize: 16,
      fontWeight: 500,
    },
    bottom: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    price: {
      fontSize: 15,
      fontWeight: 500,
    },
    cartIcon: {
      cursor: "pointer",
      fontSize: 18,
    },
  };

  return (
    <div style={styles.card}>
      {/* Image placeholder */}
      <div style={styles.imageBox}>
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="black"
          strokeWidth="1.5"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="9" cy="9" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>

      {/* Info */}
      <div style={styles.info}>
        <div style={styles.title}>{title}</div>
        <div style={styles.bottom}>
          <span style={styles.price}>{price}</span>
          <div style={styles.cartIcon}>🛍️</div>
        </div>
      </div>
    </div>
  );
}
