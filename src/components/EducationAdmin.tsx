import React, { useContext } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Select, Tag, Alert } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import type { EducationItem } from '../types';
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
    const newItem: EducationItem = {
      id: Date.now().toString(),
      titlle: 'Nouveau titre',
      subtitle: 'Sous-titre',
      institute: 'Institut',
      from: '2020',
      to: '2021',
      city: 'Ville',
      country: 'Pays',
      tages: ['Tag1', 'Tag2'],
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
                          name={[name, 'titlle']}
                          label="Titre"
                          rules={[{ required: true, message: 'Veuillez entrer le titre !' }]}
                        >
                          <Input placeholder="Baccalaureat professionnelle energie renouvelables" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'subtitle']}
                          label="Sous-titre"
                          rules={[{ required: true, message: 'Veuillez entrer le sous-titre !' }]}
                        >
                          <Input placeholder="Énergies renouvelables" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'institute']}
                          label="Institut"
                          rules={[{ required: true, message: 'Veuillez entrer l\'institut !' }]}
                        >
                          <Input placeholder="Université Ibn Tofail" />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item
                          {...restField}
                          name={[name, 'from']}
                          label="De"
                          rules={[{ required: true, message: 'Veuillez entrer l\'année de début !' }]}
                        >
                          <Input placeholder="2011" />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item
                          {...restField}
                          name={[name, 'to']}
                          label="À"
                          rules={[{ required: true, message: 'Veuillez entrer l\'année de fin !' }]}
                        >
                          <Input placeholder="2012" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'city']}
                          label="Ville"
                          rules={[{ required: true, message: 'Veuillez entrer la ville !' }]}
                        >
                          <Input placeholder="Kenitra" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'country']}
                          label="Pays"
                          rules={[{ required: true, message: 'Veuillez entrer le pays !' }]}
                        >
                          <Input placeholder="Maroc" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, 'tages']}
                          label="Tags"
                          rules={[{ required: true, message: 'Veuillez entrer les tags !' }]}
                        >
                          <Select mode="tags" placeholder="Sélectionnez ou entrez des tags">
                            <Option value="Science">Science</Option>
                            <Option value="Énergies">Énergies</Option>
                            <Option value="Bâtiment">Bâtiment</Option>
                          </Select>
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