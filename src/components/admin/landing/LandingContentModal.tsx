import { useEffect } from "react";
import { Form, Input, Modal, Row, Col } from "antd";
import type { LandingContent } from "../../../types";

/**
 * Modal for editing landing page content
 * Handles editing of landing page title, subtitle, and button texts
 */
const LandingContentModal = ({
  open,
  onCancel,
  onOk,
  initialValues,
}: {
  open: boolean;
  onCancel: () => void;
  onOk: (values: LandingContent) => void;
  initialValues?: LandingContent;
}) => {
  const [form] = Form.useForm();

  // Reset form when modal opens/closes or when initialValues change
  useEffect(() => {
    if (open) {
      form.setFieldsValue(
        initialValues || {
          title: "",
          subtitle: "",
          primaryButtonText: "",
          secondaryButtonText: "",
        }
      );
    }
  }, [open, initialValues, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        const landingContent: LandingContent = {
          ...values,
        };
        onOk(landingContent);
        form.resetFields();
      })
      .catch((info) => {
        console.error("Validation failed:", info);
      });
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title="Modifier le contenu de la page d'accueil"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Enregistrer"
      cancelText="Annuler"
      width={800}
    >
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="title"
              label="Titre"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer le titre !",
                },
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
      </Form>
    </Modal>
  );
};

export default LandingContentModal;
