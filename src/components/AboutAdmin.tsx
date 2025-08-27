import React, { useContext } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Space } from 'antd';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const AboutAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('AboutAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent } = adminContext;
  const aboutContent = content.about;

  React.useEffect(() => {
    form.setFieldsValue({
      title: aboutContent.title,
      paragraphs: aboutContent.paragraphs,
      stats: aboutContent.stats
    });
  }, [aboutContent, form]);

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        about: values
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('About content saved successfully');
    } catch (error) {
      message.error('Failed to save about content');
      console.error('Save error:', error);
    }
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">About Section</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{
            title: aboutContent.title,
            paragraphs: aboutContent.paragraphs,
            stats: aboutContent.stats
          }}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true, message: 'Please input the title!' }]}
              >
                <Input placeholder="About Me" />
              </Form.Item>
            </Col>
            {aboutContent.paragraphs.map((_, index) => (
              <Col span={24} key={index}>
                <Form.Item
                  name={['paragraphs', index]}
                  label={`Paragraph ${index + 1}`}
                  rules={[{ required: true, message: `Please input paragraph ${index + 1}!` }]}
                >
                  <Input.TextArea rows={4} />
                </Form.Item>
              </Col>
            ))}
            <Col span={24}>
              <h3>Statistics</h3>
            </Col>
            {aboutContent.stats.map((_, index) => (
              <Col span={8} key={index}>
                <Card size="small" title={`Stat ${index + 1}`}>
                  <Form.Item
                    name={['stats', index, 'number']}
                    label="Number"
                    rules={[{ required: true, message: 'Please input the number!' }]}
                  >
                    <Input placeholder="50+" />
                  </Form.Item>
                  <Form.Item
                    name={['stats', index, 'label']}
                    label="Label"
                    rules={[{ required: true, message: 'Please input the label!' }]}
                  >
                    <Input placeholder="Projects" />
                  </Form.Item>
                </Card>
              </Col>
            ))}
          </Row>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AboutAdmin;