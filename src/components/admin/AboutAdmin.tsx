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
        about: {
          title: values.title as string,
          paragraphs: values.paragraphs as string[],
          stats: values.stats as { number: string; label: string; order: number }[],
        },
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
            <Col span={24}>
              <Form.Item
                name="paragraphs"
                label="Paragraphes"
                rules={[
                  {
                    required: true,
                    message: "Veuillez entrer au moins un paragraphe !",
                  },
                ]}
              >
                <Input.TextArea
                  placeholder="Description de vous-même"
                  autoSize={{ minRows: 4, maxRows: 10 }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Enregistrer
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AboutAdmin;