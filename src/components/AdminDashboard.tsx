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
  MenuFoldOutlined,
  BankOutlined,
  CodeOutlined
} from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import UserDropdown from './UserDropdown';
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
      message.success('Déconnecté avec succès');
      navigate('/');
    } catch (error) {
      message.error('Échec de la déconnexion');
      console.error('Logout error:', error);
    }
  };

  const menuItems = [
    {
      key: '/admin',
      icon: <HomeOutlined />,
      label: <Link to="/admin">Tableau de bord</Link>,
    },
    {
      key: '/admin/landing',
      icon: <HomeOutlined />,
      label: <Link to="/admin/landing">Page d'accueil</Link>,
    },
    {
      key: '/admin/about',
      icon: <UserOutlined />,
      label: <Link to="/admin/about">À propos</Link>,
    },
    {
      key: '/admin/education',
      icon: <BankOutlined />,
      label: <Link to="/admin/education-experience">Éducation</Link>,
    },
    {
      key: '/admin/experience',
      icon: <CodeOutlined />,
      label: <Link to="/admin/education-experience">Expérience</Link>,
    },
    {
      key: '/admin/projects',
      icon: <FolderOutlined />,
      label: <Link to="/admin/projects">Projets</Link>,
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
        className="admin-sider custom-sider"
      >
        <div className="logo custom-logo">
          {collapsed ? 'MP' : 'MyPortfolio'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          inlineIndent={16}
          className="admin-menu custom-menu"
        />
      </Sider>
      <Layout>
        <Header className="admin-header custom-header">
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
          <div className="header-actions custom-header-actions">
            <div className="admin-user-dropdown">
              <UserDropdown />
            </div>
          </div>
        </Header>
        <Content
          className="admin-content custom-content"
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminDashboard;