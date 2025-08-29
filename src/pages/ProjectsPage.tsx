import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import ProjectsContent from '../components/ProjectsContent';
import './Page.css';

const ProjectsPage = () => {
  const location = useLocation();
  const isAdminView = location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      {!isAdminView && <EditButton section="projects" />}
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