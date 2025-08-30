import React, { useEffect } from "react";
import { Form, Input, Select, Modal, Row, Col, Button, Popconfirm } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ExperienceItem } from "../../../../../types";

/**
 * Modal for adding, editing, or deleting an experience item
 * Handles both creation of new items and editing of existing ones
 * Also provides delete functionality
 */
const ExperienceItemModal = ({ 
  open, 
  onCancel, 
  onOk, 
  onDelete,
  initialValues 
}: { 
  open: boolean; 
  onCancel: () => void; 
  onOk: (values: ExperienceItem) => void;
  onDelete?: (id: string) => void;
  initialValues?: ExperienceItem;
}) => {
  const [form] = Form.useForm();
  const isEditing = !!initialValues;

  // Reset form when modal opens/closes or when initialValues change
  useEffect(() => {
    if (open) {
      form.setFieldsValue(initialValues || {
        title: "",
        company: "",
        from: "",
        to: "",
        city: "",
        country: "",
        description: "",
        tasks: [""],
        tags: [],
        order: undefined,
      });
    }
  }, [open, initialValues, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        // Filter out empty tasks
        const filteredTasks = values.tasks?.filter((task: string) => task.trim() !== "") || [];
        
        // Convert order to number if provided
        const orderValue = values.order ? Number(values.order) : undefined;
        
        // If editing an existing item, preserve the ID
        const experienceItem: ExperienceItem = {
          ...values,
          tasks: filteredTasks,
          order: orderValue,
          id: initialValues?.id || Date.now().toString(),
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

  const handleDelete = () => {
    if (initialValues?.id && onDelete) {
      onDelete(initialValues.id);
    }
  };

  return (
    <Modal
      title={initialValues ? "Modifier l'expérience" : "Ajouter une nouvelle expérience"}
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
            title="Êtes-vous sûr de vouloir supprimer cette expérience ?"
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
              name="order"
              label="Ordre d'affichage"
            >
              <Input type="number" placeholder="Numéro d'ordre (optionnel)" />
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
              name="tasks"
              label="Tâches"
            >
              <Form.List name="tasks">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <div key={key} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                        <Form.Item
                          {...restField}
                          name={[name]}
                          rules={[{ required: true, message: 'Veuillez entrer une tâche !' }]}
                          style={{ flex: 1, margin: 0 }}
                        >
                          <Input placeholder="Tâche" />
                        </Form.Item>
                        <Button 
                          icon={<DeleteOutlined />} 
                          onClick={() => remove(name)} 
                          style={{ marginLeft: 8 }}
                        />
                      </div>
                    ))}
                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                      Ajouter une tâche
                    </Button>
                  </>
                )}
              </Form.List>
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

export default ExperienceItemModal;