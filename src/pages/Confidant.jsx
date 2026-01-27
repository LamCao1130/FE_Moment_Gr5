import React, { useState, useEffect } from "react";
import {
  Card,
  Form,
  Select,
  DatePicker,
  TimePicker,
  Button,
  message,
  Tabs,
  Table,
  Tag,
  Space,
  Row,
  Col,
  Empty,
  Spin,
  Input,
  Modal,
} from "antd";
import {
  CalendarOutlined,
  ClockCircleOutlined,
  UserOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  PhoneOutlined,
  StarFilled,
} from "@ant-design/icons";
import apiBooking from "../services/BookingServices.js";
import { jwtDecode } from "jwt-decode";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

// Extend dayjs với UTC và timezone plugins
dayjs.extend(utc);
dayjs.extend(timezone);

const { Option } = Select;
const { TabPane } = Tabs;

export default function Confidant() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [experts, setExperts] = useState([]);
  const [services, setServices] = useState([]);
  const [allExpertServices, setAllExpertServices] = useState({}); // Lưu services của tất cả experts
  const [availableSlots, setAvailableSlots] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [upcomingBookings, setUpcomingBookings] = useState([]);
  const [expertBookings, setExpertBookings] = useState([]);
  const [isExpert, setIsExpert] = useState(false);
  const [expertId, setExpertId] = useState(null);
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [activeTab, setActiveTab] = useState("1");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalExpert, setModalExpert] = useState(null);

  const customerId = React.useMemo(() => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return null;
      const decoded = jwtDecode(token);
      return decoded[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
      ];
    } catch (error) {
      return null;
    }
  }, []);

  // Load danh sách experts và kiểm tra xem user có phải expert không
  useEffect(() => {
    loadExperts();
    checkIfExpert();
  }, []);

  // Load expert bookings khi tab expert được chọn
  useEffect(() => {
    if (activeTab === "3" && isExpert && expertId) {
      loadExpertBookings();
    }
  }, [activeTab, isExpert, expertId]);

  // Load lịch của tôi khi tab thay đổi
  useEffect(() => {
    if (activeTab === "2" && customerId) {
      loadMyBookings();
      loadUpcomingBookings();
    }
  }, [activeTab, customerId]);

  // Load services khi chọn expert
  useEffect(() => {
    if (selectedExpert) {
      // Sử dụng services đã load sẵn hoặc load mới
      if (allExpertServices[selectedExpert]) {
        setServices(allExpertServices[selectedExpert]);
      } else {
        loadExpertServices(selectedExpert);
      }
    } else {
      setServices([]);
    }
  }, [selectedExpert, allExpertServices]);

  // Load available slots khi chọn expert, service và date
  useEffect(() => {
    if (selectedExpert && selectedService && selectedDate) {
      loadAvailableSlots();
    } else {
      setAvailableSlots([]);
    }
  }, [selectedExpert, selectedService, selectedDate]);

  const loadExperts = async () => {
    try {
      setLoading(true);
      const data = await apiBooking.getExperts();
      const activeExperts = data.filter((expert) => expert.isActive);
      setExperts(activeExperts);
      
      // Load services cho tất cả experts
      const servicesMap = {};
      for (const expert of activeExperts) {
        try {
          const expertServices = await apiBooking.getExpertServices(expert.id);
          servicesMap[expert.id] = expertServices;
        } catch (error) {
          console.error(`Error loading services for expert ${expert.id}:`, error);
          servicesMap[expert.id] = [];
        }
      }
      setAllExpertServices(servicesMap);
    } catch (error) {
      message.error("Không thể tải danh sách chuyên gia");
    } finally {
      setLoading(false);
    }
  };

  const loadExpertServices = async (expertId) => {
    try {
      setLoading(true);
      const data = await apiBooking.getExpertServices(expertId);
      setServices(data);
      // Cập nhật vào allExpertServices để cache
      setAllExpertServices(prev => ({
        ...prev,
        [expertId]: data
      }));
    } catch (error) {
      message.error("Không thể tải danh sách dịch vụ");
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableSlots = async () => {
    try {
      setLoading(true);
      const dateStr = selectedDate.format("YYYY-MM-DD");
      const selectedServiceData = services.find((s) => s.id === selectedService);
      const durationMinutes = selectedServiceData?.durationMinutes || 30;
      const data = await apiBooking.getAvailableSlots(selectedExpert, dateStr, durationMinutes);
      setAvailableSlots(data);
    } catch (error) {
      message.error("Không thể tải khung giờ trống");
    } finally {
      setLoading(false);
    }
  };

  const loadMyBookings = async () => {
    if (!customerId) return;
    try {
      setLoading(true);
      const data = await apiBooking.getCustomerBookings(customerId);
      console.log("Loaded bookings:", data);
      setMyBookings(data || []);
    } catch (error) {
      console.error("Error loading bookings:", error);
      message.error("Không thể tải danh sách lịch hẹn");
      setMyBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const loadUpcomingBookings = async () => {
    if (!customerId) return;
    try {
      const data = await apiBooking.getUpcomingBookings(customerId);
      console.log("Loaded upcoming bookings:", data);
      setUpcomingBookings(data || []);
    } catch (error) {
      console.error("Error loading upcoming bookings:", error);
      setUpcomingBookings([]);
    }
  };

  const checkIfExpert = async () => {
    try {
      const data = await apiBooking.checkIsExpert();
      setIsExpert(data.isExpert);
      if (data.isExpert) {
        setExpertId(data.expertId);
      }
    } catch (error) {
      console.error("Error checking expert status:", error);
      setIsExpert(false);
    }
  };

  const loadExpertBookings = async () => {
    try {
      setLoading(true);
      const data = await apiBooking.getMyExpertBookings();
      console.log("Loaded expert bookings:", data);
      setExpertBookings(data || []);
    } catch (error) {
      console.error("Error loading expert bookings:", error);
      message.error("Không thể tải danh sách lịch hẹn của chuyên gia");
      setExpertBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmBooking = async (bookingId) => {
    try {
      setLoading(true);
      await apiBooking.confirmBooking(bookingId);
      message.success("Đã xác nhận lịch hẹn. Link họp đã được tạo.");
      // Reload để lấy meeting link
      await loadExpertBookings();
    } catch (error) {
      message.error("Không thể xác nhận lịch hẹn");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      setLoading(true);
      await apiBooking.cancelBooking(bookingId);
      message.success("Đã hủy lịch hẹn");
      loadExpertBookings();
    } catch (error) {
      message.error("Không thể hủy lịch hẹn");
    } finally {
      setLoading(false);
    }
  };

  const handleExpertChange = (value) => {
    setSelectedExpert(value);
    setSelectedService(null);
    setSelectedDate(null);
    form.setFieldsValue({ serviceId: undefined, date: null, timeSlot: null });
  };

  const handleServiceChange = (value) => {
    setSelectedService(value);
    setSelectedDate(null);
    form.setFieldsValue({ date: null, timeSlot: null });
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    form.setFieldsValue({ timeSlot: null });
  };

  const handleTimeSlotSelect = (timeSlot) => {
    form.setFieldsValue({ timeSlot });
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setModalExpert(null);
    setSelectedExpert(null);
    setSelectedService(null);
    setSelectedDate(null);
    form.resetFields();
  };

  const onFinish = async (values) => {
    if (!customerId) {
      message.error("Vui lòng đăng nhập");
      return;
    }

    try {
      setLoading(true);
      const selectedServiceData = services.find((s) => s.id === values.serviceId);
      if (!selectedServiceData) {
        message.error("Vui lòng chọn dịch vụ");
        return;
      }

      // Tạo startTime từ date và timeSlot (local time)
      // values.date là dayjs object từ DatePicker
      const localStartTime = dayjs(values.date)
        .hour(parseInt(values.timeSlot.split(":")[0]))
        .minute(parseInt(values.timeSlot.split(":")[1]))
        .second(0)
        .millisecond(0);

      const localEndTime = localStartTime.add(selectedServiceData.durationMinutes, "minute");

      // Convert to UTC for backend (backend sẽ lưu UTC)
      // Sử dụng toISOString() sẽ tự động convert sang UTC
      const bookingData = {
        customerId: parseInt(customerId),
        expertId: values.expertId,
        serviceId: values.serviceId,
        startTime: localStartTime.toISOString(),
        endTime: localEndTime.toISOString(),
        notes: values.notes || "",
      };

      console.log("Booking data:", bookingData);
      await apiBooking.createBooking(bookingData);
      message.success("Đặt lịch thành công! Chờ chuyên gia xác nhận.");
      form.resetFields();
      setSelectedExpert(null);
      setSelectedService(null);
      setSelectedDate(null);
      setAvailableSlots([]);
      setIsModalOpen(false);
      setModalExpert(null);
      
      // Reload bookings if on bookings tab
      if (activeTab === "2") {
        loadMyBookings();
        loadUpcomingBookings();
      }
    } catch (error) {
      console.error("Error creating booking:", error);
      console.error("Error response:", error.response?.data);
      message.error(
        error.response?.data?.message || error.message || "Đặt lịch thất bại. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusTag = (status) => {
    const statusConfig = {
      pending: { color: "orange", text: "Chờ xác nhận" },
      confirmed: { color: "green", text: "Đã xác nhận" },
      cancelled: { color: "red", text: "Đã hủy" },
      completed: { color: "blue", text: "Hoàn thành" },
    };
    const config = statusConfig[status] || { color: "default", text: status };
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  const bookingColumns = [
    {
      title: "Chuyên gia",
      dataIndex: "expertName",
      key: "expertName",
    },
    {
      title: "Dịch vụ",
      dataIndex: "serviceName",
      key: "serviceName",
    },
    {
      title: "Thời gian",
      key: "time",
      render: (_, record) => {
        try {
          // Convert UTC từ backend về local time để hiển thị
          // dayjs tự động parse ISO string và convert timezone
          const startTime = dayjs(record.startTime);
          const endTime = dayjs(record.endTime);
          
          if (!startTime.isValid() || !endTime.isValid()) {
            return <span>Invalid date</span>;
          }
          
          return (
            <Space direction="vertical" size="small">
              <div>
                <CalendarOutlined /> {startTime.format("DD/MM/YYYY")}
              </div>
              <div>
                <ClockCircleOutlined /> {startTime.format("HH:mm")} -{" "}
                {endTime.format("HH:mm")}
              </div>
            </Space>
          );
        } catch (error) {
          console.error("Error formatting time:", error, record);
          return <span>-</span>;
        }
      },
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status) => getStatusTag(status),
    },
    {
      title: "Link họp",
      key: "meetingLink",
      render: (_, record) => {
        if (record.status === "confirmed" && record.meetingUrl) {
          return (
            <Button
              type="link"
              href={record.meetingUrl}
              target="_blank"
              style={{ color: "#52c41a", padding: 0 }}
            >
              Tham gia cuộc họp
            </Button>
          );
        }
        return <span>-</span>;
      },
    },
    {
      title: "Ghi chú",
      dataIndex: "notes",
      key: "notes",
      render: (text) => text || "-",
    },
  ];

  // Columns cho expert bookings (có thêm thông tin customer và actions)
  const expertBookingColumns = [
    {
      title: "Khách hàng",
      dataIndex: "customerName",
      key: "customerName",
    },
    {
      title: "Dịch vụ",
      dataIndex: "serviceName",
      key: "serviceName",
    },
    {
      title: "Thời gian",
      key: "time",
      render: (_, record) => {
        try {
          // Convert UTC từ backend về local time để hiển thị
          // dayjs tự động parse ISO string và convert timezone
          const startTime = dayjs(record.startTime);
          const endTime = dayjs(record.endTime);
          
          if (!startTime.isValid() || !endTime.isValid()) {
            return <span>Invalid date</span>;
          }
          
          return (
            <Space direction="vertical" size="small">
              <div>
                <CalendarOutlined /> {startTime.format("DD/MM/YYYY")}
              </div>
              <div>
                <ClockCircleOutlined /> {startTime.format("HH:mm")} -{" "}
                {endTime.format("HH:mm")}
              </div>
            </Space>
          );
        } catch (error) {
          console.error("Error formatting time:", error, record);
          return <span>-</span>;
        }
      },
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status) => getStatusTag(status),
    },
    {
      title: "Link họp",
      key: "meetingLink",
      render: (_, record) => {
        if (record.status === "confirmed" && record.meetingUrl) {
          return (
            <Button
              type="link"
              href={record.meetingUrl}
              target="_blank"
              style={{ color: "#52c41a", padding: 0 }}
            >
              Tham gia cuộc họp
            </Button>
          );
        }
        return <span>-</span>;
      },
    },
    {
      title: "Ghi chú",
      dataIndex: "notes",
      key: "notes",
      render: (text) => text || "-",
    },
    {
      title: "Thao tác",
      key: "actions",
      render: (_, record) => (
        <Space>
          {record.status === "pending" && (
            <>
              <Button
                type="primary"
                icon={<CheckCircleOutlined />}
                onClick={() => handleConfirmBooking(record.id)}
                size="small"
                style={{
                  backgroundColor: "#52c41a",
                  borderColor: "#52c41a",
                }}
              >
                Xác nhận
              </Button>
              <Button
                danger
                icon={<CloseCircleOutlined />}
                onClick={() => handleCancelBooking(record.id)}
                size="small"
              >
                Hủy
              </Button>
            </>
          )}
          {record.status === "confirmed" && (
            <Button
              danger
              icon={<CloseCircleOutlined />}
              onClick={() => handleCancelBooking(record.id)}
              size="small"
            >
              Hủy
            </Button>
          )}
        </Space>
      ),
    },
  ];

  // Generate time slots (8:00 - 18:00, 30 minutes interval)
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 8; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeStr = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
        slots.push(timeStr);
      }
    }
    return slots;
  };

  const allTimeSlots = generateTimeSlots();

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ marginBottom: "24px" }}>
        <UserOutlined /> Người tâm sự - Đặt lịch hẹn
      </h1>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <TabPane tab="Đặt lịch mới" key="1">
          <>
            <div style={{ marginBottom: "32px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "12px", color: "#000" }}>
                Kết nối tâm hồn
              </h2>
              <p style={{ fontSize: "16px", color: "#666", marginBottom: "24px" }}>
                Đừng giữ trong lòng. Luôn có một người sẵn sàng lắng nghe bạn.
              </p>
            </div>

            {/* Danh sách chuyên gia */}
            <Spin spinning={loading}>
              {experts.length === 0 ? (
                <Empty description="Không có chuyên gia nào" />
              ) : (
                <Row gutter={[24, 24]}>
                  {experts.map((expert) => {
                    // Lấy services của expert từ allExpertServices
                    const expertServices = allExpertServices[expert.id] || [];
                    const firstService = expertServices[0];
                    const pricePerMinute = firstService 
                      ? Math.round(firstService.price / firstService.durationMinutes) 
                      : 0;

                return (
                  <Col xs={24} sm={12} md={8} lg={6} key={expert.id}>
                    <Card
                      hoverable
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#fafafa",
                        border: "1px solid #e8e8e8",
                        position: "relative",
                        cursor: "pointer",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                      }}
                      bodyStyle={{
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        flex: 1,
                      }}
                    >
                      {/* Online Status Badge */}
                      <div
                        style={{
                          position: "absolute",
                          top: "16px",
                          right: "16px",
                          backgroundColor: "#52c41a",
                          color: "#fff",
                          padding: "4px 12px",
                          borderRadius: "12px",
                          fontSize: "12px",
                          fontWeight: 500,
                        }}
                      >
                        Online
                      </div>

                      {/* Expert Name */}
                      <div
                        style={{
                          textAlign: "center",
                          marginTop: "8px",
                          marginBottom: "8px",
                        }}
                      >
                        <h3
                          style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            color: "#000",
                            margin: 0,
                          }}
                        >
                          {expert.name}
                        </h3>
                      </div>

                      {/* Specialty */}
                      <div
                        style={{
                          textAlign: "center",
                          fontSize: "14px",
                          color: "#666",
                          marginBottom: "8px",
                        }}
                      >
                        {expert.specialty || "Chuyên gia tâm lý học"}
                      </div>

                      {/* Rating and Calls */}
                      <div
                        style={{
                          textAlign: "center",
                          fontSize: "14px",
                          color: "#666",
                          marginBottom: "8px",
                        }}
                      >
                        <StarFilled style={{ color: "#faad14", marginRight: "4px" }} />
                        4.9 (203 cuộc gọi)
                      </div>

                      {/* Price */}
                      <div
                        style={{
                          textAlign: "center",
                          fontSize: "16px",
                          fontWeight: "bold",
                          color: "#000",
                          marginBottom: "16px",
                        }}
                      >
                        {pricePerMinute > 0
                          ? `${pricePerMinute.toLocaleString("vi-VN")}đ/phút`
                          : "Liên hệ"}
                      </div>

                      {/* Action Button */}
                      <Button
                        type="primary"
                        block
                        style={{
                          backgroundColor: "#52c41a",
                          borderColor: "#52c41a",
                          borderRadius: "8px",
                          height: "40px",
                          fontWeight: 500,
                          marginTop: "auto",
                        }}
                        icon={<PhoneOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalExpert(expert);
                          setSelectedExpert(expert.id);
                          // Load services cho expert này
                          if (allExpertServices[expert.id]) {
                            setServices(allExpertServices[expert.id]);
                          } else {
                            loadExpertServices(expert.id);
                          }
                          form.setFieldsValue({ expertId: expert.id });
                          setIsModalOpen(true);
                        }}
                      >
                        Đặt lịch
                      </Button>
                    </Card>
                  </Col>
                );
                  })}
                </Row>
              )}
            </Spin>
          </>
        </TabPane>

        <TabPane tab="Lịch của tôi" key="2">
          <Spin spinning={loading}>
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <Card title="Lịch sắp đến (7 ngày tới)" style={{ marginBottom: "16px" }}>
                  {upcomingBookings.length > 0 ? (
                    <Table
                      dataSource={upcomingBookings}
                      columns={bookingColumns}
                      rowKey="id"
                      pagination={false}
                      size="small"
                    />
                  ) : (
                    <Empty description="Không có lịch sắp đến" />
                  )}
                </Card>
              </Col>
              <Col span={24}>
                <Card title="Tất cả lịch hẹn">
                  {myBookings.length > 0 ? (
                    <Table
                      dataSource={myBookings}
                      columns={bookingColumns}
                      rowKey="id"
                      pagination={{ pageSize: 10 }}
                    />
                  ) : (
                    <Empty description="Bạn chưa có lịch hẹn nào" />
                  )}
                </Card>
              </Col>
            </Row>
          </Spin>
        </TabPane>

        {isExpert && (
          <TabPane tab="Quản lý lịch hẹn (Chuyên gia)" key="3">
            <Spin spinning={loading}>
              <Card title="Lịch hẹn của tôi (Chuyên gia)">
                {expertBookings.length > 0 ? (
                  <Table
                    dataSource={expertBookings}
                    columns={expertBookingColumns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                  />
                ) : (
                  <Empty description="Bạn chưa có lịch hẹn nào" />
                )}
              </Card>
            </Spin>
          </TabPane>
        )}
      </Tabs>

      {/* Modal đặt lịch */}
      <Modal
        title={
          <div style={{ color: "#fff", fontSize: "20px", fontWeight: "bold" }}>
            Đặt lịch hẹn
          </div>
        }
        open={isModalOpen}
        onCancel={handleModalCancel}
        footer={null}
        width={600}
        style={{
          top: 50,
        }}
        styles={{
          content: {
            backgroundColor: "#f6ffed",
            borderRadius: "12px",
          },
          header: {
            backgroundColor: "#52c41a",
            borderRadius: "12px 12px 0 0",
            padding: "16px 24px",
            borderBottom: "none",
          },
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          style={{ marginTop: "24px" }}
        >
          <Form.Item
            label={
              <span style={{ color: "#1890ff", fontWeight: 500 }}>
                Chuyên gia đã chọn
              </span>
            }
            name="expertId"
            rules={[{ required: true, message: "Vui lòng chọn chuyên gia" }]}
          >
            <Input
              value={modalExpert ? `${modalExpert.name}${modalExpert.specialty ? ` - ${modalExpert.specialty}` : ""}` : ""}
              disabled
              style={{
                backgroundColor: "#fff",
                color: "#000",
                cursor: "not-allowed",
              }}
            />
          </Form.Item>

          <Form.Item
            label={
              <span style={{ color: "#52c41a", fontWeight: 500 }}>
                Chọn dịch vụ
              </span>
            }
            name="serviceId"
            rules={[{ required: true, message: "Vui lòng chọn dịch vụ" }]}
          >
            <Select
              placeholder="Chọn dịch vụ"
              onChange={handleServiceChange}
              disabled={!selectedExpert}
              style={{ width: "100%" }}
            >
              {services.map((service) => (
                <Option key={service.id} value={service.id}>
                  {service.name} - {service.durationMinutes} phút -{" "}
                  {service.price.toLocaleString("vi-VN")} VNĐ
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label={
              <span style={{ color: "#52c41a", fontWeight: 500 }}>
                Chọn ngày
              </span>
            }
            name="date"
            rules={[{ required: true, message: "Vui lòng chọn ngày" }]}
          >
            <DatePicker
              style={{ width: "100%" }}
              format="DD/MM/YYYY"
              disabledDate={(current) => current && current < dayjs().startOf("day")}
              onChange={handleDateChange}
              disabled={!selectedService}
            />
          </Form.Item>

          <Form.Item
            label={
              <span style={{ color: "#52c41a", fontWeight: 500 }}>
                Chọn khung giờ
              </span>
            }
            name="timeSlot"
            rules={[{ required: true, message: "Vui lòng chọn khung giờ" }]}
          >
            <Select
              placeholder="Chọn khung giờ"
              disabled={!selectedDate || !selectedService}
              onChange={handleTimeSlotSelect}
              style={{ width: "100%" }}
            >
              {availableSlots.length > 0 ? (
                availableSlots.map((slot) => (
                  <Option key={slot} value={slot}>
                    {slot}
                  </Option>
                ))
              ) : selectedDate ? (
                allTimeSlots.map((slot) => (
                  <Option key={slot} value={slot}>
                    {slot}
                  </Option>
                ))
              ) : null}
            </Select>
          </Form.Item>

          <Form.Item
            label={
              <span style={{ color: "#52c41a", fontWeight: 500 }}>
                Ghi chú
              </span>
            }
            name="notes"
          >
            <Input.TextArea
              rows={3}
              placeholder="Thêm ghi chú (tùy chọn)"
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, marginTop: "24px" }}>
            <Space style={{ width: "100%", justifyContent: "flex-end" }}>
              <Button onClick={handleModalCancel}>
                Hủy
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                style={{
                  backgroundColor: "#52c41a",
                  borderColor: "#52c41a",
                }}
              >
                Xác nhận đặt lịch
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
