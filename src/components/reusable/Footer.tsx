import React, { useState } from 'react';
import { Layout, Row, Col, Typography, Divider, Alert } from 'antd';
import { 
  FacebookFilled, 
  LinkedinFilled, 
  InstagramFilled, 
  GithubFilled,
  TwitterCircleFilled,
  MailOutlined,
  EnvironmentOutlined,
  PhoneOutlined
} from '@ant-design/icons';
import { useNewsletter } from '../../hooks/useNewsletter';
import './Footer.css';

const { Footer: AntFooter } = Layout;
const { Title, Text } = Typography;

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const { isSubmitting, isSubmitted, error, subscribeToNewsletter } = useNewsletter();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const success = await subscribeToNewsletter(email);
    
    if (success) {
      // Success is handled by the hook state (isSubmitted)
      setEmail(''); // Clear the input field
    }
    // Error is handled by the hook state (error)
  };

  return (
    <AntFooter className="custom-footer">
      <div className="footer-content">
        <Row gutter={[32, 32]} className="footer-top">
          <Col xs={24} md={8}>
            <div className="footer-section">
              <Title level={3} className="footer-title">ViBlog</Title>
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
                  href="https://www.linkedin.com/in/yassinelakteb/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <LinkedinFilled />
                </a>
                <a 
                  href="https://github.com/betkalyas" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="GitHub"
                >
                  <GithubFilled />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="Twitter"
                >
                  <TwitterCircleFilled />
                </a>
                <a 
                  href="https://www.facebook.com/Betkal" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="Facebook"
                >
                  <FacebookFilled />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link"
                  aria-label="Instagram"
                >
                  <InstagramFilled />
                </a>
              </div>
              
              <div className="newsletter-section">
                <Title level={4} className="newsletter-title">Newsletter</Title>
                <Text className="newsletter-description">
                  Abonnez-vous pour recevoir les dernières nouvelles et mises à jour
                </Text>
                
                {isSubmitted ? (
                  <Alert
                    message="Inscription réussie!"
                    description="Merci pour votre inscription à la newsletter. Vous recevrez bientôt nos dernières mises à jour."
                    type="success"
                    showIcon
                    className="newsletter-alert"
                  />
                ) : (
                  <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                    {error && (
                      <Alert
                        message="Erreur"
                        description={error}
                        type="error"
                        showIcon
                        className="newsletter-alert"
                        closable
                      />
                    )}
                    
                    <input 
                      type="email" 
                      placeholder="Votre email" 
                      className="newsletter-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      required
                    />
                    <button 
                      className="newsletter-button" 
                      type="submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Envoi...' : "S'abonner"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Col>
        </Row>
        
        <Divider className="footer-divider" />
        
        <Row className="footer-bottom">
          <Col span={24}>
            <div className="footer-copyright">
              <Text className="copyright-text">
                ViBlog ©{currentYear} Créé par ylakteb à l'aide de Qwen Code
              </Text>
            </div>
          </Col>
        </Row>
      </div>
    </AntFooter>
  );
};

export default Footer;