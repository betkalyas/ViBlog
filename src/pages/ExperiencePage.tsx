import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import ExperienceContent from '../components/ExperienceContent';
import './Page.css';

const ExperiencePage = () => {
  const location = useLocation();
  const isAdminView = location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      {!isAdminView && <EditButton section="experience" />}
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