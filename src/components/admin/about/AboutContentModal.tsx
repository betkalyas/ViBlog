import { useEffect, useState } from "react";
import { Form, Input, Modal, Row, Col, Button, Divider } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import type { AboutContent } from "../../../types";

/**
 * Modal for editing about page content
 * Handles editing of about page title, paragraphs, and stats
 */
const AboutContentModal = ({ 
  open, 
  onCancel, 
  onOk,
  initialValues 
}: { 
  open: boolean; 
  onCancel: () => void; 
  onOk: (values: AboutContent) => void;
  initialValues?: AboutContent;
}) => {
  const [form] = Form.useForm();
  const [paragraphs, setParagraphs] = useState<string[]>(initialValues?.paragraphs || [""]);
  const [stats, setStats] = useState<Array<{ number: string; label: string; order: number }>>(
    initialValues?.stats || [{ number: "", label: "", order: 0 }]
  );

  // Reset form when modal opens/closes or when initialValues change
  useEffect(() => {
    if (open) {
      const initialParagraphs = initialValues?.paragraphs?.length ? initialValues.paragraphs : [""];
      const initialStats = initialValues?.stats?.length 
        ? initialValues.stats 
        : [{ number: "", label: "", order: 0 }];
      
      form.setFieldsValue({
        title: initialValues?.title || "",
      });
      
      setParagraphs(initialParagraphs);
      setStats(initialStats);
    }
  }, [open, initialValues, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        // Filter out empty paragraphs
        const filteredParagraphs = paragraphs.filter(paragraph => paragraph.trim() !== "");
        
        // Filter out empty stats
        const filteredStats = stats
          .filter(stat => stat.number.trim() !== "" && stat.label.trim() !== "")
          .map((stat, index) => ({ ...stat, order: index }));
        
        const aboutContent: AboutContent = {
          title: values.title,
          paragraphs: filteredParagraphs,
          stats: filteredStats,
        };
        onOk(aboutContent);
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

  // Paragraph handlers
  const addParagraph = () => {
    setParagraphs([...paragraphs, ""]);
  };

  const removeParagraph = (index: number) => {
    if (paragraphs.length > 1) {
      const newParagraphs = [...paragraphs];
      newParagraphs.splice(index, 1);
      setParagraphs(newParagraphs);
    }
  };

  const updateParagraph = (index: number, value: string) => {
    const newParagraphs = [...paragraphs];
    newParagraphs[index] = value;
    setParagraphs(newParagraphs);
  };

  // Stats handlers
  const addStat = () => {
    setStats([...stats, { number: "", label: "", order: stats.length }]);
  };

  const removeStat = (index: number) => {
    if (stats.length > 1) {
      const newStats = [...stats];
      newStats.splice(index, 1);
      setStats(newStats);
    }
  };

  const updateStat = (index: number, field: keyof typeof stats[0], value: string) => {
    const newStats = [...stats];
    newStats[index] = { ...newStats[index], [field]: value };
    setStats(newStats);
  };

  return (
    <Modal
      title="Modifier le contenu de la section À propos"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Enregistrer"
      cancelText="Annuler"
      width={800}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          title: initialValues?.title || "",
        }}
      >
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
              <Input placeholder="À propos de moi" />
            </Form.Item>
          </Col>
          
          <Col span={24}>
            <Divider orientation="left">Paragraphes</Divider>
            {paragraphs.map((paragraph, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 16 }}>
                <Form.Item
                  style={{ flex: 1, margin: 0 }}
                  rules={[
                    {
                      required: paragraphs.length === 1, // Only required if it's the only paragraph
                      message: "Veuillez entrer le contenu du paragraphe !",
                    },
                  ]}
                >
                  <Input.TextArea
                    value={paragraph}
                    onChange={(e) => updateParagraph(index, e.target.value)}
                    placeholder={`Paragraphe ${index + 1}`}
                    rows={3}
                  />
                </Form.Item>
                {paragraphs.length > 1 && (
                  <Button 
                    icon={<DeleteOutlined />} 
                    onClick={() => removeParagraph(index)}
                    style={{ marginLeft: 8, marginTop: 8 }}
                  />
                )}
              </div>
            ))}
            <Button 
              type="dashed" 
              onClick={addParagraph} 
              icon={<PlusOutlined />}
              style={{ width: '100%' }}
            >
              Ajouter un paragraphe
            </Button>
          </Col>
          
          <Col span={24}>
            <Divider orientation="left">Statistiques</Divider>
            {stats.map((stat, index) => (
              <div key={index} style={{ display: 'flex', gap: 16, marginBottom: 16, alignItems: 'flex-end' }}>
                <Form.Item
                  label="Nombre"
                  style={{ flex: 1 }}
                  rules={[
                    {
                      required: true,
                      message: "Veuillez entrer le nombre !",
                    },
                  ]}
                >
                  <Input
                    value={stat.number}
                    onChange={(e) => updateStat(index, 'number', e.target.value)}
                    placeholder="10+"
                  />
                </Form.Item>
                <Form.Item
                  label="Libellé"
                  style={{ flex: 2 }}
                  rules={[
                    {
                      required: true,
                      message: "Veuillez entrer le libellé !",
                    },
                  ]}
                >
                  <Input
                    value={stat.label}
                    onChange={(e) => updateStat(index, 'label', e.target.value)}
                    placeholder="Projets réalisés"
                  />
                </Form.Item>
                {stats.length > 1 && (
                  <Button 
                    icon={<DeleteOutlined />} 
                    onClick={() => removeStat(index)}
                  />
                )}
              </div>
            ))}
            <Button 
              type="dashed" 
              onClick={addStat} 
              icon={<PlusOutlined />}
              style={{ width: '100%' }}
            >
              Ajouter une statistique
            </Button>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default AboutContentModal;