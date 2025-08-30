import React, { useContext } from 'react';
import { Layout, Menu, Button } from 'antd';
import { 
  HomeOutlined, 
  UserOutlined, 
  FolderOpenOutlined, 
  FileTextOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  ReadOutlined,
  RocketOutlined,
  ToolOutlined,
  DownSquareOutlined,
  TeamOutlined,
  MailOutlined
} from '@ant-design/icons';
import { AdminContext } from '../../contexts/AdminContext';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import UserDropdown from '../UserDropdown';
import './AdminDashboard.css';

const { Header, Sider, Content } = Layout;

const AdminDashboard: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = React.useState(false);

  if (!adminContext) {
    throw new Error('AdminDashboard must be used within an AdminProvider');
  }

  const menuItems = [
    {
      key: '/admin',
      icon: <HomeOutlined />,
      label: 'Tableau de bord',
    },
    {
      key: '/admin/landing',
      icon: <RocketOutlined />,
      label: 'Page d\'accueil',
    },
    {
      key: '/admin/about',
      icon: <UserOutlined />,
      label: 'À propos',
    },
    {
      key: '/admin/education',
      icon: <ReadOutlined />,
      label: 'Éducation',
    },
    {
      key: '/admin/experience',
      icon: <ToolOutlined />,
      label: 'Expérience',
    },
    {
      key: '/admin/projects',
      icon: <FolderOpenOutlined />,
      label: 'Projets',
    },
    {
      key: '/admin/blog',
      icon: <FileTextOutlined />,
      label: 'Blog',
    },
    {
      key: '/admin/footer',
      icon: <DownSquareOutlined />,
      label: 'Pied de page',
    },
    {
      key: '/admin/users',
      icon: <TeamOutlined />,
      label: 'Utilisateurs',
    },
    {
      key: '/admin/newsletter',
      icon: <MailOutlined />,
      label: 'Newsletter',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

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
          {collapsed ? 'VB' : 'ViBlog'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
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