import React, { useContext, useState } from 'react';
import { Card, Avatar, Typography, Button, Form, Input, message, Space, Tag } from 'antd';
import { UserOutlined, MailOutlined, CalendarOutlined, IdcardOutlined } from '@ant-design/icons';
import { AdminContext } from "../../contexts/AdminContext";
import './UserProfile.css';

const { Title, Text } = Typography;

const UserProfile: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [isEditing, setIsEditing] = useState(false);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('UserProfile must be used within an AdminProvider');
  }

  const { user, userProfile, updateUserProfile } = adminContext;

  if (!user || !userProfile) {
    return (
      <div className="user-profile-container">
        <Text>No user profile available</Text>
      </div>
    );
  }

  const handleEdit = () => {
    form.setFieldsValue({
      displayName: userProfile.displayName || '',
    });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    form.resetFields();
  };

  const handleSubmit = async (values: { displayName: string }) => {
    try {
      await updateUserProfile({
        displayName: values.displayName || null
      });
      message.success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      message.error('Failed to update profile');
      console.error('Profile update error:', error);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'red';
      case 'editor': return 'blue';
      case 'user': return 'green';
      case 'anonymous': return 'gray';
      default: return 'default';
    }
  };

  // Format dates properly
  const formatDate = (date: Date | { toDate: () => Date }) => {
    // If it's a Firestore timestamp object with toDate() method
    if (date && typeof date === 'object' && 'toDate' in date) {
      return date.toDate().toLocaleDateString();
    }
    // If it's already a JavaScript Date object
    if (date instanceof Date) {
      return date.toLocaleDateString();
    }
    // Fallback
    return 'Unknown date';
  };

  return (
    <div className="user-profile-container">
      <Card className="user-profile-card">
        <div className="profile-header">
          <Avatar 
            size={80} 
            src={userProfile.photoURL} 
            icon={<UserOutlined />} 
            className="profile-avatar"
          />
          <div className="profile-info">
            <Title level={3} className="profile-name">
              {userProfile.displayName || 'Anonymous User'}
            </Title>
            <Space className="profile-details">
              <Text className="profile-email">
                <MailOutlined /> {userProfile.email || 'No email provided'}
              </Text>
              <Text className="profile-role">
                <IdcardOutlined /> Role: <Tag color={getRoleColor(userProfile.role)}>{userProfile.role}</Tag>
              </Text>
              <Text className="profile-created">
                <CalendarOutlined /> Member since: {formatDate(userProfile.createdAt)}
              </Text>
              <Text className="profile-last-login">
                <CalendarOutlined /> Last login: {formatDate(userProfile.lastLoginAt)}
              </Text>
            </Space>
          </div>
        </div>

        {isEditing ? (
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            className="profile-form"
          >
            <Form.Item
              name="displayName"
              label="Display Name"
              rules={[{ required: true, message: 'Please input your display name!' }]}
            >
              <Input placeholder="Enter your display name" />
            </Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Save Changes
              </Button>
              <Button onClick={handleCancel}>
                Cancel
              </Button>
            </Space>
          </Form>
        ) : (
          <Button type="primary" onClick={handleEdit}>
            Edit Profile
          </Button>
        )}
      </Card>
    </div>
  );
};

export default UserProfile;