import React, { useContext } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Select } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const { Option } = Select;

const EducationAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('EducationAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent, addEducationItem, removeEducationItem } = adminContext;
  const educationContent = content.education;

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        education: values.education
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Contenu de l\'éducation enregistré avec succès');
    } catch (error) {
      message.error('Échec de l\'enregistrement du contenu de l\'éducation');
      console.error('Save error:', error);
    }
  };

  const handleAddItem = () => {
    const newItem = {
      id: Date.now().toString(),
      title: 'Nouvel élément d\'éducation',
      subtitle: 'Sous-titre',
      date: 'AAAA - Présent',
      description: 'Description',
      icon: 'BankOutlined'
    };
    addEducationItem(newItem);
  };

  const handleRemoveItem = (id: string) => {
    removeEducationItem(id);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Éducation</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ education: educationContent }}
        >
          <Form.List name="education">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card 
                    key={key} 
                    className="item-card"
                    title={`Élément d'éducation ${name + 1}`}
                    extra={
                      <Button 
                        type="text" 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleRemoveItem(educationContent[name].id)}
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
                          <Input placeholder="Université de Californie, Berkeley" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'subtitle']}
                          label="Sous-titre"
                          rules={[{ required: true, message: 'Veuillez entrer le sous-titre !' }]}
                        >
                          <Input placeholder="Berkeley, CA" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'date']}
                          label="Date"
                          rules={[{ required: true, message: 'Veuillez entrer la date !' }]}
                        >
                          <Input placeholder="2018 - 2022" />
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
                          <Input.TextArea rows={3} placeholder="Description de votre éducation" />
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
                    Ajouter un élément d'éducation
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

export default EducationAdmin;