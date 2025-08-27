import { Row, Col, Typography, Form, Input, Button, message } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from '@ant-design/icons';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import './Page.css';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const ContactPage = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Form values:', values);
    message.success('Thank you for your message! I will get back to you soon.');
    form.resetFields();
  };

  return (
    <PageLayout>
      <EditButton section="contact" />
      <div className="page contact-page" id="contact-section">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <Title level={2} className="page-title">
                <a href="#contact-section" className="section-link">Contact Me</a>
              </Title>
              <Row gutter={[48, 24]}>
                <Col xs={24} md={12}>
                  <div className="contact-info">
                    <Paragraph>
                      Feel free to reach out if you want to collaborate with me, or simply have a chat.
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
                        <Title level={5}>Phone</Title>
                        <Paragraph>+1 (555) 123-4567</Paragraph>
                      </div>
                    </div>
                    
                    <div className="contact-item">
                      <div className="contact-icon">
                        <EnvironmentOutlined />
                      </div>
                      <div className="contact-details">
                        <Title level={5}>Location</Title>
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
                        label="Name"
                        rules={[{ required: true, message: 'Please input your name!' }]}
                      >
                        <Input placeholder="Your name" />
                      </Form.Item>
                      
                      <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                          { required: true, message: 'Please input your email!' },
                          { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                      >
                        <Input placeholder="your.email@example.com" />
                      </Form.Item>
                      
                      <Form.Item
                        name="subject"
                        label="Subject"
                        rules={[{ required: true, message: 'Please input the subject!' }]}
                      >
                        <Input placeholder="Subject" />
                      </Form.Item>
                      
                      <Form.Item
                        name="message"
                        label="Message"
                        rules={[{ required: true, message: 'Please input your message!' }]}
                      >
                        <TextArea rows={5} placeholder="Your message" />
                      </Form.Item>
                      
                      <Form.Item>
                        <Button type="primary" htmlType="submit" size="large">
                          Send Message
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