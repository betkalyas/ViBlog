import React, { useContext } from 'react';
import { Row, Col, Typography, Input, Form } from 'antd';
import { AdminContext } from '../contexts/AdminContext';
import './EditableAbout.css';

const { Title, Paragraph } = Typography;

const EditableAbout: React.FC = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('EditableAbout must be used within an AdminProvider');
  }

  const { content, updateContent } = adminContext;
  const aboutContent = content.about;

  const handleTitleChange = (value: string) => {
    const updatedContent = {
      ...content,
      about: {
        ...aboutContent,
        title: value
      }
    };
    updateContent(updatedContent);
  };

  const handleParagraphChange = (index: number, value: string) => {
    const newParagraphs = [...aboutContent.paragraphs];
    newParagraphs[index] = value;
    
    const updatedContent = {
      ...content,
      about: {
        ...aboutContent,
        paragraphs: newParagraphs
      }
    };
    updateContent(updatedContent);
  };

  const handleStatChange = (index: number, field: 'number' | 'label', value: string) => {
    const newStats = [...aboutContent.stats];
    newStats[index] = {
      ...newStats[index],
      [field]: value
    };
    
    const updatedContent = {
      ...content,
      about: {
        ...aboutContent,
        stats: newStats
      }
    };
    updateContent(updatedContent);
  };

  return (
    <div className="about-section" id="about-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="about-content">
            {adminContext.isAdmin && adminContext.isPreviewMode ? (
              <Form layout="vertical">
                <Form.Item label="Title">
                  <Input
                    value={aboutContent.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                  />
                </Form.Item>
                
                {aboutContent.paragraphs.map((paragraph, index) => (
                  <Form.Item label={`Paragraph ${index + 1}`} key={index}>
                    <Input.TextArea
                      value={paragraph}
                      onChange={(e) => handleParagraphChange(index, e.target.value)}
                      rows={4}
                    />
                  </Form.Item>
                ))}
                
                <div className="about-stats">
                  {aboutContent.stats.map((stat, index) => (
                    <div className="stat-item" key={index}>
                      <Form.Item label={`Stat ${index + 1} Number`}>
                        <Input
                          value={stat.number}
                          onChange={(e) => handleStatChange(index, 'number', e.target.value)}
                        />
                      </Form.Item>
                      <Form.Item label={`Stat ${index + 1} Label`}>
                        <Input
                          value={stat.label}
                          onChange={(e) => handleStatChange(index, 'label', e.target.value)}
                        />
                      </Form.Item>
                    </div>
                  ))}
                </div>
              </Form>
            ) : (
              <>
                <Title level={2} className="about-title">{aboutContent.title}</Title>
                <div className="about-text">
                  {aboutContent.paragraphs.map((paragraph, index) => (
                    <Paragraph className="about-paragraph" key={index}>
                      {paragraph}
                    </Paragraph>
                  ))}
                </div>
                <div className="about-stats">
                  {aboutContent.stats.map((stat, index) => (
                    <div className="stat-item" key={index}>
                      <div className="stat-number">{stat.number}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EditableAbout;