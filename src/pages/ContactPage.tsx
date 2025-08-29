import { Row, Col, Typography, Form, Input, Button, message } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import './Page.css';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const ContactPage = () => {
  const location = useLocation();
  const isAdminView = location.pathname.startsWith('/admin');
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Form values:', values);
    message.success('Merci pour votre message ! Je vous répondrai bientôt.');
    form.resetFields();
  };

  return (
    <PageLayout>
      {!isAdminView && <EditButton section="contact" />}
      <div className="page contact-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <Title level={2} className="page-title">
                Me contacter
              </Title>
              <Row gutter={[48, 24]}>
                <Col xs={24} md={12}>
                  <div className="contact-info">
                    <Paragraph>
                      N'hésitez pas à me contacter si vous souhaitez collaborer avec moi, ou simplement discuter.
                    </Paragraph>
                    
                    <div className="contact-item">
                      <div className="contact-icon">
                        <MailOutlined />
                      </div>
                      <div className="contact-details">
                        <Title level={5}>Email</Title>
                        <Paragraph>contact@example.com</Paragraph>
                      </div>
                    </div>
                    
                    <div className="contact-item">
                      <div className="contact-icon">
                        <PhoneOutlined />
                      </div>
                      <div className="contact-details">
                        <Title level={5}>Téléphone</Title>
                        <Paragraph>+1 (555) 123-4567</Paragraph>
                      </div>
                    </div>
                    
                    <div className="contact-item">
                      <div className="contact-icon">
                        <EnvironmentOutlined />
                      </div>
                      <div className="contact-details">
                        <Title level={5}>Localisation</Title>
                        <Paragraph>San Francisco, CA</Paragraph>
                      </div>
                    </div>
                  </div>
                </Col>
                
                <Col xs={24} md={12}>
                  <div className="contact-form">
                    <Form
                      form={form}
                      layout="vertical"
                      onFinish={onFinish}
                    >
                      <Form.Item
                        name="name"
                        label="Nom"
                        rules={[{ required: true, message: 'Veuillez entrer votre nom !' }]}
                      >
                        <Input placeholder="Votre nom" />
                      </Form.Item>
                      
                      <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                          { required: true, message: 'Veuillez entrer votre email !' },
                          { type: 'email', message: 'Veuillez entrer un email valide !' }
                        ]}
                      >
                        <Input placeholder="votre.email@example.com" />
                      </Form.Item>
                      
                      <Form.Item
                        name="subject"
                        label="Sujet"
                        rules={[{ required: true, message: 'Veuillez entrer le sujet !' }]}
                      >
                        <Input placeholder="Sujet" />
                      </Form.Item>
                      
                      <Form.Item
                        name="message"
                        label="Message"
                        rules={[{ required: true, message: 'Veuillez entrer votre message !' }]}
                      >
                        <TextArea rows={5} placeholder="Votre message" />
                      </Form.Item>
                      
                      <Form.Item>
                        <Button type="primary" htmlType="submit" size="large">
                          Envoyer le message
                        </Button>
                      </Form.Item>
                    </Form>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default ContactPage;