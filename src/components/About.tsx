
import { Row, Col } from 'antd';
import AboutContent from './AboutContent';
import './About.css';

const About = () => {
  return (
    <div className="about-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <AboutContent />
        </Col>
      </Row>
    </div>
  );
};

export default About;
