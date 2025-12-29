import React, { useEffect, useState } from "react";
import "../styles/Confidant.css";
import ListenerServices from "../services/ListenerServices";
import CallBookingServices from "../services/CallBookingServices";

export default function Confidant() {
  const [listeners, setListeners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedListener, setSelectedListener] = useState(null);
  const [formData, setFormData] = useState({
    scheduledAt: "",
    contactType: "phone",
    contactValue: "",
    note: "",
  });
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchListeners = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await ListenerServices.getAll();
        setListeners(data || []);
      } catch (err) {
        console.error(err);
        setError("Không tải được danh sách người lắng nghe. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    };

    fetchListeners();
  }, []);

  const handleOpenBooking = (listener) => {
    setSelectedListener(listener);
    setFormData((prev) => ({
      ...prev,
      // mặc định hẹn sau 1 giờ
      scheduledAt:
        prev.scheduledAt ||
        new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16),
      contactValue: prev.contactValue,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    if (!selectedListener) return;

    if (!formData.scheduledAt || !formData.contactType || !formData.contactValue) {
      alert("Vui lòng nhập đầy đủ thời gian và thông tin liên hệ");
      return;
    }

    const payload = {
      listenerId: selectedListener.id,
      scheduledAt: new Date(formData.scheduledAt).toISOString(),
      contactType: formData.contactType,
      contactValue: formData.contactValue,
      note: formData.note || null,
    };

    try {
      setBookingLoading(true);
      await CallBookingServices.createBooking(payload);
      alert("Đặt lịch thành công!");
      setSelectedListener(null);
      setFormData({
        scheduledAt: "",
        contactType: "phone",
        contactValue: "",
        note: "",
      });
    } catch (err) {
      console.error(err);
      const message =
        err?.response?.data?.message ||
        "Đặt lịch thất bại. Vui lòng kiểm tra lại thông tin hoặc thử lại sau.";
      alert(message);
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCloseModal = () => {
    setSelectedListener(null);
  };

  return (
    <div className="confidant-page">
      {/* Top header inside customer layout */}
      <div className="confidant-top">
        <div className="confidant-top-left">
          <h2>Kết nối tâm hồn</h2>
          <p>Đừng giữ trong lòng. Luôn có một người sẵn sàng lắng nghe bạn.</p>
        </div>

        <div className="confidant-top-right">
          <button className="confidant-chip confidant-chip--primary">
            👑 Nâng cấp Pro
          </button>
          <button className="confidant-chip confidant-chip--secondary">
            150.000đ
          </button>
          <button className="confidant-icon-btn" aria-label="Thông báo">
            🔔
          </button>
          <div className="confidant-avatar">
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&auto=format&fit=crop&q=80"
              alt="Người dùng"
            />
          </div>
        </div>
      </div>

      {/* Random connect button */}
      <div className="confidant-random-wrapper">
        <button
          className="confidant-random-btn"
          disabled={!listeners.length}
          onClick={() => {
            if (!listeners.length) return;
            const random =
              listeners[Math.floor(Math.random() * listeners.length)];
            handleOpenBooking(random);
          }}
        >
          Kết nối ngẫu nhiên
        </button>
      </div>

      {/* Error / loading */}
      {loading && <p>Đang tải danh sách người lắng nghe...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* List listeners */}
      <div className="confidant-card-wrapper">
        {listeners && listeners.length > 0 ? (
          listeners.map((listener) => (
            <div className="confidant-card" key={listener.id}>
              <div className="confidant-card-header">
                <div className="confidant-avatar-large">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&auto=format&fit=crop&q=80"
                    alt={listener.fullName || "Người lắng nghe"}
                  />
                </div>
                <span className="confidant-status-dot" />
                <span className="confidant-status-text">Online</span>
              </div>

              <div className="confidant-card-body">
                <h3 className="confidant-name">
                  {listener.fullName || "Người lắng nghe ẩn danh"}
                </h3>
                <p className="confidant-specialty">
                  {listener.description || "Luôn sẵn sàng lắng nghe bạn"}
                </p>

                <div className="confidant-rating-row">
                  <span className="confidant-star">★</span>
                  <span className="confidant-rating-number">
                    {listener.rate || "5.0"}
                  </span>
                  <span className="confidant-rating-count">
                    ({listener.price ? `${listener.price}đ/phiên` : "Miễn phí"})
                  </span>
                </div>

                <p className="confidant-price">
                  Liên hệ:{" "}
                  {listener.phone ||
                    listener.zalo ||
                    listener.googleMeetLink ||
                    "Sẽ cung cấp sau khi đặt lịch"}
                </p>
              </div>

              <div className="confidant-card-footer">
                <button
                  className="confidant-call-btn"
                  onClick={() => handleOpenBooking(listener)}
                >
                  Đặt lịch
                </button>
              </div>
            </div>
          ))
        ) : (
          !loading && <p>Hiện chưa có người lắng nghe nào khả dụng.</p>
        )}
      </div>

      {/* Booking modal (đơn giản) */}
      {selectedListener && (
        <div className="confidant-modal-backdrop">
          <div className="confidant-modal">
            <h3>
              Đặt lịch với{" "}
              {selectedListener.fullName || `Listener #${selectedListener.id}`}
            </h3>
            <form onSubmit={handleSubmitBooking} className="confidant-form">
              <label>
                Thời gian hẹn
                <input
                  type="datetime-local"
                  name="scheduledAt"
                  value={formData.scheduledAt}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Hình thức liên hệ
                <select
                  name="contactType"
                  value={formData.contactType}
                  onChange={handleChange}
                >
                  <option value="phone">Điện thoại</option>
                  <option value="zalo">Zalo</option>
                  <option value="googleMeet">Google Meet</option>
                </select>
              </label>

              <label>
                Thông tin liên hệ của bạn
                <input
                  type="text"
                  name="contactValue"
                  placeholder="Số điện thoại / link / tài khoản..."
                  value={formData.contactValue}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Ghi chú thêm (tuỳ chọn)
                <textarea
                  name="note"
                  value={formData.note}
                  onChange={handleChange}
                  rows={3}
                />
              </label>

              <div className="confidant-form-actions">
                <button
                  type="button"
                  className="confidant-cancel-btn"
                  onClick={handleCloseModal}
                  disabled={bookingLoading}
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="confidant-call-btn"
                  disabled={bookingLoading}
                >
                  {bookingLoading ? "Đang đặt..." : "Xác nhận đặt lịch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
