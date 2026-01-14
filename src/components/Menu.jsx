import React from "react";
import {
  CommentOutlined,
  FundOutlined,
  HomeOutlined,
  SnippetsFilled,
  TeamOutlined,
} from "@ant-design/icons";
import { Menu } from "antd";
import "../styles/menu.css";
import { Outlet, useNavigate } from "react-router-dom";
import { Layout } from "antd";

const { Sider, Content } = Layout;

const items = [
  // Header
  {
    key: "/",
    style: {
      paddingBottom: "50px",
      paddingTop: "40px",
    },
    label: (
      <div style={{ textAlign: "center" }}>
        <h1 style={{ margin: 0, color: "black", fontWeight: "700" }}>
          TheMoment
        </h1>
      </div>
    ),
  },

  // Menu items
  {
    key: "/customer",
    icon: <HomeOutlined />,
    label: "Tổng quan",
  },
  {
    key: "/customer/testFeeling",
    icon: <FundOutlined />,
    label: "Test cảm xúc",
  },
  {
    key: "/customer/diary",
    icon: <SnippetsFilled />,
    label: "Nhật ký",
  },
  {
    key: "/customer/chat",
    icon: <CommentOutlined />,
    label: "Trò chuyện",
  },
  {
    key: "/customer/confidant",
    icon: <TeamOutlined />,
    label: "Người tâm sự",
  },
  {
    key: "/customer/bookings",
    icon: <SnippetsFilled />,
    label: "Lịch hẹn",
  },
];
const MenuComponent = () => {
  const navigate = useNavigate();

  return (
    <>
      <Layout>
        <Sider width={"20%"}>
          <Menu
            mode="inline"
            style={{ width: "20%" }}
            className="menu__component"
            items={items}
            onClick={(e) => navigate(e.key)}
          />
        </Sider>
        <Layout>
          <Content style={{ padding: 24 }}>
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </>
  );
};

export default MenuComponent;
