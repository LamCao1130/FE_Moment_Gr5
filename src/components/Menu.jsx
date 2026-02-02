import React, { useEffect, useState } from "react";
import {
  CommentOutlined,
  FundOutlined,
  HomeOutlined,
  SnippetsFilled,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Menu } from "antd";
import "../styles/menu.css";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Layout } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { Dropdown, Space, Image } from "antd";
import userAva from '../img/User-icon-Graphics-70077892-1.jpg';
import UserServices from "../services/UserServices.js";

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
    key: "/customer/question",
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
];
const MenuComponent = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const itemsUser = [
    {
      key: "profile",
      label: "Profile",
      onClick: () => navigate("/customer/profile"),
    },
    {
      key: "setting",
      label: "Cài đặt",
      onClick: () => navigate("/customer/setting"),
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      label: "Đăng xuất",
      onClick: async () => {
          try {
              const refreshToken = localStorage.getItem("refreshToken");
              await UserServices.logOut(refreshToken);
          } catch (error) {
              console.log(error);
          } finally {
              localStorage.clear();
              navigate("/login");
          }
      }
    },
  ];

  const [userImg, setUserImg] = useState(null);

  useEffect(() => {
    let callImg = async () => {};
    callImg();
  }, []);

  return (
    <>
      <Layout>
        <Sider width={"20%"}>
          <Menu
            selectedKeys={[location.pathname]}
            mode="inline"
            style={{ width: "20%" }}
            className="menu__component"
            items={items}
            onClick={(e) => navigate(e.key)}
          />
        </Sider>
        <Layout>
          <Content style={{ padding: 24 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: 16,
                position: "fixed",
                right: "40px",
                top: "20px",
                zIndex: 1,
              }}
            >
              <Dropdown menu={{ items: itemsUser }} trigger={["click"]}>
                <span style={{ cursor: "pointer" }}>
                  <Space>
                    <div
                      style={{
                        width: "40px",
                        borderRadius: "100%",
                        overflow: "hidden",
                      }}
                    >
                      {userImg === null ? (
                        <img
                          style={{
                            overflow: "hidden",
                          }}
                          width={"100%"}
                          alt="basic"
                          src={userAva}
                          // src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                          preview={{ open: false }}
                        />
                      ) : (
                        <img
                          alt="basic"
                          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                          preview={{ open: false }}
                        />
                      )}
                    </div>
                    <DownOutlined />
                  </Space>
                </span>
              </Dropdown>
            </div>
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </>
  );
};

export default MenuComponent;
