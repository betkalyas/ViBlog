import React, { useEffect } from "react";
import { Form, Input, Select, Modal, Row, Col, Button, Popconfirm } from "antd";
import type { EducationItem } from "../../../../../types";

/**
 * Modal for adding, editing, or deleting an education item
 * Handles both creation of new items and editing of existing ones
 * Also provides delete functionality
 */
const EducationItemModal = ({ 
  open, 
  onCancel, 
  onOk, 
  onDelete,
  initialValues 
}: { 
  open: boolean; 
  onCancel: () => void; 
  onOk: (values: EducationItem) => void;
  onDelete?: (id: string) => void;
  initialValues?: EducationItem;
}) => {
  const [form] = Form.useForm();
  const isEditing = !!initialValues;

  // Reset form when modal opens/closes or when initialValues change
  useEffect(() => {
    if (open) {
      form.setFieldsValue(initialValues || {
        title: "",
        subtitle: "",
        institute: "",
        from: "",
        to: "",
        city: "",
        country: "",
        tags: [],
        order: undefined,
      });
    }
  }, [open, initialValues, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        // Convert order to number if provided
        const orderValue = values.order ? Number(values.order) : undefined;
        
        // If editing an existing item, preserve the ID
        const educationItem: EducationItem = {
          ...values,
          order: orderValue,
          id: initialValues?.id || Date.now().toString(),
        };
        onOk(educationItem);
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

  const handleDelete = () => {
    if (initialValues?.id && onDelete) {
      onDelete(initialValues.id);
    }
  };

  return (
    <Modal
      title={initialValues ? "Modifier l'éducation" : "Ajouter une nouvelle formation"}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Enregistrer"
      cancelText="Annuler"
      width={800}
      footer={[
        isEditing && onDelete && (
          <Popconfirm
            key="delete"
            title="Êtes-vous sûr de vouloir supprimer cette formation ?"
            description="Cette action est irréversible."
            onConfirm={handleDelete}
            okText="Oui, supprimer"
            cancelText="Annuler"
            okButtonProps={{ danger: true }}
          >
            <Button danger>Supprimer</Button>
          </Popconfirm>
        ),
        <Button key="cancel" onClick={handleCancel}>
          Annuler
        </Button>,
        <Button key="submit" type="primary" onClick={handleOk}>
          Enregistrer
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
      >
        <Row gutter={16}>
          <Col span={12}>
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
              <Input placeholder="Baccalaureat professionnelle energie renouvelables" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="order"
              label="Ordre d'affichage"
            >
              <Input type="number" placeholder="Numéro d'ordre (optionnel)" />
            </Form.Item>
          </Col>
          <Col span={12}>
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
              <Input placeholder="Énergies renouvelables" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="institute"
              label="Institut"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer l'institut !",
                },
              ]}
            >
              <Input placeholder="Université Ibn Tofail" />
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
              <Input placeholder="2011" />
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
              <Input placeholder="2012" />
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
              <Input placeholder="Kenitra" />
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
              name="tags"
              label="Tags"
            >
              <Select
                mode="tags"
                placeholder="Sélectionnez ou entrez des tags"
                tokenSeparators={["," ]}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default EducationItemModal;