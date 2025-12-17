import { useState } from "react";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";
import { Link, Outlet } from "react-router-dom";
import layoutData from "./layout-data";

const { Header, Sider, Content } = Layout;

export const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const items = layoutData.map(({ icon: Icon, path, title }, index) => ({
    key: index + 1,
    icon: (
      <Link to={path} className="flex items-center justify-center">
        <Icon />
      </Link>
    ),
    label: (
      <Link className={collapsed ? "hidden" : "block"} to={path}>
        {title}
      </Link>
    ),
  }));

  return (
    <Layout>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical  h-[50px]" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={items}
        />
      </Sider>
      <Layout>
        <Header>
          <Button
            className="text-white w-16 h-16"
            type="text"
            icon={
              collapsed ? (
                <MenuUnfoldOutlined
                  style={{
                    color: "#ffff",
                  }}
                />
              ) : (
                <MenuFoldOutlined
                  style={{
                    color: "#ffff",
                  }}
                />
              )
            }
            onClick={() => setCollapsed(!collapsed)}
          />
        </Header>
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <div className="h-[calc(100vh_-_130px)] overflow-y-scroll">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};
