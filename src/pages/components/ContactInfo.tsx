import { Typography } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const ContactInfo = () => {
  return (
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
  );
};

export default ContactInfo;