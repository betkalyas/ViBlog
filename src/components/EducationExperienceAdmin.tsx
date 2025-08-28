import React, { useContext, useState } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Select, Tabs } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const { Option } = Select;
const { TabPane } = Tabs;

const EducationExperienceAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('education');

  if (!adminContext) {
    throw new Error('EducationExperienceAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent, addEducationItem, removeEducationItem, addExperienceItem, removeExperienceItem } = adminContext;
  const educationContent = content.education;
  const experienceContent = content.experience;

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        education: values.education,
        experience: values.experience
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Education & Experience content saved successfully');
    } catch (error) {
      message.error('Failed to save education & experience content');
      console.error('Save error:', error);
    }
  };

  const handleAddItem = (type: 'education' | 'experience') => {
    const newItem = {
      id: Date.now().toString(),
      title: 'New Item',
      subtitle: 'Subtitle',
      date: 'YYYY - Present',
      description: 'Description',
      icon: 'BankOutlined'
    };
    
    if (type === 'education') {
      addEducationItem(newItem);
    } else {
      addExperienceItem(newItem);
    }
  };

  const handleRemoveItem = (type: 'education' | 'experience', id: string) => {
    if (type === 'education') {
      removeEducationItem(id);
    } else {
      removeExperienceItem(id);
    }
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Education & Experience Section</h2>
      <Card>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="Education" key="education">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSave}
              initialValues={{ education: educationContent, experience: experienceContent }}
            >
              <Form.List name="education">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <Card 
                        key={key} 
                        className="item-card"
                        title={`Education Item ${name + 1}`}
                        extra={
                          <Button 
                            type="text" 
                            icon={<DeleteOutlined />} 
                            onClick={() => handleRemoveItem('education', educationContent[name].id)}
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
                              <Input placeholder="University of California, Berkeley" />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item
                              {...restField}
                              name={[name, 'subtitle']}
                              label="Subtitle"
                              rules={[{ required: true, message: 'Please input the subtitle!' }]}
                            >
                              <Input placeholder="Berkeley, CA" />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item
                              {...restField}
                              name={[name, 'date']}
                              label="Date"
                              rules={[{ required: true, message: 'Please input the date!' }]}
                            >
                              <Input placeholder="2018 - 2022" />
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
                              <Input.TextArea rows={3} placeholder="Description of your education" />
                            </Form.Item>
                          </Col>
                        </Row>
                      </Card>
                    ))}
                    <Form.Item>
                      <Button 
                        type="dashed" 
                        onClick={() => handleAddItem('education')} 
                        block 
                        icon={<PlusOutlined />}
                      >
                        Add Education Item
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </Form>
          </TabPane>
          
          <TabPane tab="Experience" key="experience">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSave}
              initialValues={{ education: educationContent, experience: experienceContent }}
            >
              <Form.List name="experience">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <Card 
                        key={key} 
                        className="item-card"
                        title={`Experience Item ${name + 1}`}
                        extra={
                          <Button 
                            type="text" 
                            icon={<DeleteOutlined />} 
                            onClick={() => handleRemoveItem('experience', experienceContent[name].id)}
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
                        onClick={() => handleAddItem('experience')} 
                        block 
                        icon={<PlusOutlined />}
                      >
                        Add Experience Item
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </Form>
          </TabPane>
        </Tabs>
        
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ education: educationContent, experience: experienceContent }}
          style={{ display: 'none' }}
        >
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