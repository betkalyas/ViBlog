import { Row, Col, Typography } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/public/PageLayout';
import ContactInfo from './components/ContactInfo';
import ContactForm from './components/ContactForm';
import './Page.css';

const { Title } = Typography;

const ContactPage = () => {
  const location = useLocation();
  location.pathname.startsWith('/admin');

  return (
    <PageLayout>
      <div className="page contact-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <Title level={2} className="page-title">
                Me contacter
              </Title>
              <Row gutter={[48, 24]}>
                <Col xs={24} md={12}>
                  <ContactInfo />
                </Col>
                
                <Col xs={24} md={12}>
                  <ContactForm />
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default ContactPage;