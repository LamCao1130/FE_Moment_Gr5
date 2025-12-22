import { Button, Modal } from "antd";
import React, { useState } from "react";

export default function QuestionComponent({ title }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      <h2>{title}</h2>{" "}
      <Button type="primary" onClick={showModal}>
        Xem kết quả
      </Button>
      <Modal
        title={title}
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <p>Điểm của bạn : 3.6</p>
        <p>Tình trạng: Bình thường</p>
      </Modal>
    </div>
  );
}
