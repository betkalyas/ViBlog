import React, { useContext } from "react";
import { Form, Input, Button, Card, message, Row, Col } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { AdminContext } from "../../contexts/AdminContext";
import type { BlogPost } from "../../types";
import "../AdminSection.css";

const BlogAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error("BlogAdmin must be used within an AdminProvider");
  }

  const { content, updateContent, saveContent, addBlogPost, removeBlogPost } =
    adminContext;
  const blogContent = content.blog;

  const handleSave = async (values: Record<string, unknown>) => {
    try {
      const updatedContent = { ...content, blog: values.blog as BlogPost[] };
      updateContent(updatedContent);
      await saveContent();
      message.success("Contenu du blog enregistré avec succès");
    } catch (error) {
      message.error("Échec de l'enregistrement du contenu du blog");
      console.error("Save error:", error);
    }
  };

  const handleAddPost = () => {
    const newPost = {
      id: Date.now().toString(),
      order: 0,
      title: "Nouvel article de blog",
      description: "Brève description de votre article",
      date: "Mois JJ, AAAA",
      author: "Votre nom",
      readTime: "5 min de lecture",
      category: ["Technologie"],
    };
    addBlogPost(newPost);
  };

  const handleRemovePost = (id: string) => {
    removeBlogPost(id);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Blog</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ blog: blogContent }}
        >
          <Form.List name="blog">
            {(fields) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card
                    key={key}
                    className="item-card"
                    title={`Article de blog ${name + 1}`}
                    extra={
                      <Button
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() => handleRemovePost(blogContent[name].id)}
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
                          <Input placeholder="Titre de l'article" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "category"]}
                          label="Catégorie"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer la catégorie !",
                            },
                          ]}
                        >
                          <Input placeholder="Technologie" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "date"]}
                          label="Date"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer la date !",
                            },
                          ]}
                        >
                          <Input placeholder="Mois JJ, AAAA" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "author"]}
                          label="Auteur"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer l'auteur !",
                            },
                          ]}
                        >
                          <Input placeholder="Votre nom" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, "readTime"]}
                          label="Temps de lecture"
                          rules={[
                            {
                              required: true,
                              message: "Veuillez entrer le temps de lecture !",
                            },
                          ]}
                        >
                          <Input placeholder="5 min de lecture" />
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
                            placeholder="Brève description de votre article"
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={handleAddPost}
                    block
                    icon={<PlusOutlined />}
                  >
                    Ajouter un article de blog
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

export default BlogAdmin;
