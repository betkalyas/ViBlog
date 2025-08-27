import React, { useContext } from 'react';
import { Row, Col, Typography, Timeline, Input, Form, Select, Button, Space } from 'antd';
import { ClockCircleOutlined, BankOutlined, CodeOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './EditableEducationAndExperience.css';

const { Title } = Typography;
const { Option } = Select;

const EditableEducationAndExperience: React.FC = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('EditableEducationAndExperience must be used within an AdminProvider');
  }

  const { content, updateContent, addEducationExperienceItem, removeEducationExperienceItem } = adminContext;
  const educationContent = content.educationExperience;

  const handleTitleChange = (value: string) => {
    // In a real implementation, we would update the title in the content
    console.log('Title change:', value);
  };

  const handleItemChange = (index: number, field: string, value: string) => {
    const newItems = [...educationContent];
    newItems[index] = {
      ...newItems[index],
      [field]: value
    };
    
    const updatedContent = {
      ...content,
      educationExperience: newItems
    };
    updateContent(updatedContent);
  };

  const handleAddItem = () => {
    const newItem: any = {
      id: Date.now().toString(),
      title: 'New Experience',
      subtitle: 'Company/Organization',
      date: 'YYYY - Present',
      description: 'Description of your experience',
      icon: 'BankOutlined'
    };
    addEducationExperienceItem(newItem);
  };

  const handleRemoveItem = (id: string) => {
    removeEducationExperienceItem(id);
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'BankOutlined':
        return <BankOutlined />;
      case 'CodeOutlined':
        return <CodeOutlined />;
      default:
        return <BankOutlined />;
    }
  };

  const timelineItems = educationContent.map((item, index) => ({
    children: adminContext.isAdmin && adminContext.isPreviewMode ? (
      <div className="editable-timeline-item">
        <Form layout="vertical">
          <Form.Item label="Title">
            <Input
              value={item.title}
              onChange={(e) => handleItemChange(index, 'title', e.target.value)}
            />
          </Form.Item>
          <Form.Item label="Subtitle">
            <Input
              value={item.subtitle}
              onChange={(e) => handleItemChange(index, 'subtitle', e.target.value)}
            />
          </Form.Item>
          <Form.Item label="Date">
            <Input
              value={item.date}
              onChange={(e) => handleItemChange(index, 'date', e.target.value)}
            />
          </Form.Item>
          <Form.Item label="Description">
            <Input.TextArea
              value={item.description}
              onChange={(e) => handleItemChange(index, 'description', e.target.value)}
              rows={3}
            />
          </Form.Item>
          <Form.Item label="Icon">
            <Select
              value={item.icon}
              onChange={(value) => handleItemChange(index, 'icon', value)}
            >
              <Option value="BankOutlined">Bank</Option>
              <Option value="CodeOutlined">Code</Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button 
              type="primary" 
              danger 
              icon={<DeleteOutlined />} 
              onClick={() => handleRemoveItem(item.id)}
            >
              Remove Item
            </Button>
          </Form.Item>
        </Form>
      </div>
    ) : (
      <>
        <div className="timeline-header">
          {getIconComponent(item.icon)}
          <div>
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-subtitle">{item.subtitle}</p>
          </div>
        </div>
        <p className="timeline-date">
          <ClockCircleOutlined /> {item.date}
        </p>
        <p className="timeline-description">
          {item.description}
        </p>
      </>
    )
  }));

  return (
    <div className="education-section" id="education-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="education-content">
            {adminContext.isAdmin && adminContext.isPreviewMode ? (
              <Form layout="vertical">
                <Form.Item label="Section Title">
                  <Input
                    defaultValue="Education & Experience"
                    onChange={(e) => handleTitleChange(e.target.value)}
                  />
                </Form.Item>
              </Form>
            ) : (
              <Title level={2} className="education-title">Education & Experience</Title>
            )}
            <Timeline 
              items={timelineItems} 
              className="education-timeline"
              mode="left"
            />
            {adminContext.isAdmin && adminContext.isPreviewMode && (
              <div className="add-item-button">
                <Button 
                  type="primary" 
                  icon={<PlusOutlined />} 
                  onClick={handleAddItem}
                >
                  Add Experience/Education
                </Button>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EditableEducationAndExperience;