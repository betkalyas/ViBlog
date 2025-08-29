import { Typography, Button, Row, Col } from 'antd';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';

const { Title, Paragraph } = Typography;

const LandingContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context (from Firebase)
  const landingContent = adminContext?.content?.landing;

  // Don't render if no content is available
  if (!landingContent) {
    return null;
  }

  const handleLogin = () => {
    if (adminContext) {
      adminContext.loginWithGoogle();
    }
  };

  return (
    <div className={isPage ? "page-content" : "landing-content"}>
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
                  {landingContent.primaryButtonText || "Voir mes projets"}
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="large" className="landing-button secondary">
                  {landingContent.secondaryButtonText || "Me contacter"}
                </Button>
              </Link>
              {adminContext && !adminContext.user && (
                <Button size="large" className="landing-button" onClick={handleLogin}>
                  Connexion Admin
                </Button>
              )}
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default LandingContent;