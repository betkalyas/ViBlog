import React from 'react';
import { Layout, Row, Col, Typography, Divider } from 'antd';
import { 
  FacebookOutlined, 
  LinkedinOutlined, 
  InstagramOutlined, 
  GithubOutlined,
  MailOutlined,
  EnvironmentOutlined,
  PhoneOutlined
} from '@ant-design/icons';
import './Footer.css';

const { Footer: AntFooter } = Layout;
const { Title, Text } = Typography;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <AntFooter className="custom-footer">
      <div className="footer-content">
        <Row gutter={[32, 32]} className="footer-top">
          <Col xs={24} md={8}>
            <div className="footer-section">
              <Title level={3} className="footer-title">My Portfolio</Title>
              <Text className="footer-description">
                Création de solutions digitales innovantes et modernes. 
                Passionné par le développement web et la technologie.
              </Text>
              <div className="footer-contact">
                <div className="contact-item">
                  <MailOutlined className="contact-icon" />
                  <Text>contact@example.com</Text>
                </div>
                <div className="contact-item">
                  <PhoneOutlined className="contact-icon" />
                  <Text>+1 (555) 123-4567</Text>
                </div>
                <div className="contact-item">
                  <EnvironmentOutlined className="contact-icon" />
                  <Text>San Francisco, CA</Text>
                </div>
              </div>
            </div>
          </Col>
          
          <Col xs={24} md={8}>
            <div className="footer-section">
              <Title level={3} className="footer-title">Liens Rapides</Title>
              <ul className="footer-links">
                <li><a href="/">Accueil</a></li>
                <li><a href="/about">À propos</a></li>
                <li><a href="/experience">Expérience</a></li>
                <li><a href="/education">Éducation</a></li>
                <li><a href="/projects">Projets</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>
          </Col>
          
          <Col xs={24} md={8}>
            <div className="footer-section">
              <Title level={3} className="footer-title">Suivez-moi</Title>
              <Text className="social-description">
                Restez connecté pour les dernières mises à jour et projets
              </Text>
              <div className="social-links">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="Facebook"
                >
                  <FacebookOutlined />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <LinkedinOutlined />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="Instagram"
                >
                  <InstagramOutlined />
                </a>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="GitHub"
                >
                  <GithubOutlined />
                </a>
              </div>
              
              <div className="newsletter-section">
                <Title level={4} className="newsletter-title">Newsletter</Title>
                <Text className="newsletter-description">
                  Abonnez-vous pour recevoir les dernières nouvelles et mises à jour
                </Text>
                <div className="newsletter-form">
                  <input 
                    type="email" 
                    placeholder="Votre email" 
                    className="newsletter-input"
                  />
                  <button className="newsletter-button">S'abonner</button>
                </div>
              </div>
            </div>
          </Col>
        </Row>
        
        <Divider className="footer-divider" />
        
        <Row className="footer-bottom">
          <Col span={24}>
            <div className="footer-copyright">
              <Text className="copyright-text">
                Portfolio ©{currentYear} Créé par ylakteb à l'aide de Qwen Code
              </Text>
            </div>
          </Col>
        </Row>
      </div>
    </AntFooter>
  );
};

export default Footer;