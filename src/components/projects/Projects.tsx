
import { Row, Col } from 'antd';
import ProjectsContent from './ProjectsContent';
import './Projects.css';

const Projects = () => {
  return (
    <div className="projects-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <ProjectsContent />
        </Col>
      </Row>
    </div>
  );
};

export default Projects;
