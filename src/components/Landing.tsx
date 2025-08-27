
import { Row, Col, Typography, Button } from 'antd';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import EditButton from './EditButton';
import './Landing.css';

const { Title, Paragraph } = Typography;

const Landing = () => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context or use defaults
  const landingContent = adminContext?.content?.landing || {
    title: "Welcome to My Portfolio",
    subtitle: "I'm a passionate developer creating beautiful and functional applications",
    primaryButtonText: "View My Work",
    secondaryButtonText: "Contact Me"
  };

  const handleLogin = () => {
    if (adminContext) {
      adminContext.loginWithGoogle();
    }
  };

  return (
    <div className="landing-section" id="landing-section">
      <EditButton section="landing" />
      <div className="landing-content">
        <Row justify="center" align="middle">
          <Col xs={22} sm={20} md={16} lg={12}>
            <div className="landing-text">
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
                <Link to="/projects">
                  <Button type="primary" size="large" className="landing-button">
                    {landingContent.primaryButtonText}
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="large" className="landing-button secondary">
                    {landingContent.secondaryButtonText}
                  </Button>
                </Link>
                {adminContext && !adminContext.user && (
                  <Button size="large" className="landing-button" onClick={handleLogin}>
                    Admin Login
                  </Button>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Landing;
