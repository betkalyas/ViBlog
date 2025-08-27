import React, { useContext, useEffect } from 'react';
import { Dropdown, Button, Avatar, message } from 'antd';
import { UserOutlined, LogoutOutlined, GoogleOutlined, ProfileOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { AdminContext } from '../contexts/AdminContext';
import './UserDropdown.css';

const UserDropdown: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const navigate = useNavigate();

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
      default:
        break;
    }
  };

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
                key: 'admin',
                icon: <ProfileOutlined />,
                label: 'Admin Dashboard'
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