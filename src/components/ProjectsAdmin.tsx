import React, { useContext } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Space, Select, Tag } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const ProjectsAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('ProjectsAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent, addProject, removeProject } = adminContext;
  const projectsContent = content.projects;

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        projects: values.projects
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Projects content saved successfully');
    } catch (error) {
      message.error('Failed to save projects content');
      console.error('Save error:', error);
    }
  };

  const handleAddProject = () => {
    const newProject = {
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
    <div className="admin-section">
      <h2 className="section-title">Projects Section</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ projects: projectsContent }}
        >
          <Form.List name="projects">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card 
                    key={key} 
                    className="item-card"
                    title={`Project ${name + 1}`}
                    extra={
                      <Button 
                        type="text" 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleRemoveProject(projectsContent[name].id)}
                        danger
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'title']}
                          label="Title"
                          rules={[{ required: true, message: 'Please input the title!' }]}
                        >
                          <Input placeholder="Project Title" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'imageUrl']}
                          label="Image URL"
                          rules={[{ required: true, message: 'Please input the image URL!' }]}
                        >
                          <Input placeholder="https://example.com/image.jpg" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, 'description']}
                          label="Description"
                          rules={[{ required: true, message: 'Please input the description!' }]}
                        >
                          <Input.TextArea rows={3} placeholder="Project description" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'githubUrl']}
                          label="GitHub URL"
                          rules={[{ required: true, message: 'Please input the GitHub URL!' }]}
                        >
                          <Input placeholder="https://github.com/username/project" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'demoUrl']}
                          label="Demo URL"
                          rules={[{ required: true, message: 'Please input the demo URL!' }]}
                        >
                          <Input placeholder="https://demo.example.com" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, 'tags']}
                          label="Tags"
                          rules={[{ required: true, message: 'Please input at least one tag!' }]}
                        >
                          <Select 
                            mode="tags" 
                            placeholder="Add tags"
                            tokenSeparators={[',']}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item>
                  <Button 
                    type="dashed" 
                    onClick={handleAddProject} 
                    block 
                    icon={<PlusOutlined />}
                  >
                    Add Project
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ProjectsAdmin;