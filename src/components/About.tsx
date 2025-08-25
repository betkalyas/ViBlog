
import { Row, Col, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const About = () => {
  return (
    <Row justify="center" style={{ padding: '50px 0', background: 'var(--header-color)' }}>
      <Col xs={22} sm={20} md={16} lg={12}>
        <Title level={2} style={{ color: 'var(--primary-color)' }}>About Me</Title>
        <Paragraph style={{ color: 'var(--secondary-color)' }}>
          Hello! I'm a software developer with a passion for building beautiful and functional applications. I have experience in various technologies, including React, TypeScript, and Node.js. I'm always eager to learn new things and take on new challenges.
        </Paragraph>
      </Col>
    </Row>
  );
};

export default About;
