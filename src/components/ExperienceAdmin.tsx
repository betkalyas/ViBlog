import React, { useContext } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Select } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const { Option } = Select;

const ExperienceAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('ExperienceAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent, addExperienceItem, removeExperienceItem } = adminContext;
  const experienceContent = content.experience;

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        experience: values.experience
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Contenu de l\'expérience enregistré avec succès');
    } catch (error) {
      message.error('Échec de l\'enregistrement du contenu de l\'expérience');
      console.error('Save error:', error);
    }
  };

  const handleAddItem = () => {
    const newItem = {
      id: Date.now().toString(),
      title: 'Nouvel élément d\'expérience',
      subtitle: 'Sous-titre',
      date: 'AAAA - Présent',
      description: 'Description',
      icon: 'CodeOutlined'
    };
    addExperienceItem(newItem);
  };

  const handleRemoveItem = (id: string) => {
    removeExperienceItem(id);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Expérience</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ experience: experienceContent }}
        >
          <Form.List name="experience">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card 
                    key={key} 
                    className="item-card"
                    title={`Élément d'expérience ${name + 1}`}
                    extra={
                      <Button 
                        type="text" 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleRemoveItem(experienceContent[name].id)}
                        danger
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'title']}
                          label="Titre"
                          rules={[{ required: true, message: 'Veuillez entrer le titre !' }]}
                        >
                          <Input placeholder="Ingénieur logiciel chez Google" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'subtitle']}
                          label="Sous-titre"
                          rules={[{ required: true, message: 'Veuillez entrer le sous-titre !' }]}
                        >
                          <Input placeholder="Mountain View, CA" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'date']}
                          label="Date"
                          rules={[{ required: true, message: 'Veuillez entrer la date !' }]}
                        >
                          <Input placeholder="2022 - Présent" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'icon']}
                          label="Icône"
                          rules={[{ required: true, message: 'Veuillez sélectionner une icône !' }]}
                        >
                          <Select placeholder="Sélectionnez une icône">
                            <Option value="BankOutlined">Banque</Option>
                            <Option value="CodeOutlined">Code</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, 'description']}
                          label="Description"
                          rules={[{ required: true, message: 'Veuillez entrer la description !' }]}
                        >
                          <Input.TextArea rows={3} placeholder="Description de votre expérience" />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item>
                  <Button 
                    type="dashed" 
                    onClick={handleAddItem} 
                    block 
                    icon={<PlusOutlined />}
                  >
                    Ajouter un élément d'expérience
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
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

export default ExperienceAdmin;