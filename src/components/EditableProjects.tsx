import React, { useContext } from 'react';
import { Row, Col, Typography, Card, Tag, Input, Form, Button } from 'antd';
import { GithubOutlined, LinkOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './EditableProjects.css';

const { Title } = Typography;
const { Meta } = Card;

const EditableProjects: React.FC = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('EditableProjects must be used within an AdminProvider');
  }

  const { content, updateContent, addProject, removeProject } = adminContext;
  const projectsContent = content.projects;

  const handleTitleChange = (value: string) => {
    // In a real implementation, we would update the title in the content
    console.log('Title change:', value);
  };

  const handleProjectChange = (index: number, field: string, value: string | string[]) => {
    const newProjects = [...projectsContent];
    newProjects[index] = {
      ...newProjects[index],
      [field]: value
    };
    
    const updatedContent = {
      ...content,
      projects: newProjects
    };
    updateContent(updatedContent);
  };

  const handleAddProject = () => {
    const newProject: any = {
      id: Date.now().toString(),
      title: 'New Project',
      description: 'Project description',
      tags: ['React', 'TypeScript'],
      githubUrl: '#',
      demoUrl: '#',
      imageUrl: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png'
    };
    addProject(newProject);
  };

  const handleRemoveProject = (id: string) => {
    removeProject(id);
  };

  return (
    <div className="projects-section" id="projects-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="projects-content">
            {adminContext.isAdmin && adminContext.isPreviewMode ? (
              <Form layout="vertical">
                <Form.Item label="Section Title">
                  <Input
                    defaultValue="Projects"
                    onChange={(e) => handleTitleChange(e.target.value)}
                  />
                </Form.Item>
              </Form>
            ) : (
              <Title level={2} className="projects-title">Projects</Title>
            )}
            <Row gutter={[24, 24]} className="projects-grid">
              {projectsContent.map((project, index) => (
                <Col xs={24} sm={12} md={8} key={project.id}>
                  {adminContext.isAdmin && adminContext.isPreviewMode ? (
                    <Card className="project-card">
                      <Form layout="vertical">
                        <Form.Item label="Title">
                          <Input
                            value={project.title}
                            onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item label="Description">
                          <Input.TextArea
                            value={project.description}
                            onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                            rows={3}
                          />
                        </Form.Item>
                        <Form.Item label="Tags (comma separated)">
                          <Input
                            value={project.tags.join(', ')}
                            onChange={(e) => handleProjectChange(index, 'tags', e.target.value.split(', ').map(tag => tag.trim()))}
                          />
                        </Form.Item>
                        <Form.Item label="GitHub URL">
                          <Input
                            value={project.githubUrl}
                            onChange={(e) => handleProjectChange(index, 'githubUrl', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item label="Demo URL">
                          <Input
                            value={project.demoUrl}
                            onChange={(e) => handleProjectChange(index, 'demoUrl', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item label="Image URL">
                          <Input
                            value={project.imageUrl}
                            onChange={(e) => handleProjectChange(index, 'imageUrl', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item>
                          <Button 
                            type="primary" 
                            danger 
                            icon={<DeleteOutlined />} 
                            onClick={() => handleRemoveProject(project.id)}
                          >
                            Remove Project
                          </Button>
                        </Form.Item>
                      </Form>
                    </Card>
                  ) : (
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
                              {project.tags.map((tag, tagIndex) => (
                                <Tag color="blue" key={tagIndex}>{tag}</Tag>
                              ))}
                            </div>
                          </>
                        } 
                      />
                    </Card>
                  )}
                </Col>
              ))}
            </Row>
            {adminContext.isAdmin && adminContext.isPreviewMode && (
              <div className="add-item-button">
                <Button 
                  type="primary" 
                  icon={<PlusOutlined />} 
                  onClick={handleAddProject}
                >
                  Add Project
                </Button>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EditableProjects;