
import { Row, Col, Typography, Card, Tag } from 'antd';
import { GithubOutlined, LinkOutlined } from '@ant-design/icons';
import './Projects.css';

const { Title } = Typography;
const { Meta } = Card;

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment processing.",
    image: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "#",
    demo: "#"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.",
    image: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
    tags: ["React", "Firebase", "Material UI", "WebSockets"],
    github: "#",
    demo: "#"
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A responsive weather dashboard that displays current conditions and forecasts for multiple locations with beautiful data visualizations.",
    image: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
    tags: ["Vue.js", "D3.js", "OpenWeather API", "PWA"],
    github: "#",
    demo: "#"
  }
];

const Projects = () => {
  return (
    <div className="projects-section" id="projects-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="projects-content">
            <Title level={2} className="projects-title">Projects</Title>
            <Row gutter={[24, 24]} className="projects-grid">
              {projects.map(project => (
                <Col xs={24} sm={12} md={8} key={project.id}>
                  <Card
                    className="project-card"
                    cover={
                      <div className="project-image-container">
                        <img 
                          alt={project.title} 
                          src={project.image} 
                          className="project-image"
                        />
                      </div>
                    }
                    actions={[
                      <a href={project.github} aria-label="GitHub" key="github">
                        <GithubOutlined />
                      </a>,
                      <a href={project.demo} aria-label="Live Demo" key="demo">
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
  );
};

export default Projects;
