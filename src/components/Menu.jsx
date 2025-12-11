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
            onClick={(e) => navigate(e.key)}
          >
            <div
              className="menu__header"
              style={{ textAlign: "center", margin: "60px 30px" }}
            >
              <h1>TheMoment</h1>
            </div>

            {/* Các item */}
            <Menu.Item key="/customer" icon={<HomeOutlined />}>
              Tổng quan
            </Menu.Item>

            <Menu.Item key="/customer/testFeeling" icon={<FundOutlined />}>
              Test cảm xúc
            </Menu.Item>

            <Menu.Item key="/customer/diary" icon={<SnippetsFilled />}>
              Nhật ký
            </Menu.Item>

            <Menu.Item key="/customer/chat" icon={<CommentOutlined />}>
              Trò chuyện
            </Menu.Item>

            <Menu.Item key="/customer/confidant" icon={<TeamOutlined />}>
              Người tâm sự
            </Menu.Item>
          </Menu>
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
