import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/public/PageLayout';
import ExperienceContent from '../components/public/experience/ExperienceContent';
import './Page.css';

const ExperiencePage = () => {
  const location = useLocation();
  location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      <div className="page experience-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <ExperienceContent isPage={true} />
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default ExperiencePage;