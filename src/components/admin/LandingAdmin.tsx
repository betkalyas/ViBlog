import React, { useContext } from "react";
import { Form, Input, Button, Card, message, Row, Col } from "antd";
import { AdminContext } from "../../contexts/AdminContext";
import "../AdminSection.css";

const LandingAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error("LandingAdmin must be used within an AdminProvider");
  }

  const { content, updateContent, saveContent } = adminContext;
  const landingContent = content.landing;

  React.useEffect(() => {
    form.setFieldsValue(landingContent);
  }, [landingContent, form]);

  const handleSave = async (values: Record<string, unknown>) => {
    try {
      const updatedContent = { 
        ...content, 
        landing: {
          title: values.title as string,
          subtitle: values.subtitle as string,
          primaryButtonText: values.primaryButtonText as string,
          secondaryButtonText: values.secondaryButtonText as string,
        } 
      };
      updateContent(updatedContent);
      await saveContent();
      message.success("Contenu de la page d'accueil enregistré avec succès");
    } catch (error) {
      message.error(
        "Échec de l'enregistrement du contenu de la page d'accueil"
      );
      console.error("Save error:", error);
    }
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Page d'accueil</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={landingContent}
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
                <Input placeholder="Bienvenue sur mon ViBlog" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="subtitle"
                label="Sous-titre"
                rules={[
                  {
                    required: true,
                    message: "Veuillez entrer le sous-titre !",
                  },
                ]}
              >
                <Input.TextArea
                  placeholder="Je suis un développeur passionné créant des applications belles et fonctionnelles"
                  rows={3}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="primaryButtonText"
                label="Texte du bouton principal"
                rules={[
                  {
                    required: true,
                    message: "Veuillez entrer le texte du bouton principal !",
                  },
                ]}
              >
                <Input placeholder="Voir mes projets" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="secondaryButtonText"
                label="Texte du bouton secondaire"
                rules={[
                  {
                    required: true,
                    message: "Veuillez entrer le texte du bouton secondaire !",
                  },
                ]}
              >
                <Input placeholder="Me contacter" />
              </Form.Item>
            </Col>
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

export default LandingAdmin;
