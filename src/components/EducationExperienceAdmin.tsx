import React, { useContext } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Space, Select } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const { Option } = Select;

const EducationExperienceAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('EducationExperienceAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent, addEducationExperienceItem, removeEducationExperienceItem } = adminContext;
  const educationContent = content.educationExperience;

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        educationExperience: values.educationExperience
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Education & Experience content saved successfully');
    } catch (error) {
      message.error('Failed to save education & experience content');
      console.error('Save error:', error);
    }
  };

  const handleAddItem = () => {
    const newItem = {
      id: Date.now().toString(),
      title: 'New Item',
      subtitle: 'Subtitle',
      date: 'YYYY - Present',
      description: 'Description',
      icon: 'BankOutlined'
    };
    addEducationExperienceItem(newItem);
  };

  const handleRemoveItem = (id: string) => {
    removeEducationExperienceItem(id);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Education & Experience Section</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ educationExperience: educationContent }}
        >
          <Form.List name="educationExperience">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card 
                    key={key} 
                    className="item-card"
                    title={`Item ${name + 1}`}
                    extra={
                      <Button 
                        type="text" 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleRemoveItem(educationContent[name].id)}
                        danger
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'title']}
                          label="Title"
                          rules={[{ required: true, message: 'Please input the title!' }]}
                        >
                          <Input placeholder="Software Engineer at Google" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'subtitle']}
                          label="Subtitle"
                          rules={[{ required: true, message: 'Please input the subtitle!' }]}
                        >
                          <Input placeholder="Mountain View, CA" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'date']}
                          label="Date"
                          rules={[{ required: true, message: 'Please input the date!' }]}
                        >
                          <Input placeholder="2022 - Present" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'icon']}
                          label="Icon"
                          rules={[{ required: true, message: 'Please select an icon!' }]}
                        >
                          <Select placeholder="Select an icon">
                            <Option value="BankOutlined">Bank</Option>
                            <Option value="CodeOutlined">Code</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, 'description']}
                          label="Description"
                          rules={[{ required: true, message: 'Please input the description!' }]}
                        >
                          <Input.TextArea rows={3} placeholder="Description of your experience" />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item>
                  <Button 
                    type="dashed" 
                    onClick={handleAddItem} 
                    block 
                    icon={<PlusOutlined />}
                  >
                    Add Item
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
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

export default EducationExperienceAdmin;