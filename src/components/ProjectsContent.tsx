import { Typography, Card, Tag, Row, Col } from 'antd';
import { GithubOutlined, LinkOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import type { Project } from '../types';

const { Title } = Typography;
const { Meta } = Card;

const ProjectsContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context (from Firebase) and sort by order field in descending order
  const projectsContent = (adminContext?.content?.projects || [])
    .sort((a, b) => (b.order || 0) - (a.order || 0));

  return (
    <div className={isPage ? "page-content" : "projects-content"}>
      <Title level={2} className={isPage ? "page-title" : "projects-title"}>
        Projets
      </Title>
      <Row gutter={[24, 24]} className="projects-grid">
        {projectsContent.map(project => (
          <Col xs={24} sm={12} md={8} key={project.id}>
            <Card
              className="project-card"
              cover={
                <div className="project-image-container">
                  <img 
                    alt={project.title} 
                    src={project.imageUrl} 
                    className="project-image"
                  />
                </div>
              }
              actions={[
                <a href={project.githubUrl} aria-label="GitHub" key="github">
                  <GithubOutlined />
                </a>,
                <a href={project.demoUrl} aria-label="Live Demo" key="demo">
                  <LinkOutlined />
                </a>,
              ]}
            >
              <Meta 
                title={<span className="project-title">{project.title}</span>} 
                description={
                  <>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag, index) => (
                        <Tag color="blue" key={index}>{tag}</Tag>
                      ))}
                    </div>
                  </>
                } 
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ProjectsContent;