import React, { useEffect } from "react";
import { Form, Input, Select, Modal, Row, Col } from "antd";
import type { ExperienceItem } from "../../../../../types";

/**
 * Modal form for adding a new experience item
 */
const ExperienceItemForm = ({ 
  open, 
  onCancel, 
  onOk 
}: { 
  open: boolean; 
  onCancel: () => void; 
  onOk: (values: ExperienceItem) => void;
}) => {
  const [form] = Form.useForm();

  // Reset form when modal opens
  useEffect(() => {
    if (open) {
      form.setFieldsValue({
        title: "",
        company: "",
        from: "",
        to: "",
        city: "",
        country: "",
        description: "",
        tags: [],
      });
    }
  }, [open, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        const experienceItem: ExperienceItem = {
          ...values,
          id: Date.now().toString(),
        };
        onOk(experienceItem);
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
      title="Ajouter une nouvelle expérience"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Ajouter"
      cancelText="Annuler"
      width={800}
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="title"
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
              name="company"
              label="Entreprise"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer le nom de l'entreprise !",
                },
              ]}
            >
              <Input placeholder="Nom de l'entreprise" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name="from"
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
              name="to"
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
              name="city"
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
              name="country"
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
              name="description"
              label="Description"
            >
              <Input.TextArea
                rows={4}
                placeholder="Description du poste et responsabilités"
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name="tags"
              label="Technologies"
            >
              <Select
                mode="tags"
                placeholder="Sélectionnez ou entrez des technologies"
                tokenSeparators={[","]}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default ExperienceItemForm;