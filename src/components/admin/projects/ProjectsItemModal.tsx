import { useEffect } from "react";
import { Form, Input, Select, Modal, Row, Col, Button, Popconfirm } from "antd";
import type { Project } from "../../../types";

/**
 * Modal for adding, editing, or deleting a project item
 * Handles both creation of new items and editing of existing ones
 * Also provides delete functionality
 */
const ProjectsItemModal = ({ 
  open, 
  onCancel, 
  onOk, 
  onDelete,
  initialValues 
}: { 
  open: boolean; 
  onCancel: () => void; 
  onOk: (values: Project) => void;
  onDelete?: (id: string) => void;
  initialValues?: Project;
}) => {
  const [form] = Form.useForm();
  const isEditing = !!initialValues;

  // Reset form when modal opens/closes or when initialValues change
  useEffect(() => {
    if (open) {
      form.setFieldsValue(initialValues || {
        title: "",
        description: "",
        githubUrl: "",
        demoUrl: "",
        imageUrl: "",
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
        const projectItem: Project = {
          ...values,
          order: orderValue,
          id: initialValues?.id || Date.now().toString(),
        };
        onOk(projectItem);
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
      title={initialValues ? "Modifier le projet" : "Ajouter un nouveau projet"}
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
            title="Êtes-vous sûr de vouloir supprimer ce projet ?"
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
              <Input placeholder="Nom du projet" />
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
          <Col span={24}>
            <Form.Item
              name="description"
              label="Description"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer la description !",
                },
              ]}
            >
              <Input.TextArea
                rows={4}
                placeholder="Description du projet"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="githubUrl"
              label="URL GitHub"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer l'URL GitHub !",
                },
              ]}
            >
              <Input placeholder="https://github.com/username/project" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="demoUrl"
              label="URL de démonstration"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer l'URL de démonstration !",
                },
              ]}
            >
              <Input placeholder="https://demo.example.com" />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              name="imageUrl"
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

export default ProjectsItemModal;