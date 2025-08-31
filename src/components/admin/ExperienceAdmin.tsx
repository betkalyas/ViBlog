import React, { useContext } from "react";
import { Form, Input, Button, Card, message, Row, Col, Select } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { AdminContext } from "../../contexts/AdminContext";
import type { ExperienceItem } from "../../types";
import "../AdminSection.css";

const { Option } = Select;

const ExperienceAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error("ExperienceAdmin must be used within an AdminProvider");
  }

  const {
    content,
    updateContent,
    saveContent,
    addExperienceItem,
    removeExperienceItem,
  } = adminContext;
  const experienceContent = content.experience;

  const handleSave = async (values: Record<string, unknown>) => {
    try {
      const updatedContent = { ...content, experience: values.experience as ExperienceItem[] };
      updateContent(updatedContent);
      await saveContent();
      message.success("Contenu de l'expérience enregistré avec succès");
    } catch (error) {
      message.error("Échec de l'enregistrement du contenu de l'expérience");
      console.error("Save error:", error);
    }
  };

  const handleAddItem = () => {
    const newItem: ExperienceItem = {
      id: Date.now().toString(),
      order: 0,
      title: "Nouveau poste",
      company: "Nom de l'entreprise",
      from: "2020",
      to: "2021",
      city: "Ville",
      country: "Pays",
      description: "Description du poste",
      tasks: [],
      tags: ["Tech1", "Tech2"],
      icon: "CodeOutlined",
    };
    addExperienceItem(newItem);
  };

  const handleRemoveItem = (id: string) => {
    removeExperienceItem(id);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Expérience</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ experience: experienceContent }}
        >
          <Form.List name="experience">
            {(fields) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card
                    key={key}
                    className="item-card"
                    title={`Élément d'expérience ${name + 1}`}
                    extra={
                      <Button
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() =>
                          handleRemoveItem(experienceContent[name].id)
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
                          label="Titre du poste"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer le titre du poste !",
                            },
                          ]}
                        >
                          <Input placeholder="Développeur Frontend" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "company"]}
                          label="Entreprise"
                          rules={[
                            {
                              required: true,
                              message:
                                "Veuillez entrer le nom de l'entreprise !",
                            },
                          ]}
                        >
                          <Input placeholder="Nom de l'entreprise" />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item
                          {...restField}
                          name={[name, "from"]}
                          label="De"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer l'année de début !",
                            },
                          ]}
                        >
                          <Input placeholder="2022" />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item
                          {...restField}
                          name={[name, "to"]}
                          label="À"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer l'année de fin !",
                            },
                          ]}
                        >
                          <Input placeholder="Présent" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "city"]}
                          label="Ville"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer la ville !",
                            },
                          ]}
                        >
                          <Input placeholder="Casablanca" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "country"]}
                          label="Pays"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer le pays !",
                            },
                          ]}
                        >
                          <Input placeholder="Maroc" />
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
                            placeholder="Description du poste et responsabilités"
                          />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, "technologies"]}
                          label="Technologies"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer les technologies !",
                            },
                          ]}
                        >
                          <Select
                            mode="tags"
                            placeholder="Sélectionnez ou entrez des technologies"
                          >
                            <Option value="React">React</Option>
                            <Option value="TypeScript">TypeScript</Option>
                            <Option value="Node.js">Node.js</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "icon"]}
                          label="Icône"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez sélectionner une icône !",
                            },
                          ]}
                        >
                          <Select placeholder="Sélectionnez une icône">
                            <Option value="BankOutlined">Banque</Option>
                            <Option value="CodeOutlined">Code</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={handleAddItem}
                    block
                    icon={<PlusOutlined />}
                  >
                    Ajouter un élément d'expérience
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

export default ExperienceAdmin;
