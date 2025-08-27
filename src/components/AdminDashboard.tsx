import React, { useContext } from 'react';
import { Layout, Menu, Button, message } from 'antd';
import { 
  HomeOutlined, 
  UserOutlined, 
  ReadOutlined, 
  FolderOutlined, 
  FileTextOutlined,
  LogoutOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined
} from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const { Header, Sider, Content } = Layout;

const AdminDashboard: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = React.useState(false);

  if (!adminContext) {
    throw new Error('AdminDashboard must be used within an AdminProvider');
  }

  const { logout } = adminContext;

  const handleLogout = async () => {
    try {
      await logout();
      message.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      message.error('Failed to logout');
      console.error('Logout error:', error);
    }
  };

  const menuItems = [
    {
      key: '/admin',
      icon: <HomeOutlined />,
      label: <Link to="/admin">Dashboard</Link>,
    },
    {
      key: '/admin/landing',
      icon: <HomeOutlined />,
      label: <Link to="/admin/landing">Landing</Link>,
    },
    {
      key: '/admin/about',
      icon: <UserOutlined />,
      label: <Link to="/admin/about">About</Link>,
    },
    {
      key: '/admin/education-experience',
      icon: <ReadOutlined />,
      label: <Link to="/admin/education-experience">Education & Experience</Link>,
    },
    {
      key: '/admin/projects',
      icon: <FolderOutlined />,
      label: <Link to="/admin/projects">Projects</Link>,
    },
    {
      key: '/admin/blog',
      icon: <FileTextOutlined />,
      label: <Link to="/admin/blog">Blog</Link>,
    },
  ];

  return (
    <Layout className="admin-dashboard">
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        width={250}
        collapsedWidth={80}
        className="admin-sider"
      >
        <div className="logo">
          {collapsed ? 'MP' : 'MyPortfolio'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          inlineIndent={16}
          className="admin-menu"
          style={{ marginTop: 0, paddingTop: 0 }}
        />
      </Sider>
      <Layout>
        <Header className="admin-header">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
          <div className="header-actions">
            <Button 
              type="primary" 
              icon={<LogoutOutlined />} 
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </Header>
        <Content
          className="admin-content"
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminDashboard;