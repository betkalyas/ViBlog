import React, { useContext } from "react";
import { Form, Input, Button, Card, message, Row, Col, Select } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { AdminContext } from "../../contexts/AdminContext";
import type { Project } from "../../types";
import "../AdminSection.css";

const ProjectsAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error("ProjectsAdmin must be used within an AdminProvider");
  }

  const { content, updateContent, saveContent, addProject, removeProject } =
    adminContext;
  const projectsContent = content.projects;

  const handleSave = async (values: Record<string, unknown>) => {
    try {
      const updatedContent = { ...content, projects: values.projects as Project[] };
      updateContent(updatedContent);
      await saveContent();
      message.success("Contenu des projets enregistré avec succès");
    } catch (error) {
      message.error("Échec de l'enregistrement du contenu des projets");
      console.error("Save error:", error);
    }
  };

  const handleAddProject = () => {
    const newProject = {
      id: Date.now().toString(),
      order: 0,
      title: "Nouveau projet",
      description: "Description du projet",
      tags: ["React", "TypeScript"],
      githubUrl: "#",
      demoUrl: "#",
      imageUrl:
        "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
    };
    addProject(newProject);
  };

  const handleRemoveProject = (id: string) => {
    removeProject(id);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Projets</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ projects: projectsContent }}
        >
          <Form.List name="projects">
            {(fields) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card
                    key={key}
                    className="item-card"
                    title={`Projet ${name + 1}`}
                    extra={
                      <Button
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() =>
                          handleRemoveProject(projectsContent[name].id)
                        }
                        danger
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "title"]}
                          label="Titre"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer le titre !",
                            },
                          ]}
                        >
                          <Input placeholder="Titre du projet" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "imageUrl"]}
                          label="URL de l'image"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer l'URL de l'image !",
                            },
                          ]}
                        >
                          <Input placeholder="https://example.com/image.jpg" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, "description"]}
                          label="Description"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer la description !",
                            },
                          ]}
                        >
                          <Input.TextArea
                            rows={3}
                            placeholder="Description du projet"
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "githubUrl"]}
                          label="URL GitHub"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer l'URL GitHub !",
                            },
                          ]}
                        >
                          <Input placeholder="https://github.com/username/projet" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "demoUrl"]}
                          label="URL de démonstration"
                          rules={[
                            {
                              required: true,
                              message:
                                "Veuillez entrer l'URL de démonstration !",
                            },
                          ]}
                        >
                          <Input placeholder="https://demo.example.com" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, "tags"]}
                          label="Tags"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer au moins un tag !",
                            },
                          ]}
                        >
                          <Select
                            mode="tags"
                            placeholder="Ajouter des tags"
                            tokenSeparators={[","]}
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
                    Ajouter un projet
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Enregistrer les modifications
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ProjectsAdmin;
