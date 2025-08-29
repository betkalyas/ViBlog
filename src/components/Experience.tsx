import { Row, Col } from 'antd';
import ExperienceContent from './ExperienceContent';
import './EducationAndExperience.css';

const Experience = () => {
  return (
    <div className="education-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <ExperienceContent />
        </Col>
      </Row>
    </div>
  );
};

export default Experience;