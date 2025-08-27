import React, { useContext } from 'react';
import { Row, Col, Typography, Button, Input, Form } from 'antd';
import { AdminContext } from '../contexts/AdminContext';
import './EditableLanding.css';

const { Title, Paragraph } = Typography;

const EditableLanding: React.FC = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('EditableLanding must be used within an AdminProvider');
  }

  const { content, updateContent, loginWithGoogle } = adminContext;
  const landingContent = content.landing;

  const handleContentChange = (field: string, value: string) => {
    const updatedContent = {
      ...content,
      landing: {
        ...landingContent,
        [field]: value
      }
    };
    updateContent(updatedContent);
  };

  const handleLogin = () => {
    loginWithGoogle();
  };

  return (
    <div className="landing-section" id="landing-section">
      <div className="landing-content">
        <Row justify="center" align="middle">
          <Col xs={22} sm={20} md={16} lg={12}>
            <div className="landing-text">
              {adminContext.isAdmin && adminContext.isPreviewMode ? (
                <Form layout="vertical">
                  <Form.Item label="Title">
                    <Input
                      value={landingContent.title}
                      onChange={(e) => handleContentChange('title', e.target.value)}
                    />
                  </Form.Item>
                  <Form.Item label="Subtitle">
                    <Input.TextArea
                      value={landingContent.subtitle}
                      onChange={(e) => handleContentChange('subtitle', e.target.value)}
                      rows={3}
                    />
                  </Form.Item>
                  <Form.Item label="Primary Button Text">
                    <Input
                      value={landingContent.primaryButtonText}
                      onChange={(e) => handleContentChange('primaryButtonText', e.target.value)}
                    />
                  </Form.Item>
                  <Form.Item label="Secondary Button Text">
                    <Input
                      value={landingContent.secondaryButtonText}
                      onChange={(e) => handleContentChange('secondaryButtonText', e.target.value)}
                    />
                  </Form.Item>
                </Form>
              ) : (
                <>
                  <Title className="landing-title">
                    {landingContent.title.split(' ').map((word, index) => 
                      word === 'My' ? (
                        <span key={index} className="highlight">My</span>
                      ) : (
                        word + ' '
                      )
                    )}
                    <span className="highlight">Portfolio</span>
                  </Title>
                  <Paragraph className="landing-subtitle">
                    {landingContent.subtitle}
                  </Paragraph>
                  <div className="landing-buttons">
                    <Button type="primary" size="large" className="landing-button">
                      {landingContent.primaryButtonText}
                    </Button>
                    <Button size="large" className="landing-button secondary">
                      {landingContent.secondaryButtonText}
                    </Button>
                    {!adminContext.user && (
                      <Button size="large" className="landing-button" onClick={handleLogin}>
                        Admin Login
                      </Button>
                    )}
                  </div>
                </>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default EditableLanding;