
import { Row, Col, Typography, Card } from 'antd';

const { Title } = Typography;
const { Meta } = Card;

const Projects = () => {
  return (
    <Row justify="center" style={{ padding: '50px 0', background: 'var(--header-color)' }}>
      <Col xs={22} sm={20} md={16} lg={12}>
        <Title level={2} style={{ color: 'var(--primary-color)' }}>Projects</Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              cover={<img alt="example" src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png" />}
            >
              <Meta title="Project 1" description="A short description of the project." />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              cover={<img alt="example" src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png" />}
            >
              <Meta title="Project 2" description="A short description of the project." />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              cover={<img alt="example" src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png" />}
            >
              <Meta title="Project 3" description="A short description of the project." />
            </Card>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default Projects;
