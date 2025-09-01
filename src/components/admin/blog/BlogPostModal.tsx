import { useEffect } from "react";
import { Form, Input, Modal, Row, Col, Button, Popconfirm } from "antd";
import type { BlogPost } from "../../../types";

/**
 * Modal for adding, editing, or deleting a blog post
 * Handles both creation of new items and editing of existing ones
 * Also provides delete functionality
 */
const BlogPostModal = ({ 
  open, 
  onCancel, 
  onOk, 
  onDelete,
  initialValues 
}: { 
  open: boolean; 
  onCancel: () => void; 
  onOk: (values: BlogPost) => void;
  onDelete?: (id: string) => void;
  initialValues?: BlogPost;
}) => {
  const [form] = Form.useForm();
  const isEditing = !!initialValues;

  // Reset form when modal opens/closes or when initialValues change
  useEffect(() => {
    if (open) {
      form.setFieldsValue(initialValues || {
        title: "",
        description: "",
        date: "",
        author: "",
        readTime: "",
        category: [],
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
        const blogPost: BlogPost = {
          ...values,
          order: orderValue,
          id: initialValues?.id || Date.now().toString(),
        };
        onOk(blogPost);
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
      title={initialValues ? "Modifier l'article" : "Ajouter un nouvel article"}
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
            title="Êtes-vous sûr de vouloir supprimer cet article ?"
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
              <Input placeholder="Titre de l'article" />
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
                placeholder="Brève description de votre article"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="date"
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
              name="author"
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
              name="readTime"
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
          <Col span={12}>
            <Form.Item
              name="category"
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
        </Row>
      </Form>
    </Modal>
  );
};

export default BlogPostModal;