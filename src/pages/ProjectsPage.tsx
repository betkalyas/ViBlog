import { Row, Col, Typography, Card, Tag } from 'antd';
import { GithubOutlined, LinkOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import './Page.css';

const { Title } = Typography;
const { Meta } = Card;

const ProjectsPage = () => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context or use defaults
  const projectsContent = adminContext?.content?.projects || [
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment processing.",
      imageUrl: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      id: "2",
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.",
      imageUrl: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
      tags: ["React", "Firebase", "Material UI", "WebSockets"],
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      id: "3",
      title: "Weather Dashboard",
      description: "A responsive weather dashboard that displays current conditions and forecasts for multiple locations with beautiful data visualizations.",
      imageUrl: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
      tags: ["Vue.js", "D3.js", "OpenWeather API", "PWA"],
      githubUrl: "#",
      demoUrl: "#"
    }
  ];

  return (
    <PageLayout>
      <EditButton section="projects" />
      <div className="page projects-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <Title level={2} className="page-title">
                <a href="#projects-section" className="section-link">Projects</a>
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
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default ProjectsPage;