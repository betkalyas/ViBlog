import React, { useContext, useState } from 'react';
import { Form, Input, Button, Card, message, Row, Col } from 'antd';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const LandingAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('LandingAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent } = adminContext;
  const landingContent = content.landing;

  React.useEffect(() => {
    form.setFieldsValue(landingContent);
  }, [landingContent, form]);

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        landing: values
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Landing content saved successfully');
    } catch (error) {
      message.error('Failed to save landing content');
      console.error('Save error:', error);
    }
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Landing Section</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={landingContent}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true, message: 'Please input the title!' }]}
              >
                <Input placeholder="Welcome to My Portfolio" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="subtitle"
                label="Subtitle"
                rules={[{ required: true, message: 'Please input the subtitle!' }]}
              >
                <Input.TextArea 
                  placeholder="I'm a passionate developer creating beautiful and functional applications"
                  rows={3}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="primaryButtonText"
                label="Primary Button Text"
                rules={[{ required: true, message: 'Please input the primary button text!' }]}
              >
                <Input placeholder="View My Work" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="secondaryButtonText"
                label="Secondary Button Text"
                rules={[{ required: true, message: 'Please input the secondary button text!' }]}
              >
                <Input placeholder="Contact Me" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default LandingAdmin;