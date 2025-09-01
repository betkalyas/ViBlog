import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/public/PageLayout';
import AboutContent from '../components/public/about/AboutContent';
import './Page.css';

const AboutPage = () => {
  const location = useLocation();
  location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      <div className="page about-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <AboutContent isPage={true} />
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default AboutPage;