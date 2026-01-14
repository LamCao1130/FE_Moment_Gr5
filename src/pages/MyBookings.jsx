import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import CallBookingServices from "../services/CallBookingServices";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [role, setRole] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      setError("Bạn chưa đăng nhập.");
      return;
    }
    const decodedToken = jwtDecode(token);
    const r =
      decodedToken[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ];
    setRole(r);

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        let data = [];
        if (r === "customer") {
          data = await CallBookingServices.getMyBookings();
        } else if (r === "listener") {
          data = await CallBookingServices.getMyListenerBookings();
        } else {
          setError("Bạn không có quyền xem lịch hẹn.");
          return;
        }
        setBookings(data || []);
      } catch (err) {
        console.error(err);
        const msg =
          err?.response?.data?.message ||
          "Không tải được danh sách lịch hẹn. Vui lòng thử lại.";
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderTitle = () => {
    if (role === "customer") return "Lịch hẹn của tôi";
    if (role === "listener") return "Khách hàng đã hẹn tôi";
    return "Lịch hẹn";
  };

  const handleAccept = async (id) => {
    try {
      setUpdatingId(id);
      const updated = await CallBookingServices.updateStatus(id, "accepted");
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: updated.status } : b))
      );
    } catch (err) {
      console.error(err);
      alert(
        err?.response?.data?.message ||
          "Không thể cập nhật trạng thái. Vui lòng thử lại."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>{renderTitle()}</h2>
      {loading && <p>Đang tải...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && bookings.length === 0 && (
        <p>Chưa có lịch hẹn nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 14,
          }}
        >
          <thead>
            <tr>
              <th style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}>
                #
              </th>
              <th style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}>
                Thời gian
              </th>
              <th style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}>
                Chuyên gia
              </th>
              {role === "listener" && (
                <th
                  style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}
                >
                  Khách hàng
                </th>
              )}
              <th style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}>
                Hình thức
              </th>
              <th style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}>
                Thông tin liên hệ
              </th>
              <th style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}>
                Ghi chú
              </th>
              <th style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}>
                Trạng thái
              </th>
              {role === "listener" && (
                <th
                  style={{ borderBottom: "1px solid #e5e7eb", padding: 8 }}
                >
                  Thao tác
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={b.id}>
                <td
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    padding: 8,
                    textAlign: "center",
                  }}
                >
                  {index + 1}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    padding: 8,
                  }}
                >
                  {new Date(b.scheduledAt).toLocaleString()}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    padding: 8,
                  }}
                >
                  {b.listenerName || `Listener #${b.listenerId}`}
                </td>
                {role === "listener" && (
                  <td
                    style={{
                      borderBottom: "1px solid #f3f4f6",
                      padding: 8,
                    }}
                  >
                    <div>{b.customerName || `Customer #${b.customerId}`}</div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>
                      {b.customerEmail}
                      {b.customerPhone ? ` • ${b.customerPhone}` : ""}
                    </div>
                  </td>
                )}
                <td
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    padding: 8,
                    textTransform: "capitalize",
                  }}
                >
                  {b.contactType}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    padding: 8,
                  }}
                >
                  {b.contactValue}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    padding: 8,
                  }}
                >
                  {b.note || "-"}
                </td>
                <td
                  style={{
                    borderBottom: "1px solid #f3f4f6",
                    padding: 8,
                    textTransform: "capitalize",
                  }}
                >
                  {b.status}
                </td>
                {role === "listener" && (
                  <td
                    style={{
                      borderBottom: "1px solid #f3f4f6",
                      padding: 8,
                    }}
                  >
                    {b.status === "pending" ? (
                      <button
                        onClick={() => handleAccept(b.id)}
                        disabled={updatingId === b.id}
                        style={{
                          padding: "4px 10px",
                          borderRadius: 999,
                          border: "none",
                          backgroundColor: "#22c55e",
                          color: "white",
                          fontSize: 12,
                          cursor: "pointer",
                        }}
                      >
                        {updatingId === b.id ? "Đang chấp nhận..." : "Chấp nhận"}
                      </button>
                    ) : (
                      <span style={{ fontSize: 12, color: "#6b7280" }}>
                        Đã xử lý
                      </span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

