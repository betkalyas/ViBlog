import React, { useContext } from "react";
import { Form, Input, Button, Card, message, Row, Col } from "antd";
import { AdminContext } from "../../contexts/AdminContext";
import "../AdminSection.css";

const AboutAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error("AboutAdmin must be used within an AdminProvider");
  }

  const { content, updateContent, saveContent } = adminContext;
  const aboutContent = content.about;

  React.useEffect(() => {
    form.setFieldsValue({
      title: aboutContent.title,
      paragraphs: aboutContent.paragraphs,
      stats: aboutContent.stats,
    });
  }, [aboutContent, form]);

  const handleSave = async (values: Record<string, unknown>) => {
    try {
      const updatedContent = {
        ...content,
        about: values,
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Contenu "À propos" enregistré avec succès');
    } catch (error) {
      message.error('Échec de l\'enregistrement du contenu "À propos"');
      console.error("Save error:", error);
    }
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section À propos</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{
            title: aboutContent.title,
            paragraphs: aboutContent.paragraphs,
            stats: aboutContent.stats,
          }}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="title"
                label="Titre"
                rules={[
                  { required: true, message: "Veuillez entrer le titre !" },
                ]}
              >
                <Input placeholder="À propos de moi" />
              </Form.Item>
            </Col>
            {aboutContent.paragraphs.map((_, index) => (
              <Col span={24} key={index}>
                <Form.Item
                  name={["paragraphs", index]}
                  label={`Paragraphe ${index + 1}`}
                  rules={[
                    {
                      required: true,
                      message: `Veuillez entrer le paragraphe ${index + 1} !`,
                    },
                  ]}
                >
                  <Input.TextArea rows={4} />
                </Form.Item>
              </Col>
            ))}
            <Col span={24}>
              <h3>Statistiques</h3>
            </Col>
            {aboutContent.stats.map((_, index) => (
              <Col span={8} key={index}>
                <Card size="small" title={`Statistique ${index + 1}`}>
                  <Form.Item
                    name={["stats", index, "number"]}
                    label="Nombre"
                    rules={[
                      {
                        required: true,
                        message: "Veuillez entrer le nombre !",
                      },
                    ]}
                  >
                    <Input placeholder="50+" />
                  </Form.Item>
                  <Form.Item
                    name={["stats", index, "label"]}
                    label="Libellé"
                    rules={[
                      {
                        required: true,
                        message: "Veuillez entrer le libellé !",
                      },
                    ]}
                  >
                    <Input placeholder="Projets" />
                  </Form.Item>
                </Card>
              </Col>
            ))}
          </Row>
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

export default AboutAdmin;
