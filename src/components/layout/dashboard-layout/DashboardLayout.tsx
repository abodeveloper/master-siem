import { ConfigProvider, Layout, theme } from 'antd';
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import HeaderSide from './components/HeaderSide';
import Sidebar from './components/Sidebar';

const { Content, Footer } = Layout;

const DashboardLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState<boolean>(false);

  const {
    token: { colorBgContainer, borderRadiusLG, colorPrimary }
  } = theme.useToken();

  return (
    <ConfigProvider theme={{}}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sidebar collapsed={collapsed} />
        <Layout
          style={{
            margin: 0,
            marginLeft: !collapsed ? 250 : 80,
            transition: '0.2s all linear',
            position: 'relative'
          }}>
          <HeaderSide collapsed={collapsed} setCollapsed={setCollapsed} />
          <Content
            style={{
              padding: 24,
              minHeight: 280
            }}>
            <Outlet />
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            Sector SIEM - Developed by ООО «SECTOR», Узбекистан V 1.5.3 ©{new Date().getFullYear()}
          </Footer>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default DashboardLayout;
