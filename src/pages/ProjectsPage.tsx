import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import ProjectsContent from '../components/projects/ProjectsContent';
import './Page.css';

const ProjectsPage = () => {
  const location = useLocation();
  location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      <div className="page projects-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <ProjectsContent isPage={true} />
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default ProjectsPage;