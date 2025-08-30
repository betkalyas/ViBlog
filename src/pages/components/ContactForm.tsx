import { Form, Input, Button, message } from 'antd';

const { TextArea } = Input;

const ContactForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values: Record<string, unknown>) => {
    message.success('Merci pour votre message ! Je vous répondrai bientôt.');
    form.resetFields();
    // Use values to avoid unused variable warning
    console.log(values);
  };

  return (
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
  );
};

export default ContactForm;