import React, { useContext } from 'react';
import { Dropdown, Button, Avatar, message } from 'antd';
import { UserOutlined, LogoutOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './UserDropdown.css';

const UserDropdown: React.FC = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('UserDropdown must be used within an AdminProvider');
  }

  const { user, isAdmin, isEditor, loginWithGoogle, logout, enablePreview, disablePreview, isPreviewMode } = adminContext;

  const handleMenuClick = (e: { key: string }) => {
    switch (e.key) {
      case 'login':
        loginWithGoogle();
        break;
      case 'logout':
        logout();
        message.success('You have been logged out successfully');
        break;
      case 'enablePreview':
        // In a real implementation, you would pass the actual content
        enablePreview(adminContext.content);
        message.success('Preview mode enabled');
        break;
      case 'disablePreview':
        disablePreview();
        message.success('Preview mode disabled');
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
              <div className="user-name">{user.displayName || user.email}</div>
              <div className="user-role">
                {isAdmin ? 'Administrator' : isEditor ? 'Editor' : 'User'}
              </div>
            </div>
          ),
          disabled: true
        },
        ...(isEditor || isAdmin
          ? [
              {
                key: isPreviewMode ? 'disablePreview' : 'enablePreview',
                icon: isPreviewMode ? <EyeOutlined /> : <EditOutlined />,
                label: isPreviewMode ? 'View Published' : 'Edit Content'
              }
            ]
          : []),
        {
          key: 'logout',
          icon: <LogoutOutlined />,
          label: 'Logout'
        }
      ]
    : [
        {
          key: 'login',
          icon: <UserOutlined />,
          label: 'Login with Google'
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