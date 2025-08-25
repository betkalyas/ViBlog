import React, { useContext } from 'react';
import { Button, Space, Switch, Popconfirm, message } from 'antd';
import { AdminContext } from '../contexts/AdminContext';
import './AdminToolbar.css';

const AdminToolbar: React.FC = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('AdminToolbar must be used within an AdminProvider');
  }

  const { 
    isAdmin, 
    isPreviewMode, 
    logout, 
    enablePreview, 
    disablePreview, 
    publishContent,
    content
  } = adminContext;

  if (!isAdmin) {
    return null;
  }

  const handlePreviewToggle = (checked: boolean) => {
    if (checked) {
      enablePreview(content);
      message.info('Preview mode enabled');
    } else {
      disablePreview();
      message.info('Preview mode disabled');
    }
  };

  const handlePublish = async () => {
    try {
      await publishContent();
      message.success('Content published successfully!');
    } catch (error) {
      message.error('Failed to publish content');
      console.error('Publish error:', error);
    }
  };

  return (
    <div className="admin-toolbar">
      <Space size="middle">
        <span>Admin Mode</span>
        <Switch 
          checked={isPreviewMode} 
          onChange={handlePreviewToggle} 
          checkedChildren="Preview" 
          unCheckedChildren="Edit" 
        />
        {isPreviewMode && (
          <Popconfirm
            title="Are you sure you want to publish these changes?"
            onConfirm={handlePublish}
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary">Publish</Button>
          </Popconfirm>
        )}
        <Button onClick={logout}>Logout</Button>
      </Space>
    </div>
  );
};

export default AdminToolbar;