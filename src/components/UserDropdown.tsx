import React, { useContext, useEffect } from 'react';
import { Dropdown, Button, Avatar, message } from 'antd';
import { UserOutlined, LogoutOutlined, GoogleOutlined, ProfileOutlined, DashboardOutlined, HomeOutlined, FolderOutlined, FileTextOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { AdminContext } from '../contexts/AdminContext';
import './UserDropdown.css';

const UserDropdown: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const navigate = useNavigate();
  const location = useLocation();

  if (!adminContext) {
    throw new Error('UserDropdown must be used within an AdminProvider');
  }

  const { user, isAdmin, isAnonymous, loginWithGoogle, loginAnonymously, logout } = adminContext;

  // Automatically sign in anonymous users
  useEffect(() => {
    if (!user) {
      loginAnonymously();
    }
  }, [user, loginAnonymously]);

  const handleMenuClick = (e: { key: string }) => {
    switch (e.key) {
      case 'login':
        loginWithGoogle();
        break;
      case 'logout':
        logout();
        // After logout, sign in anonymously again
        setTimeout(() => {
          loginAnonymously();
        }, 100);
        message.success('You have been logged out successfully');
        break;
      case 'profile':
        // Navigate to profile page
        navigate('/profile');
        break;
      case 'admin':
        // Navigate to admin dashboard
        navigate('/admin');
        break;
      case 'public-view':
        // Navigate to home page
        navigate('/');
        break;
      default:
        break;
    }
  };

  // Check if we're in the admin area
  const isAdminArea = location.pathname.startsWith('/admin');

  const menuItems = user
    ? [
        {
          key: 'user-info',
          label: (
            <div className="user-info">
              <div className="user-name">
                {isAnonymous ? 'Guest User' : user.displayName || user.email}
              </div>
              <div className="user-role">
                {isAnonymous ? 'Anonymous User' : 
                 isAdmin ? 'Administrator' : 'Registered User'}
              </div>
            </div>
          ),
          disabled: true
        },
        {
          key: 'profile',
          icon: <ProfileOutlined />,
          label: 'Profile'
        },
        ...(isAdmin
          ? [
              {
                key: 'admin-submenu',
                icon: <DashboardOutlined />,
                label: 'Admin',
                children: [
                  {
                    key: 'admin-dashboard',
                    icon: <DashboardOutlined />,
                    label: 'Dashboard',
                    onClick: () => navigate('/admin')
                  },
                  {
                    key: 'admin-landing',
                    icon: <HomeOutlined />,
                    label: 'Landing',
                    onClick: () => navigate('/admin/landing')
                  },
                  {
                    key: 'admin-about',
                    icon: <UserOutlined />,
                    label: 'About',
                    onClick: () => navigate('/admin/about')
                  },
                  {
                    key: 'admin-education-experience',
                    icon: <ProfileOutlined />,
                    label: 'Education & Experience',
                    onClick: () => navigate('/admin/education-experience')
                  },
                  {
                    key: 'admin-projects',
                    icon: <FolderOutlined />,
                    label: 'Projects',
                    onClick: () => navigate('/admin/projects')
                  },
                  {
                    key: 'admin-blog',
                    icon: <FileTextOutlined />,
                    label: 'Blog',
                    onClick: () => navigate('/admin/blog')
                  }
                ]
              }
            ]
          : []),
        ...(isAdminArea
          ? [
              {
                key: 'public-view',
                icon: <HomeOutlined />,
                label: 'Public View'
              }
            ]
          : []),
        {
          key: isAnonymous ? 'login' : 'logout',
          icon: isAnonymous ? <GoogleOutlined /> : <LogoutOutlined />,
          label: isAnonymous ? 'Sign in with Google' : 'Logout'
        }
      ]
    : [
        {
          key: 'loading',
          label: 'Loading...',
          disabled: true
        }
      ];

  return (
    <Dropdown
      menu={{
        items: menuItems,
        onClick: handleMenuClick
      }}
      trigger={['click']}
    >
      <Button className="user-dropdown-button" type="text">
        {user ? (
          <Avatar src={user.photoURL} icon={<UserOutlined />} />
        ) : (
          <Avatar icon={<UserOutlined />} />
        )}
      </Button>
    </Dropdown>
  );
};

export default UserDropdown;