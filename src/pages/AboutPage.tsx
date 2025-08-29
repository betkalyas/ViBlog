import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import AboutContent from '../components/AboutContent';
import './Page.css';

const AboutPage = () => {
  const location = useLocation();
  const isAdminView = location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      {!isAdminView && <EditButton section="about" />}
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