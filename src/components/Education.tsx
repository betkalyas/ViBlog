import { Row, Col } from 'antd';
import EducationContent from './EducationContent';
import './EducationAndExperience.css';

const Education = () => {
  return (
    <div className="education-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <EducationContent />
        </Col>
      </Row>
    </div>
  );
};

export default Education;