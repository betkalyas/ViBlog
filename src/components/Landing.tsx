
import { Row, Col, Typography, Button } from 'antd';

const { Title, Paragraph } = Typography;

const Landing = () => {
  return (
    <Row justify="center" align="middle" style={{ height: '100vh', textAlign: 'center', background: 'var(--background-color)' }}>
      <Col xs={22} sm={20} md={16} lg={12}>
        <Title style={{ color: 'var(--primary-color)' }}>Welcome to My Portfolio</Title>
        <Paragraph style={{ color: 'var(--secondary-color)' }}>
          I'm a passionate developer, and this is a showcase of my work.
        </Paragraph>
        <Button type="primary" size="large">
          Learn More
        </Button>
      </Col>
    </Row>
  );
};

export default Landing;
