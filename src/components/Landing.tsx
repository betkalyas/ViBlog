
import { Row, Col, Typography, Button } from 'antd';
import './Landing.css';

const { Title, Paragraph } = Typography;

const Landing = () => {
  return (
    <div className="landing-section">
      <div className="landing-content">
        <div className="container">
          <Row justify="center" align="middle">
            <Col xs={22} sm={20} md={16} lg={12}>
              <div className="landing-text">
                <Title className="landing-title">
                  Welcome to My <span className="highlight">Portfolio</span>
                </Title>
                <Paragraph className="landing-subtitle">
                  I'm a passionate developer creating beautiful and functional applications
                </Paragraph>
                <div className="landing-buttons">
                  <Button type="primary" size="large" className="landing-button">
                    View My Work
                  </Button>
                  <Button size="large" className="landing-button secondary">
                    Contact Me
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Landing;
