import { Row, Col } from 'antd';
import ExperienceContent from './ExperienceContent';
import './Experience.css';

const Experience = () => {
  return (
    <div className="experience-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <ExperienceContent />
        </Col>
      </Row>
    </div>
  );
};

export default Experience;